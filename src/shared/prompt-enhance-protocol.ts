/**
 * 会话输入框「提示词优化」（魔法棒）的共享类型：浏览器半与宿主半共用的路由应答信封。
 *
 * 宿主只做两件事：读草稿（+ 可选的历史上下文）→ 调一次模型 → 返回改写后的整段提示词。
 * 文本永远不会在宿主侧被提交：写回输入框由浏览器半用 `setDraft()` 完成，用户可以 Ctrl+Z 撤回。
 */

/** 宿主端点：改写一段草稿。 */
export const ENHANCE_PATH = '/api/dsh-best-workspace/prompt-enhance'
/** 宿主端点：保存 / 读取用户的增强偏好（模型路由、上下文开关）。 */
export const SETTINGS_PATH = '/api/dsh-best-workspace/prompt-enhance/settings'

/** 请求体：浏览器半提交的一条增强请求。 */
export interface EnhanceRequest {
  /** 输入框中除内联引用芯片之外的纯文本草稿。 */
  readonly draft: string
  /** 当前会话 id；只用于宿主侧读取历史上下文与日志定位。 */
  readonly sessionId?: string
  /** 草稿旁边的内联引用（@文件 等芯片的剪贴板文本），只作为事实保留。 */
  readonly references?: readonly string[]
  /** 本次请求是否允许宿主读取会话历史作为上下文。 */
  readonly useContext?: boolean
  /**
   * 浏览器侧看到的当前会话路由（provider / model）。
   *
   * 输入框本身就在渲染这个选择，浏览器一定知道它；宿主侧的会话投影在首帧或
   * 尚未发起模型请求时可能是空的，所以由客户端带上，宿主优先采信。
   */
  readonly route?: { readonly provider: string; readonly model: string }
  /**
   * 浏览器侧读到的会话历史（最近的用户 / 助手消息，已按行拼好）。
   *
   * 宿主的 `ctx.sessions` 是服务端会话存储，浏览器里的会话对象不在同一个进程，
   * 所以「参考上下文」必须由输入框所在的一侧读出来随请求带上。
   */
  readonly history?: string
  /** 浏览器侧的请求 id，用于宿主日志与取消对齐。 */
  readonly requestId?: string
}

/** 成功应答：改写后的整段提示词。 */
export interface EnhanceSuccess {
  readonly ok: true
  /** 写回输入框的完整文本。 */
  readonly prompt: string
  /** 模型判定草稿已经足够清楚、只做了最小校正时为 true。 */
  readonly unchanged: boolean
  /** 本次实际使用的路由（用于提示与排查）。 */
  readonly provider: string
  readonly model: string
  /** 是否真的带上了会话历史。 */
  readonly usedContext: boolean
}

/** 失败应答：带稳定的错误码与可直接展示给用户的中文说明。 */
export interface EnhanceFailure {
  readonly ok: false
  /** ABORTED / TIMEOUT / UNAVAILABLE / NO_ADAPTER / EMPTY / TOO_LARGE / INTERNAL 等。 */
  readonly code: string
  readonly message: string
}

export type EnhanceResponse = EnhanceSuccess | EnhanceFailure

/** 用户偏好；宿主持久化在 profile 目录，浏览器半只读不写模型路由以外的字段。 */
export interface EnhancePreferences {
  /** 输入框是否显示「提示词优化」魔法棒（以及侧栏设置里的相关配置）；默认开启。 */
  readonly enabled: boolean
  /** 固定用于改写的 provider；空字符串表示跟随当前会话模型。 */
  readonly provider: string
  /** 固定用于改写的 model；与 provider 必须同时设置。 */
  readonly model: string
  /** 改写时是否参考会话历史（用户已经说过的目标与约束）。 */
  readonly useContext: boolean
  /** 偏好文件是否存在（首次运行时为 false）。 */
  readonly exists: boolean
}

export interface SettingsResponse {
  readonly ok: true
  readonly preferences: EnhancePreferences
}

export const DEFAULT_PREFERENCES: EnhancePreferences = Object.freeze({
  enabled: true,
  provider: '',
  model: '',
  useContext: true,
  exists: false,
})
