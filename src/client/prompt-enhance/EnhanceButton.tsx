/**
 * 会话输入框「提示词优化」按钮（魔法棒）。
 *
 * 挂载在 `conversation.input.left`：宿主内核把该槽位渲染在 `conversation.input.permission`
 * （权限选择框）之后、工具栏左侧末尾，位置正是「权限选择框后面」。
 *
 * 交互：
 *   - 草稿为空时不渲染（和原生控件一致：没有可优化的内容就不占位置）；
 *   - 点击 → 发送前先冻结文案 → 宿主用当前会话模型改写 → `setDraft()` 原地写回；
 *   - 运行中再点一次 = 取消；成功后再点 = 撤销回原草稿（按钮短暂变成回退箭头）；
 *   - 失败只弹提示（`notify('error')`），草稿一字不动。
 *
 * 之所以用 `setDraft()` 而不是直接改 Lexical：`InputActions` 是宿主公开给所有
 * 会话槽组件的稳定编辑面，写回会走编辑器自己的撤销栈，Ctrl+Z 可用。
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { useSyncExternalStore } from 'react'
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import { Tooltip } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { ENHANCE_PATH, HEART_METHOD_AUTO } from '../../shared/prompt-enhance-protocol.ts'
import type { EnhanceResponse } from '../../shared/prompt-enhance-protocol.ts'
import { heartMethodById } from '../../shared/heart-methods.ts'
import { HeartLibraryDialog, snippetText } from './HeartLibraryDialog.tsx'
import { enhanceStore, getEnhanceSnapshot, subscribeEnhance } from './store.ts'
import { ENHANCE_BUTTON_CSS, enhanceButtonClass } from './styles.ts'

/** 魔法棒图标：与宿主产品图标同一套 16px 线框视觉（currentColor 描边）。 */
export function MagicWandIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden fill="none">
      <path
        d="M2.6 13.4 9.2 6.8M10.6 3.1l.35 1.1 1.1.35-1.1.35-.35 1.1-.35-1.1-1.1-.35 1.1-.35zM6.4 2l.28.86.86.28-.86.28-.28.86-.28-.86-.86-.28.86-.28zM12.9 8.1l.24.76.76.24-.76.24-.24.76-.24-.76-.76-.24.76-.24z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** 回退箭头：优化成功后短时占据同一位置，点一下恢复原草稿。 */
function UndoIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden fill="none">
      <path
        d="M3 7.2h6.1a3.4 3.4 0 0 1 0 6.8H6.2M3 7.2l2.7-2.7M3 7.2l2.7 2.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** 心法库图标：叠起来的几行文本，暗示“一叠可选的写法”，和魔法棒区分开。 */
export function HeartLibraryIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden fill="none">
      <path
        d="M3.2 3.4h7.2a1.6 1.6 0 0 1 1.6 1.6v7.6M4.9 6h4.4M4.9 8.5h4.4M4.9 11h2.6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 5.2v8.4a1.5 1.5 0 0 1-1.5 1.5H4.2a1.5 1.5 0 0 1-1.5-1.5V5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  )
}

