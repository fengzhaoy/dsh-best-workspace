/**
 * 「排队顺序」面板：把排队中的消息**移到末尾**。
 *
 * 挂载在 `conversation.input.dock`（与输入历史条目并列），不改宿主 DOM；
 * 数据读会话的 `inbox` 投影，操作走宿主的 `updateQueue(remove)` + `prompt('queue')`。
 *
 * 只提供「移到末尾」而不做上移/下移：宿主没有重排动作，追加永远落在队尾，
 * 相邻交换在语义上不成立（会变成双双挪到末尾）。原因见 ./queue-order.ts 顶部说明。
 *
 * 宿主的队列面板仍负责编辑 / 删除 / 插话，这里只负责顺序，职责不重叠。
 */
import { useCallback, useEffect, useState } from 'react'
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import {
  evaluateToEnd,
  moveQueuedRowToEnd,
  previewOf,
  type MoveBlockReason,
  type MoveOutcome,
  type QueuedRowLike,
} from './queue-order.ts'
import { QUEUE_ORDER_CSS } from './styles.ts'

/** 宿主注入给面板的业务面。 */
export interface QueueOrderInjected {
  /** 当前会话的排队消息（顺序即发送顺序）。 */
  readRows: () => readonly QueuedRowLike[]
  /** 移除一条排队消息。 */
  remove: (itemId: string) => Promise<boolean>
  /** 把一段文本重新排到队尾。 */
  enqueue: (text: string) => Promise<boolean>
  /** 会话级提示。 */
  notify: (level: 'info' | 'error', text: string) => void
}

interface Props extends QueueOrderInjected {
  t: (key: string) => string
}

/** 轮询周期：宿主投影变化不会直接通知 dock，按节奏读快照即可。 */
const POLL_MS = 600

export function QueueOrderPanel({ t, readRows, remove, enqueue, notify }: Props) {
  const [rows, setRows] = useState<readonly QueuedRowLike[]>(() => readRows())
  const [expanded, setExpanded] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const sync = (): void => {
      const next = readRows()
      setRows(current => (sameRows(current, next) ? current : next))
    }
    sync()
    const timer = window.setInterval(sync, POLL_MS)
    return () => { window.clearInterval(timer) }
  }, [readRows])

  const reasonText = useCallback((reason: MoveBlockReason): string => {
    switch (reason) {
      case 'last': return t('queueOrder.last')
      case 'attachment': return t('queueOrder.attachment')
      default: return t('queueOrder.busy')
    }
  }, [t])

  const move = useCallback((index: number): void => {
    if (busy) return
    const verdict = evaluateToEnd(rows, index, { locked: busy })
    if (!verdict.movable) {
      notify('info', reasonText(verdict.reason))
      return
    }
    setBusy(true)
    void moveQueuedRowToEnd({ remove, enqueue }, rows, index)
      .then((outcome: MoveOutcome) => {
        if (outcome.kind === 'moved') { notify('info', t('queueOrder.moved')); return }
        if (outcome.kind === 'refused') { notify('info', reasonText(outcome.reason)); return }
        // 移除失败＝队列没被动过；重发失败＝已移除、内容放回了队尾。两种提示分开，避免误导。
        if (outcome.stage === 'remove') { notify('error', t('queueOrder.removeFailed')); return }
        notify('error', outcome.restored ? t('queueOrder.failed') : t('queueOrder.failedUnrestored'))
      }, () => { notify('error', t('queueOrder.failedUnrestored')) })
      .then(() => { setBusy(false) })
  }, [busy, enqueue, notify, reasonText, remove, rows, t])

  // 队列不足两条时没有「移到末尾」可做，不占位。
  if (rows.length < 2) return null

  return (
    <div className="dsh-bw-qo" data-queue-order>
      <style>{QUEUE_ORDER_CSS}</style>
      <button
        type="button"
        className="dsh-bw-qo-head"
        aria-expanded={expanded}
        onClick={() => { setExpanded(value => !value) }}
      >
        <span className="dsh-bw-qo-title">{t('queueOrder.title')}（{rows.length}）</span>
        <span className={`dsh-bw-qo-chevron${expanded ? ' dsh-bw-qo-open' : ''}`} aria-hidden>
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      {expanded ? (
        <ol className="dsh-bw-qo-list">
          {rows.map((row, index) => {
            const verdict = evaluateToEnd(rows, index, { locked: busy })
            const last = index === rows.length - 1
            return (
              <li key={row.id} className="dsh-bw-qo-row">
                <span className="dsh-bw-qo-index" aria-hidden>{index + 1}</span>
                <span className="dsh-bw-qo-preview">{previewOf(row) || t('queueOrder.noText')}</span>
                <span className="dsh-bw-qo-actions">
                  <button
                    type="button"
                    className="dsh-bw-qo-btn"
                    aria-label={t('queueOrder.toEnd')}
                    title={verdict.movable ? t('queueOrder.toEnd') : reasonText((verdict as { reason: MoveBlockReason }).reason)}
                    disabled={busy || !verdict.movable}
                    hidden={last}
                    onClick={() => { move(index) }}
                  >
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
                      <path d="M8 3v8.2M4.6 8.2 8 11.6l3.4-3.4M3.2 13.4h9.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </span>
              </li>
            )
          })}
        </ol>
      ) : null}
    </div>
  )
}

/** 比较两批队列行是否等价（id 与顺序一致即视为没变）。 */
function sameRows(a: readonly QueuedRowLike[], b: readonly QueuedRowLike[]): boolean {
  if (a.length !== b.length) return false
  for (let index = 0; index < a.length; index += 1) {
    if (a[index]?.id !== b[index]?.id) return false
  }
  return true
}

/**
 * 把宿主 ctx 收敛成面板需要的业务面。
 *
 * `conversation.updateQueue` 是**会话作用域**的方法（内部用 `scopedSession()` 找当前会话），
 * 必须从 `sessions.scope(sessionId)` 拿到的 actx 上取，根 ctx 上调用会抛「no scope」。
 */
export function createQueueOrderInjected(ctx: ClientContext, sessionId: string): QueueOrderInjected {
  const binding = (ctx as any).sessions?.binding?.(sessionId)
  const scope = (ctx as any).sessions?.scope?.(sessionId)
  const readRows = (): readonly QueuedRowLike[] => {
    try {
      const inbox = binding?.session?.projections?.faceOf?.('inbox')?.getSnapshot?.() as
        { 'next-turn'?: readonly QueuedRowLike[] } | undefined
      return Array.isArray(inbox?.['next-turn']) ? inbox['next-turn'] : []
    } catch {
      return []
    }
  }
  const remove = async (itemId: string): Promise<boolean> => {
    try {
      const conversation = scope?.get?.('conversation') ?? (ctx as any).conversation
      if (typeof conversation?.updateQueue !== 'function') return false
      await conversation.updateQueue(itemId, { kind: 'remove' })
      return true
    } catch {
      return false
    }
  }
  const enqueue = async (text: string): Promise<boolean> => {
    try {
      if (typeof binding?.session?.prompt !== 'function') return false
      const result = await binding.session.prompt([{ type: 'text', text }], 'queue')
      return result?.ok !== false
    } catch {
      return false
    }
  }
  return {
    readRows,
    remove,
    enqueue,
    notify: (level, text) => {
      try {
        const input = (scope?.get?.('conversation') ?? (ctx as any).conversation)?.input.for(binding.ctx)
        input.notify(level, text)
      } catch {}
    },
  }
}
