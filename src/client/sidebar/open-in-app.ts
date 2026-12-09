/**
 * 「在应用中打开」——侧栏里唯一的宿主调用实现。
 *
 * 参照 dsh web 的 `@deepseek-ai/dsh-client-ui-open-in-app`：它的「在应用中打开」
 * 本质上是对宿主两条公开端点的调用，而不是某个菜单组件内部的行为：
 *   - `open-in-app/apps`：GET，返回本机可用的应用 id（按宿主菜单顺序）；
 *   - `open-in-app/open`：POST `{ app, path }`，让宿主用该应用打开这个目录。
 * 侧栏直接复用这两条端点，入参是项目路径，不重写任何打开逻辑。
 *
 * 文案复用参照插件已经注册的 `open-in-app` 命名空间（应用名、「在应用中打开」、
 * 「无法打开」），避免同一句话在仓库里出现第二份翻译。
 */

/** 宿主公开端点（与 `@deepseek-ai/dsh-host-open-in-app/shared` 的常量逐字一致）。 */
const APPS_ROUTE = 'open-in-app/apps'
const OPEN_ROUTE = 'open-in-app/open'
/** 每个应用 id 的 PNG 图标端点（宿主从应用包里抽出来的真实图标）。 */
const ICON_PREFIX = 'open-in-app/icon'

/** 某个应用的图标 URL。 */
export function openInAppIconUrl(appId: string): string {
  return `${ICON_PREFIX}/${appId}`
}

/** 参照插件注册文案的命名空间。 */
export const OPEN_IN_APP_NS = 'open-in-app'

/** 应用 id → 文案键。与参照实现的 `APP_LABEL_KEY` 对齐；不在此表里的 id 不显示。 */
const APP_LABEL_KEYS: Readonly<Record<string, string>> = {
  finder: 'app.finder',
  explorer: 'app.explorer',
  filemanager: 'app.filemanager',
  cursor: 'app.cursor',
  vscode: 'app.vscode',
  vscodeinsiders: 'app.vscodeinsiders',
  windsurf: 'app.windsurf',
  zed: 'app.zed',
  sublimetext: 'app.sublimetext',
  xcode: 'app.xcode',
  androidstudio: 'app.androidstudio',
  intellij: 'app.intellij',
  pycharm: 'app.pycharm',
  webstorm: 'app.webstorm',
  phpstorm: 'app.phpstorm',
  goland: 'app.goland',
  rider: 'app.rider',
  rustrover: 'app.rustrover',
  fork: 'app.fork',
  sourcetree: 'app.sourcetree',
  github: 'app.github',
  tower: 'app.tower',
  gitkraken: 'app.gitkraken',
  smartgit: 'app.smartgit',
  sublimemerge: 'app.sublimemerge',
  ghostty: 'app.ghostty',
  warp: 'app.warp',
  iterm: 'app.iterm',
  kitty: 'app.kitty',
  terminal: 'app.terminal',
  windowsterminal: 'app.windowsterminal',
  gitbash: 'app.gitbash',
  gnometerminal: 'app.gnometerminal',
  konsole: 'app.konsole',
}

/** 一次菜单构建所需的一切。 */
export interface WorkspaceOpenTarget {
  /** 项目绝对路径；没有路径的项目条目不出现「在应用」。 */
  readonly path: string | undefined
  /** 宿主探测到的应用 id（未就绪时为空数组）。 */
  readonly apps: readonly string[]
  /** 该 id 在当前语言下的名称。 */
  readonly label: (appId: string) => string
  /** 菜单文案（`menu.openIn` 等）与错误提示（`path.openError`）都来自这里。 */
  readonly t: (key: string) => string
  /** 是否已有一次打开正在进行。 */
  readonly busy: boolean
}

/** 菜单项（与侧栏 `MenuPanel` 消费的形状一致：id / label / icon / disabled / submenu）。 */
export type OpenInAppMenuItem =
  | { readonly type: 'separator', readonly id: string }
  | {
    readonly id: string
    readonly label: string
    readonly icon?: unknown
    readonly disabled?: boolean
    readonly submenu?: readonly OpenInAppMenuItem[]
  }

type IconBuilder = () => unknown