/** 运行中的转圈：和发送按钮的 loading 同一视觉语言。 */
function SpinnerIcon() {
  return (
    <svg className={enhanceButtonClass.spinner} viewBox="0 0 16 16" width="16" height="16" aria-hidden>
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.6" />
      <path d="M8 2a6 6 0 0 1 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

/** 宿主注入给按钮的业务面（由注册处构造，组件不直接摸 ctx）。 */
export interface EnhanceButtonInjected {
  /** 读取当前会话最近几轮的用户 / 助手文本，供「参考上下文」使用。 */
  readHistory: () => string | undefined
  /** 读取当前会话的输入状态快照（草稿、阶段、内联引用）。 */
  readInput: () => {
    draft: string
    phase: string
    references: readonly string[]
  }
  /** 原地写回草稿（编辑器撤销栈里是一步）。 */
  writeDraft: (text: string) => void
  /** 会话级提示（成功 / 失败 / 撤销）。 */
  notify: (level: 'info' | 'error', text: string) => void
  /** 把焦点还给输入框。 */
  focus: () => void
}

interface Props extends EnhanceButtonInjected {
  sessionId: string
  /** 输入框当前显示的模型路由；为空时宿主会自己按会话投影选。 */
  route?: { readonly provider: string; readonly model: string } | undefined
  t: (key: string) => string
}

type Phase = 'idle' | 'running'

/** 一次成功结果：保留原草稿，供「撤销」使用。 */
interface Applied {
  readonly original: string
  readonly sessionId: string
  /** 这次改写实际套用的心法（自动判定时是判定结果）。 */
  readonly heartMethod: string
  /** 心法来源：用户手选、跟随设置、还是自动判定。 */
  readonly heartMethodSource: 'explicit' | 'preference' | 'auto'
}

const UNDO_WINDOW_MS = 30_000

export function EnhanceButton({ sessionId, route, t, readInput, readHistory, writeDraft, notify, focus }: Props) {
  const preferences = useSyncExternalStore(subscribeEnhance, getEnhanceSnapshot, getEnhanceSnapshot)
  const [phase, setPhase] = useState<Phase>('idle')
  const [applied, setApplied] = useState<Applied | null>(null)
  const [draft, setDraft] = useState('')
  const [libraryOpen, setLibraryOpen] = useState(false)
  /** 一次“填入输入框”的原文，供 Ctrl 撤销/再次点击恢复；与改写撤销分开，互不覆盖。 */
  const [filled, setFilled] = useState<{ original: string } | null>(null)
  const controllerRef = useRef<AbortController | null>(null)
  const undoRef = useRef<Applied | null>(null)
  /** 本轮会话里用户手选的档位；undefined 表示跟随设置（auto 或设置里固定）。 */
  const [picked, setPicked] = useState<string | undefined>(undefined)

  // 宿主对 input.left 只给稳定回调，不给草稿：草稿按 revision 自行轮询快照。
  useEffect(() => {
    const sync = () => {
      const next = readInput().draft
      setDraft((current) => (current === next ? current : next))
    }
    sync()
    const timer = window.setInterval(sync, 250)
    return () => { window.clearInterval(timer) }
  }, [readInput, sessionId])

  // 卸载（切会话 / 视图销毁）时中断进行中的请求，避免把结果写进别人的输入框。
  useEffect(() => () => {
    controllerRef.current?.abort()
    controllerRef.current = null
  }, [sessionId])

  // 撤销窗口到期后按钮恢复成魔法棒。
  useEffect(() => {
    if (applied === null) return undefined
    const timer = window.setTimeout(() => { setApplied(null) }, UNDO_WINDOW_MS)
    return () => { window.clearTimeout(timer) }
  }, [applied])

  const cancel = useCallback(() => {
    controllerRef.current?.abort()
    controllerRef.current = null
    setPhase('idle')
  }, [])

  const undo = useCallback(() => {
    const last = undoRef.current
    if (last === null) return
    writeDraft(last.original)
    setApplied(null)
    setDraft(last.original)
    notify('info', t('input.enhance.undone'))
    focus()
  }, [focus, notify, t, writeDraft])

  /** 把某档心法的条款摘要写回输入框（只写摘要，不写全文），保留原文供撤销。 */
  const fillSnippet = useCallback((id: string) => {
    const snippet = snippetText(id)
    if (snippet === '') return
    const state = readInput()
    if (state.phase !== 'plain') {
      notify('info', t('input.enhance.busy'))
      return
    }
    writeDraft(snippet)
    setDraft(snippet)
    setFilled({ original: state.draft })
    setApplied(null)
    notify('info', t('input.heart.filled'))
    focus()
  }, [focus, notify, readInput, t, writeDraft])

  const restoreFilled = useCallback(() => {
    if (filled === null) return
    writeDraft(filled.original)
    setDraft(filled.original)
    setFilled(null)
    notify('info', t('input.enhance.undone'))
    focus()
  }, [filled, focus, notify, t, writeDraft])

  const enhance = useCallback(async () => {
    const state = readInput()
    const original = state.draft
    if (original.trim() === '') return
    if (state.phase !== 'plain') {
      notify('info', t('input.enhance.busy'))
      return
    }
    const controller = new AbortController()
    controllerRef.current = controller
    setPhase('running')
    setApplied(null)
    try {
      const response = await fetch(ENHANCE_PATH, {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          draft: original,
          sessionId,
          references: [...state.references],
          useContext: preferences.useContext,
          // 手选优先；没手选时把设置里的档位一起带上（'auto' 就是让宿主判定）。
          heartMethod: picked ?? preferences.heartMethod,
          ...(route === undefined ? {} : { route }),
          ...(preferences.useContext ? { history: readHistory() } : {}),
          requestId: String(Date.now()),
        }),
        signal: controller.signal,
      })
      const body = await response.json() as EnhanceResponse
      if (body.ok === false) {
        if (body.code !== 'ABORTED') notify('error', body.message)
        return
      }
      // 用户在这期间又改了草稿：以用户的手为上，不覆盖。
      const latest = readInput().draft
      if (latest !== original) {
        notify('error', t('input.enhance.conflict'))
        return
      }
      writeDraft(body.prompt)
      setDraft(body.prompt)
      const last = {
        original,
        sessionId,
        heartMethod: body.heartMethod ?? '',
        heartMethodSource: body.heartMethodSource ?? 'auto',
      }
      undoRef.current = last
      setApplied(last)
      setFilled(null)
      focus()
    } catch (error) {
      if ((error as { name?: string })?.name !== 'AbortError') {
        notify('error', t('input.enhance.failed'))
      }
    } finally {
      if (controllerRef.current === controller) {
        controllerRef.current = null
        setPhase('idle')
      }
    }
  }, [focus, notify, picked, preferences.heartMethod, preferences.useContext, readHistory, readInput, route, sessionId, t, writeDraft])

  // 设置里关掉「显示提示词优化图标」时整块不渲染（进行中的请求仍会跑完并写回）。
  if (!preferences.enabled && phase !== 'running') return null

  // 空草稿时和原生控件一样不占位；但心法库入口始终在，否则草稿为空时就没法先挑心法。
  const showEnhance = !(draft.trim() === '' && applied === null && phase === 'idle')

  const label = phase === 'running'
    ? t('input.enhance.running')
    : applied !== null
      ? t('input.enhance.undo')
      : t('input.enhance.action')

  const onClick = (): void => {
    if (phase === 'running') {
      cancel()
      return
    }
    if (applied !== null) {
      undo()
      return
    }
    void enhance()
  }

  const appliedMethod = applied === null ? undefined : heartMethodById(applied.heartMethod)
  const chipText = applied === null
    ? t('input.enhance.pickHeart')
    : t('input.heart.chip')
      .replace('{name}', appliedMethod?.title ?? applied.heartMethod)
      .replace('{source}', t(applied.heartMethodSource === 'auto' ? 'input.heart.source.auto' : applied.heartMethodSource === 'preference' ? 'input.heart.source.preference' : 'input.heart.source.explicit'))

  return (
    <>
      <style>{ENHANCE_BUTTON_CSS}</style>
      {showEnhance ? (
        <Tooltip label={label} side="top" delayMs={400} portal>
          <button
            type="button"
            className={enhanceButtonClass.trigger}
            data-prompt-enhance
            data-phase={phase}
            data-applied={applied === null ? undefined : ''}
            aria-label={label}
            aria-busy={phase === 'running'}
            // 保持焦点留在编辑器里：右键菜单 / 对话框不会被按钮抢走。
            onMouseDown={(event) => { event.preventDefault() }}
            onClick={onClick}
          >
            {phase === 'running' ? <SpinnerIcon /> : applied !== null ? <UndoIcon /> : <MagicWandIcon />}
          </button>
        </Tooltip>
      ) : null}

      {/* 心法库入口（唯一）。图标按钮，和魔法棒同一档命中区；改写后用一个小角标显示本次套用的心法。 */}
      <Tooltip
        label={applied === null ? t('input.enhance.pickHeartHint') : chipText}
        side="top"
        delayMs={400}
        portal
      >
        <button
          type="button"
          className={enhanceButtonClass.trigger}
          data-heart-library
          data-heart-chip={applied === null ? undefined : applied.heartMethod}
          data-heart-source={applied === null ? undefined : applied.heartMethodSource}
          aria-label={applied === null ? t('input.heart.library') : chipText}
          onMouseDown={(event) => { event.preventDefault() }}
          onClick={() => { setLibraryOpen(true) }}
        >
          <HeartLibraryIcon />
          {/* 角标只放场景名首个汉字以外的一个圆点 + 场景名首字，保持 28px 命中区不被撑开。 */}
          {applied === null ? null : (
            <span className={enhanceButtonClass.chipBadge} aria-hidden>
              {appliedMethod?.title.slice(0, 2) ?? ''}
            </span>
          )}
        </button>
      </Tooltip>

      {filled !== null ? (
        <button
          type="button"
          className={enhanceButtonClass.chip}
          data-heart-filled=""
          title={t('input.heart.filledUndo')}
          onMouseDown={(event) => { event.preventDefault() }}
          onClick={restoreFilled}
        >
          {t('input.heart.filled')}
        </button>
      ) : null}

      <HeartLibraryDialog
        open={libraryOpen}
        onClose={() => { setLibraryOpen(false); focus() }}
        value={picked ?? preferences.heartMethod}
        onSelect={(id) => {
          // 选 'auto' = 交还自动判定；选具体档位 = 本轮会话内手动覆盖到下次改选为止。
          setPicked(id === HEART_METHOD_AUTO ? HEART_METHOD_AUTO : id)
          notify('info', t('input.heart.selected'))
          focus()
        }}
        onFill={fillSnippet}
        t={t}
      />
    </>
  )
}
/** 注册入口：把宿主 ctx 收敛成按钮需要的业务面。 */
export function createEnhanceInjected(ctx: ClientContext, sessionId: string): EnhanceButtonInjected {
  const conversation = (ctx as any).conversation
  const binding = (ctx as any).sessions?.binding?.(sessionId)
  const readInput = () => {
    try {
      const state = conversation.input.for(binding.ctx).state.getSnapshot()
      const references = (Array.isArray(state.occurrences) ? state.occurrences : [])
        .map((occurrence: any) => occurrence?.clipboardText ?? occurrence?.text)
        .filter((text: unknown): text is string => typeof text === 'string' && text.trim() !== '')
      return { draft: state.draft as string, phase: state.phase as string, references }
    } catch {
      return { draft: '', phase: 'inert', references: [] as string[] }
    }
  }
  const input = () => conversation.input.for(binding.ctx)
  /**
   * 最近 16 条用户 / 助手文本，总长不超过 6000 字；读不到就返回 undefined。
   *
   * 数据源是会话的事件窗口（消息列表渲染用的同一份）：每个条目带事件类型与消息投影，
   * 这里只取对话双方的文字块，跳过工具调用、推理与系统提示。
   */
  const readHistory = (): string | undefined => {
    try {
      const window = binding.session.eventSource.getSnapshot() as { entries?: readonly any[] } | undefined
      const entries = Array.isArray(window?.entries) ? window.entries : []
      const lines: string[] = []
      let chars = 0
      for (let index = entries.length - 1; index >= 0 && lines.length < 16; index -= 1) {
        const entry = entries[index]
        // 不同事件里消息的位置不同：优先 message，其次 event.message。
        const message = entry?.message ?? entry?.event?.message ?? entry
        const role = message?.role
        if (role !== 'user' && role !== 'assistant') continue
        const blocks = Array.isArray(message.content) ? message.content : []
        const text = blocks
          .filter((block: any) => block?.type === 'text' && typeof block.text === 'string' && block.text.trim() !== '')
          .map((block: any) => block.text as string)
          .join('\n')
          .trim()
        if (text === '') continue
        const line = (role === 'user' ? 'User: ' : 'Assistant: ') + (text.length > 1000 ? text.slice(0, 1000) + '…' : text)
        if (chars + line.length > 6000) break
        lines.unshift(line)
        chars += line.length
      }
      return lines.length === 0 ? undefined : lines.join('\n\n')
    } catch {
      return undefined
    }
  }
  return {
    readInput,
    readHistory,
    writeDraft: (text: string) => { input().setDraft(text) },
    notify: (level: 'info' | 'error', text: string) => { input().notify(level, text) },
    focus: () => { input().focus() },
  }
}

/** 供注册处调用的偏好预读（面板与按钮共用）。 */
export function primeEnhancePreferences(): void {
  void enhanceStore.load()
}