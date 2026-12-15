/**
 * 排队消息的「移到末尾」。
 *
 * 宿主只提供两种能力：`updateQueue(id, remove)` 移除一条，`prompt(content, 'queue')` 追加到队尾。
 * 没有重排动作。因此：
 *
 * - **移到末尾**是唯一能精确表达的方向：移除本条再追加一次，结果就是「排到最后一条」；
 * - **上移/下移做不到**：队列里其它条目位置不变，而追加永远落在队尾，两条互换只会变成
 *   双双挪到末尾。真要实现只能重建「移动位置之后的整个后缀」——被重建的条目 id 全变，
 *   且后缀里任何一条带附件都会丢失（`remove` 会回收该条的上传回执）。
 *   这部分留给宿主提供重排动作后再做。
 *
 * 本文件只实现前者，入口与面板都只暴露「移到末尾」。
 */

/** 队列消息在客户端的最小形状（来自 `useProjection('inbox')['next-turn']`）。 */
export interface QueuedRowLike {
  readonly id: string
  readonly content: readonly { readonly type: string }[]
}

/** 一条可移动性的判定结果：不能移动时带一个可直接展示的原因键。 */
export type MoveEvaluation =
  | { readonly movable: true }
  | { readonly movable: false, readonly reason: MoveBlockReason }

export type MoveBlockReason =
  /** 已经在队列最后，移无可移。 */
  | 'last'
  /** 这条消息带图片或文件；remove 会回收上传回执，重发就丢附件。 */
  | 'attachment'
  /** 面板正忙（已有一次操作在进行）。 */
  | 'busy'

/** 这条消息是否带附件（图片/文件任一块即可）。 */
export function hasAttachment(row: QueuedRowLike): boolean {
  return row.content.some(block => block.type === 'image' || block.type === 'file')
}

/** 取出一条消息的完整文本（重发用）。 */
export function textOf(row: QueuedRowLike): string {
  return row.content
    .map(block => (block as { type: string; text?: string }).text)
    .filter((value): value is string => typeof value === 'string')
    .join('')
}

/** 提取纯文本预览。 */
export function previewOf(row: QueuedRowLike, limit = 60): string {
  const text = textOf(row).replace(/\s+/gu, ' ').trim()
  if (text === '') return ''
  return text.length > limit ? text.slice(0, limit) + '…' : text
}

/**
 * 判断某一行能否「移到末尾」。
 * @param rows - 当前队列（顺序即发送顺序）。
 * @param index - 被操作行在队列中的下标。
 * @param options.locked - 面板是否正忙。
 */
export function evaluateToEnd(
  rows: readonly QueuedRowLike[],
  index: number,
  options: { readonly locked: boolean },
): MoveEvaluation {
  if (options.locked) return { movable: false, reason: 'busy' }
  const row = rows[index]
  if (row === undefined) return { movable: false, reason: 'busy' }
  if (index === rows.length - 1) return { movable: false, reason: 'last' }
  // remove 会回收本条占用的上传回执，重发就带不回附件，所以直接不允许。
  if (hasAttachment(row)) return { movable: false, reason: 'attachment' }
  return { movable: true }
}

/** 移动所需的宿主能力（由客户端注入，便于测试与复用）。 */
export interface QueueMoveApi {
  /** 移除一条排队消息；失败时第二个参数给出宿主原因，便于如实提示。 */
  remove: (itemId: string) => Promise<boolean>
  /** 把一段文本重新排到队尾。 */
  enqueue: (text: string) => Promise<boolean>
}

/** 一次移动的结果，供 UI 决定提示什么。 */
export type MoveOutcome =
  | { readonly kind: 'moved' }
  | { readonly kind: 'refused', readonly reason: MoveBlockReason }
  /** 中途出错；`stage` 指出是移除失败还是重发失败，`restored` 表示内容是否已放回。 */
  | { readonly kind: 'failed', readonly stage: 'remove' | 'enqueue', readonly restored: boolean }

/**
 * 把一条排队消息移到队尾。
 *
 * 这条消息会换新 id、发送时间刷新——这是「移除后重发」的必然结果，不是缺陷。
 * @param api - 移除与入队能力。
 * @param rows - 操作前的完整队列。
 * @param index - 被操作行下标。
 * @returns 结果；失败时若已移除，会把内容补回队尾并如实返回 restored。
 */
export async function moveQueuedRowToEnd(
  api: QueueMoveApi,
  rows: readonly QueuedRowLike[],
  index: number,
): Promise<MoveOutcome> {
  const verdict = evaluateToEnd(rows, index, { locked: false })
  if (!verdict.movable) return { kind: 'refused', reason: verdict.reason }
  const row = rows[index]
  const text = textOf(row)
  // 关键分支：这一步失败最常见（会话作用域不对 / 条目已被取走），必须和「重发失败」区分开。
  if (!await api.remove(row.id)) return { kind: 'failed', stage: 'remove', restored: true }
  if (await api.enqueue(text)) return { kind: 'moved' }
  // 已移除但重发失败：把内容放回队尾，至少不让消息凭空消失。
  const restored = await api.enqueue(text)
  return { kind: 'failed', stage: 'enqueue', restored }
}
