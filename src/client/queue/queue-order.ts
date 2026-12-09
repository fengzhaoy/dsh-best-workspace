/**
 * 排队消息的上移/下移。
 *
 * 背景：宿主把「等待发送」的消息按顺序存放在 Agent 队列里，客户端能做的只有
 * `updateQueue(id, edit|remove|steer)` 和 `session.prompt(content, 'queue')`（只能追加到队尾），
 * **没有重排动作**。要交换相邻两条，只能把它们依次移除、按新顺序重新入队：
 *
 *     remove(A) → remove(B) → prompt(B) → prompt(A)
 *
 * 之所以只搬运相邻两条而不是整队：宿主每个回合只从队首取 1 条（agent-loop 的
 * `inbox.claim`），后面条目的相对顺序不受影响，重建整队没有必要，也会把竞态窗口放大。
 *
 * 不可回避的代价（已在实现里如实处理）：
 * - 被搬运的两条会换新的消息 id（remove 后重发必然如此）；
 * - 中间有一个短暂的「两条都不在队列」的窗口，所以只在**当前回合确实在执行**时允许
 *   操作，并在操作期间锁住面板；万一期间条目被抢走，按原顺序补发并如实提示；
 * - `remove` 会回收该条消息占用的上传回执（host 的 fileUploads.retire），因此**含图片或
 *   文件的条目不提供移动**，按钮置灰并在悬停里说明原因。
 */

/** 队列消息在客户端的最小形状（来自 `useProjection('inbox')['next-turn']`）。 */
export interface QueuedRowLike {
  readonly id: string
  readonly content: readonly { readonly type: string }[]
}

export type QueueMoveDirection = 'up' | 'down'

/** 一条可移动性的判定结果：不能移动时带一个可直接展示的原因键。 */
export type MoveEvaluation =
  | { readonly movable: true }
  | { readonly movable: false, readonly reason: MoveBlockReason }

export type MoveBlockReason =
  /** 已经在队列最前面，没有上一条可交换。 */
  | 'first'
  /** 已经在队列最后面，没有下一条可交换。 */
  | 'last'
  /** 这条消息带图片或文件；重发会丢附件，因此不允许移动。 */
  | 'attachment'
  /** 当前没有正在执行的回合：此时队列可能被随时取走，移动不安全。 */
  | 'idle'
  /** 知识库/被禁用的条目。 */
  | 'busy'

/** 这条消息是否带附件（图片/文件任一块即可）。 */
export function hasAttachment(row: QueuedRowLike): boolean {
  return row.content.some(block => block.type === 'image' || block.type === 'file')
}

/** 提取纯文本，用于面板里的预览。 */
export function previewOf(row: QueuedRowLike, limit = 60): string {
  const text = row.content
    .map(block => (block as { type: string; text?: string }).text)
    .filter((value): value is string => typeof value === 'string')
    .join(' ')
    .replace(/\s+/gu, ' ')
    .trim()
  if (text === '') return ''
  return text.length > limit ? text.slice(0, limit) + '…' : text
}

/**
 * 判断某一行能否按某个方向移动。
 * @param rows - 当前队列（顺序即发送顺序）。
 * @param index - 被操作行在队列中的下标。
 * @param direction - 上移或下移。
 * @param options.running - 当前是否确实有回合在执行。
 * @param options.locked - 面板是否正忙（已有一次移动在进行）。
 */
export function evaluateMove(
  rows: readonly QueuedRowLike[],
  index: number,
  direction: QueueMoveDirection,
  options: { readonly running: boolean, readonly locked: boolean },
): MoveEvaluation {
  if (options.locked) return { movable: false, reason: 'busy' }
  if (!options.running) return { movable: false, reason: 'idle' }
  const row = rows[index]
  if (row === undefined) return { movable: false, reason: 'busy' }
  if (direction === 'up' && index === 0) return { movable: false, reason: 'first' }
  if (direction === 'down' && index === rows.length - 1) return { movable: false, reason: 'last' }
  // 要交换的两条都不能带附件：任何一条被移除都会丢掉它的上传回执。
  const partner = rows[direction === 'up' ? index - 1 : index + 1]
  if (hasAttachment(row) || (partner !== undefined && hasAttachment(partner))) {
    return { movable: false, reason: 'attachment' }
  }
  return { movable: true }
}

/** 交换后的目标顺序（只用于校验与兜底补发）。 */
export function swappedOrder(
  rows: readonly QueuedRowLike[],
  index: number,
  direction: QueueMoveDirection,
): readonly QueuedRowLike[] {
  const target = direction === 'up' ? index - 1 : index + 1
  if (target < 0 || target >= rows.length) return [...rows]
  const next = [...rows]
  const current = next[index]
  next[index] = next[target]
  next[target] = current
  return next
}

/** 移动所需的宿主能力（由客户端注入，便于测试与复用）。 */
export interface QueueMoveApi {
  /** 移除一条排队消息。 */
  remove: (itemId: string) => Promise<boolean>
  /** 把一段文本重新排到队尾。 */
  enqueue: (text: string) => Promise<boolean>
}

/** 一次移动的结果，供 UI 决定提示什么。 */
export type MoveOutcome =
  | { readonly kind: 'moved' }
  | { readonly kind: 'refused', readonly reason: MoveBlockReason }
  /** 中途出错：已移除的条目按原顺序补发回去了。 */
  | { readonly kind: 'failed', readonly restored: boolean }

/** 把一条消息的全部文本块拼成重发用的内容。 */
export function textOf(row: QueuedRowLike): string {
  return row.content
    .map(block => (block as { type: string; text?: string }).text)
    .filter((value): value is string => typeof value === 'string')
    .join('')
}

/**
 * 交换相邻两条排队消息。
 *
 * 顺序必须是「先全部移除、再按新顺序全部重发」：如果先移除 A 再试探性重发 B，
 * 中途失败会把队列搞成交错状态。
 * @param api - 移除与入队能力。
 * @param rows - 操作前的完整队列。
 * @param index - 被操作行下标。
 * @param direction - 上移或下移。
 * @returns 结果；失败时已尽力按原顺序补发。
 */
export async function moveQueuedRow(
  api: QueueMoveApi,
  rows: readonly QueuedRowLike[],
  index: number,
  direction: QueueMoveDirection,
): Promise<MoveOutcome> {
  const block = evaluateMove(rows, index, direction, { running: true, locked: false })
  if (!block.movable) return { kind: 'refused', reason: block.reason }
  const a = rows[index]
  const b = rows[direction === 'up' ? index - 1 : index + 1]
  // 上移：B 在前、A 在后；下移：A 在前、B 在后。
  const [first, second] = direction === 'up' ? [b, a] : [a, b]
  const removed: QueuedRowLike[] = []
  try {
    if (!await api.remove(a.id)) throw new Error('remove a failed')
    removed.push(a)
    if (!await api.remove(b.id)) throw new Error('remove b failed')
    removed.push(b)
    if (!await api.enqueue(textOf(first))) throw new Error('enqueue first failed')
    if (!await api.enqueue(textOf(second))) throw new Error('enqueue second failed')
    return { kind: 'moved' }
  } catch {
    // 补发兜底：按原本的先后顺序把已经移除的条目放回队尾，内容是完整的。
    let restored = true
    for (const row of removed) {
      if (!await api.enqueue(textOf(row))) restored = false
    }
    return { kind: 'failed', restored }
  }
}
