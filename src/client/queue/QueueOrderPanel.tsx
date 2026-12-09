/**
 * 「排队顺序」面板：在会话输入框上方提供排队消息的上移 / 下移。
 *
 * 挂载在 `conversation.input.dock`（与已有的输入历史条目并列），**不改宿主 DOM**，
 * 数据直接读会话的 `inbox` 投影，操作走宿主的 `updateQueue` 与 `prompt('queue')`。
 * 宿主自己的队列面板仍负责编辑 / 删除 / 插话，这里只负责顺序——两处职责不重叠。
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import {
  evaluateMove,
  moveQueuedRow,
  previewOf,
  type MoveBlockReason,
  type QueuedRowLike,
} from './queue-order.ts'
import { QUEUE_ORDER_CSS } from './styles.ts'

/** 宿主注入给面板的业务面。 */
export interface QueueOrderInjected {
  /** 当前会话的排队消息（顺序即发送顺序）。 */
  readRows: () => readonly QueuedRowLike[]
  /** 当前会话是否确实有回合在执行（只有此时移动才安全）。 */
  isRunning: () => boolean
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

/** 轮询周期：宿主投影变化不直接通知 dock，按节奏读快照即可（与输入历史面板一致）。 */
const POLL_MS = 600

export function QueueOrderPanel({ t, readRows, isRunning, remove, enqueue, notify }: Props) {
  const [rows, setRows] = useState<readonly QueuedRowLike[]>(() => readRows())
  const [running, setRunning] = useState<boolean>(() => isRunning())
  const [expanded, setExpanded] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const sync = (): void => {
      const next = readRows()
      setRows(current => (sameRows(current, next) ? current : next))
      setRunning(isRunning())
    }
    sync()
    const timer = window.setInterval(sync, POLL_MS)
    return () => { window.clearInterval(timer) }
  }, [isRunning, readRows])

  const reasonText = useCallback((reason: MoveBlockReason): string => {
    switch (reason) {
      case 'first': return t('queueOrder.first')
      case 'last': return t('queueOrder.last')
      case 'attachment': return t('queueOrder.attachment')
      case 'idle': return t('queueOrder.idle')
      default: return t('queueOrder.busy')
    }
  }, [t])

  const move = useCallback((index: number, direction: 'up' | 'down'): void => {
    if (busy) return
    const verdict = evaluateMove(rows, index, direction, { running, locked: busy })
    if (!verdict.movable) {
      notify('info', reasonText(verdict.reason))
      return
    }
    setBusy(true)
    void moveQueuedRow({ remove, enqueue }, rows, index, direction).then((outcome) => {
      if (outcome.kind === 'moved') {
        notify('info', t('queueOrder.moved'))
        return
      }
      if (outcome.kind === 'refused') {
        notify('info', reasonText(outcome.reason))
        return
      }
      notify('error', outcome.restored ? t('queueOrder.failed') : t('queueOrder.failedUnrestored'))
    }, () => {
      notify('error', t('queueOrder.failedUnrestored'))
    }).then(() => { setBusy(false) })
  }, [busy, enqueue, notify, readRows, reasonText, remove, rows, running, t])

  // 队列不足以排序时不占位。
  if (rows.length < 2) return null

  const disabled = busy || !running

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
            const up = evaluateMove(rows, index, 'up', { running, locked: busy })
            const down = evaluateMove(rows, index, 'down', { running, locked: busy })
            return (
              <li key={row.id} className="dsh-bw-qo-row">
                <span className="dsh-bw-qo-index" aria-hidden>{index + 1}</span>
                <span className="dsh-bw-qo-preview">{previewOf(row) || t('queueOrder.noText')}</span>
                <span className="dsh-bw-qo-actions">
                  <button
                    type="button"
                    className="dsh-bw-qo-btn"
                    aria-label={t('queueOrder.up')}
                    title={up.movable ? t('queueOrder.up') : reasonText((up as { reason: MoveBlockReason }).reason)}
                    disabled={disabled || !up.movable}
                    onClick={() => { move(index, 'up') }}
                  >
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
                      <path d="M8 12.5V3.8M4.2 7.6 8 3.8l3.8 3.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="dsh-bw-qo-btn"
                    aria-label={t('queueOrder.down')}
                    title={down.movable ? t('queueOrder.down') : reasonText((down as { reason: MoveBlockReason }).reason)}
                    disabled={disabled || !down.movable}
                    onClick={() => { move(index, 'down') }}
                  >
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
                      <path d="M8 3.5v8.7M4.2 8.4 8 12.2l3.8-3.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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

/** 比较两批队列行是否等价（id 与顺序一致即视为没变，避免无谓重渲染）。 */
function sameRows(a: readonly QueuedRowLike[], b: readonly QueuedRowLike[]): boolean {
  if (a.length !== b.length) return false
  for (let index = 0; index < a.length; index += 1) {
    if (a[index]?.id !== b[index]?.id) return false
  }
  return true
}

/** 把宿主 ctx 收敛成面板需要的业务面。 */
export function createQueueOrderInjected(ctx: ClientContext, sessionId: string): QueueOrderInjected {
  const binding = (ctx as any).sessions?.binding?.(sessionId)
  const readRows = (): readonly QueuedRowLike[] => {
    try {
      const inbox = binding?.session?.projections?.faceOf?.('inbox')?.getSnapshot?.() as
        { 'next-turn'?: readonly QueuedRowLike[] } | undefined
      return Array.isArray(inbox?.['next-turn']) ? inbox['next-turn'] : []
    } catch {
      return []
    }
  }
  const isRunning = (): boolean => {
    try {
      return binding?.session?.getSnapshot?.()?.running === true
    } catch {
      return false
    }
  }
  const updateQueue = (itemId: string, action: unknown): Promise<unknown> =>
    Promise.resolve((ctx as any).conversation.updateQueue(itemId, action))
  const remove = async (itemId: string): Promise<boolean> => {
    try {
      await updateQueue(itemId, { kind: 'remove' })
      return true
    } catch {
      return false
    }
  }
  const enqueue = async (text: string): Promise<boolean> => {
    try {
      const result = await binding.session.prompt([{ type: 'text', text }], 'queue')
      return result?.ok !== false
    } catch {
      return false
    }
  }
  return {
    readRows,
    isRunning,
    remove,
    enqueue,
    notify: (level, text) => {
      try {
        (ctx as any).conversation.input.for(binding.ctx).notify(level, text)
      } catch {}
    },
  }
}
