/**
 * 提示词优化的客户端偏好存储：一份进程内快照 + 简单的订阅，宿主负责持久化。
 *
 * 偏好只有三项（用哪个模型改写、是否参考上下文），读写都走宿主端点；这里不缓存**改写
 * 结果**，也不持久化到 localStorage——多浏览器打开同一 profile 时以宿主为准。
 */
import {
  DEFAULT_PREFERENCES,
  SETTINGS_PATH,
} from '../../shared/prompt-enhance-protocol.ts'
import type { EnhancePreferences } from '../../shared/prompt-enhance-protocol.ts'

type Listener = () => void

export interface EnhanceStore {
  getSnapshot(): EnhancePreferences
  subscribe(listener: Listener): () => void
  /** 从宿主读一次偏好（面板打开或首次渲染时）。 */
  load(): Promise<void>
  /** 写回宿主；乐观更新，失败时回滚。 */
  save(patch: Partial<Omit<EnhancePreferences, 'exists'>>): Promise<boolean>
}

export function createEnhanceStore(): EnhanceStore {
  let snapshot: EnhancePreferences = DEFAULT_PREFERENCES
  let loading: Promise<void> | undefined
  const listeners = new Set<Listener>()

  const publish = (next: EnhancePreferences): void => {
    snapshot = next
    for (const listener of listeners) {
      try {
        listener()
      } catch {}
    }
  }

  const load = (): Promise<void> => {
    if (loading !== undefined) return loading
    loading = (async () => {
      try {
        const response = await fetch(SETTINGS_PATH, { credentials: 'same-origin', cache: 'no-store' })
        if (!response.ok) return
        const body = await response.json() as { ok?: boolean; preferences?: Partial<EnhancePreferences> }
        if (body?.ok === true && body.preferences !== undefined) {
          // 宿主版本可能早于 `enabled` 字段：缺失时按默认开启处理，绝不能因为缺字段把魔法棒藏掉。
          publish({
            ...DEFAULT_PREFERENCES,
            ...body.preferences,
            enabled: body.preferences.enabled !== false,
          })
        }
      } catch {
        // 读不到就用默认值：增强本身有单独的失败反馈，不在这里打扰用户。
      } finally {
        loading = undefined
      }
    })()
    return loading
  }

  const save = async (patch: Partial<Omit<EnhancePreferences, 'exists'>>): Promise<boolean> => {
    const previous = snapshot
    publish({ ...snapshot, ...patch, exists: true })
    try {
      const response = await fetch(SETTINGS_PATH, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          enabled: snapshot.enabled,
          provider: snapshot.provider,
          model: snapshot.model,
          useContext: snapshot.useContext,
        }),
      })
      if (!response.ok) throw new Error('settings write failed')
      const body = await response.json() as { ok?: boolean; preferences?: EnhancePreferences }
      if (body?.ok !== true || body.preferences === undefined) throw new Error('settings write failed')
      publish(body.preferences)
      return true
    } catch {
      publish(previous)
      return false
    }
  }

  return { getSnapshot: () => snapshot, subscribe: (listener: Listener) => {
    listeners.add(listener)
    return () => { listeners.delete(listener) }
  }, load, save }
}

/** 进程内单例：输入框按钮与设置面板共享同一份偏好。 */
export const enhanceStore: EnhanceStore = createEnhanceStore()

/** 用 `useSyncExternalStore` 需要的稳定适配器。 */
export function subscribeEnhance(listener: Listener): () => void {
  return enhanceStore.subscribe(listener)
}

export function getEnhanceSnapshot(): EnhancePreferences {
  return enhanceStore.getSnapshot()
}