/**
 * 构造项目菜单里的「在应用中打开」子菜单。
 *
 * 形状与参照实现一致：一项「在应用中打开」（图标＝参照插件给这类动作用的上升箭头），
 * 下面挂本机可用的应用，每个应用带它自己的真实图标（宿主 `open-in-app/icon/<id>`，
 * 与中间面板同一个来源）；图标加载失败时回退成同一个上升箭头，不会出现空图标列。
 * 没有路径或没有可用应用时整项不出现，与参照实现返回空数组一致。
 *
 * @param target - 项目路径、应用目录与文案来源。
 * @param actionIcon - 「在应用中打开」这一项自己的图标。
 * @param applicationIcon - 每个应用图标；由调用方决定用 img 还是回退字形。
 * @param onLaunch - 点击某个应用时的回调（由调用方负责真正发请求）。
 * @returns 菜单项数组；不满足显示条件时返回空数组。
 */
export function buildOpenInAppMenuItem(
  target: WorkspaceOpenTarget,
  actionIcon: IconBuilder | undefined,
  applicationIcon: (appId: string) => unknown,
  onLaunch: (appId: string) => void,
): readonly OpenInAppMenuItem[] {
  const path = target.path
  if (path === undefined || path === '') return []
  const applications = target.apps.filter(appId => APP_LABEL_KEYS[appId] !== undefined)
  if (applications.length === 0) return []
  const children: OpenInAppMenuItem[] = applications.map(appId => ({
    id: `openWith:${appId}`,
    label: target.label(appId),
    icon: applicationIcon(appId),
    disabled: target.busy,
  }))
  return [{
    id: 'openWith',
    label: target.t('menu.openIn'),
    disabled: target.busy,
    submenu: children,
    ...(actionIcon === undefined ? {} : { icon: actionIcon() }),
  }]
}
/** 解析子菜单项 id（`openWith:appId`），用于把点击转成一次打开。 */
export function parseOpenInAppActionId(id: string): string | undefined {
  const prefix = 'openWith:'
  if (!id.startsWith(prefix)) return undefined
  const appId = id.slice(prefix.length)
  return appId === '' ? undefined : appId
}

/** 宿主端点的读取与打开（侧栏里唯一发这两条请求的地方）。 */
export interface OpenInAppTransport {
  /** 读一次可用应用；失败返回空数组（菜单随之不出现）。 */
  loadApps: () => Promise<readonly string[]>
  /** 让宿主用该应用打开目录；返回是否成功。 */
  launch: (appId: string, path: string) => Promise<boolean>
}

export function createOpenInAppTransport(): OpenInAppTransport {
  let pending: Promise<readonly string[]> | undefined
  const loadApps = (): Promise<readonly string[]> => {
    // 每次页面会话只探测一次，与参照实现的 controller.load() 同语义。
    pending ??= (async () => {
      try {
        const response = await fetch(APPS_ROUTE, {
          headers: { accept: 'application/json' },
          credentials: 'same-origin',
          cache: 'no-store',
        })
        if (!response.ok) return []
        const payload = await response.json() as { apps?: unknown }
        return Array.isArray(payload?.apps)
          ? payload.apps.filter((id): id is string => typeof id === 'string')
          : []
      } catch {
        return []
      }
    })()
    return pending
  }
  const launch = async (appId: string, path: string): Promise<boolean> => {
    try {
      const response = await fetch(OPEN_ROUTE, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ app: appId, path }),
      })
      return response.ok
    } catch {
      return false
    }
  }
  return { loadApps, launch }
}

/** 侧栏持有的进程级句柄：菜单构建与点击共用一个传输实现。 */
export interface OpenInAppHandle extends OpenInAppTransport {
  /** 最近一次读到的应用（同步读，供菜单渲染）。 */
  apps: () => readonly string[]
  /** 读一次可用应用并计入缓存；菜单已存在时不会阻塞渲染。 */
  refresh: () => Promise<void>
}

export function createOpenInAppHandle(): OpenInAppHandle {
  const transport = createOpenInAppTransport()
  let apps: readonly string[] = []
  return {
    ...transport,
    apps: () => apps,
    loadApps: transport.loadApps,
    refresh: async () => { apps = await transport.loadApps() },
  }
}

/** 应用 id 对应的文案键；不在参照实现的应用表里时返回 undefined（不展示）。 */
export function openInAppLabelKey(appId: string): string | undefined {
  return APP_LABEL_KEYS[appId]
}