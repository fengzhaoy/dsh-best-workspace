/**
 * 目录选择器桥接：把 browse 交互面接到工作区的三个 directoryFlow 空洞上。
 *
 * 为什么需要它
 * ------------
 * cordis.patch.yml 里停用了 directory-picker-auto（macOS 上它的 native
 * osascript 选择器会卡在 AppKit 模态循环里），改成直接组合 browse 交互对：
 * 宿主后端 @deepseek-ai/dsh-host-directory-picker-browse（提供 list / create 端点），
 * 加上客户端面。
 *
 * 但没有任何一期包会主动占住 sidebar.workspaces.directoryFlow 这类「空洞」：
 * auto 包的客户端半边只有在读到宿主广告 __DSH_DIRECTORY_PICKER_BACKEND__ 时
 * 才会注册它们（browse 后端不发广告），于是「添加工作区」按钮根本不渲染。
 * 官方文档把「钉住某个交互」定义为自行组合这一对并补齐空洞 —— 本模块就是那一步，
 * 区别在于对话框是我们自己的（同字体 / 同密度 / 同主题令牌）。
 *
 * 空洞契约（由 workspace 系列插件声明，三者 owner props 相同）：
 *   - sidebar.workspaces.directoryFlow            —— 侧栏「添加工作区」
 *   - conversation.hero.workspace.directoryFlow   —— 会话空态里的工作区选择器
 *   - workspace.picker.directoryFlow              —— workspace.picker 工厂次实例
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
// 类型侧拉进 ctx.slots / ctx.locale / ctx.remoteAccess 的合并声明（运行期由宿主模块表提供）。
import type {} from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import { DirectoryBrowser } from './DirectoryBrowser.tsx'
import type { PickerCreate, PickerDirectory, PickerLabels } from './DirectoryBrowser.tsx'

/** 对话框文案的 locale 命名空间（与侧栏文案分开放，互不干扰）。 */
export const PICKER_NS = 'dsh-best-workspace.directory-picker'

const zh = {
  'browser.title': '选择工作区目录',
  'browser.home': '主目录',
  'browser.newFolder': '新建文件夹',
  'browser.folderName': '文件夹名称',
  'browser.createIn': '在“{name}”中新建文件夹',
  'browser.untitledFolder': '未命名文件夹',
  'browser.create': '创建',
  'browser.cancel': '取消',
  'browser.open': '打开',
  'browser.editPath': '编辑路径',
  'browser.loading': '加载中…',
  'browser.truncated': '文件夹过多，仅显示开头部分。',
  'browser.showHidden': '显示隐藏文件',
}

const en = {
  'browser.title': 'Select Workspace Directory',
  'browser.home': 'Home',
  'browser.newFolder': 'New folder',
  'browser.folderName': 'Folder name',
  'browser.createIn': 'New folder in "{name}"',
  'browser.untitledFolder': 'Untitled folder',
  'browser.create': 'Create',
  'browser.cancel': 'Cancel',
  'browser.open': 'Open',
  'browser.editPath': 'Edit path',
  'browser.loading': 'Loading…',
  'browser.truncated': 'Too many folders to list; only the beginning is shown.',
  'browser.showHidden': 'Show hidden files',
}

/** 空洞 owner props：宿主交给占用者的全部对话。 */
export interface DirectoryFlowOwnerProps {
  open: boolean
  busy?: boolean
  onPicked: (path: string) => void
  onCancel: () => void
  onError?: (message: string) => void
}

/** 三处 directoryFlow 空洞。 */
const DIRECTORY_FLOW_HOLES = [
  'sidebar.workspaces.directoryFlow',
  'conversation.hero.workspace.directoryFlow',
  'workspace.picker.directoryFlow',
] as const

/**
 * 列目录所依赖的远端端点。browse 后端（cordis.patch.yml 里挂的
 * directory-picker-browse-backend）为 owner 提供 list / createDirectory；
 * 其他客户端（非 owner）要靠访问策略放行，此时按钮隐藏而不是弹一个空对话框。
 */
const LIST_ACTION = 'directoryPicker/list'

/**
 * 读取宿主服务的“安全通道”。
 *
 * cordis 的 ctx 代理只放行在该插件 fiber 的 inject 里声明过的名字：读未声明的
 * 服务会抛 `cannot get property "…" without inject`，异常若冒出插件 apply，
 * 整个客户端条目就激活失败（插件页提示「本页面的插件未能完成同步」）。
 * uiWorkspace / remoteAccess 不属于本插件 fiber 的 inject，所以一律经
 * reflect.get 读取并兜底：拿不到返回 undefined，调用方自己降级。
 */
function readService(ctx: ClientContext, name: string): any {
  try {
    const reflected = (ctx as any).reflect?.get?.(name)
    if (reflected !== undefined) return reflected
  } catch {
    // 未声明的服务：继续走下面的兜底。
  }
  try {
    return (ctx as any)[name]
  } catch {
    return undefined
  }
}

/**
 * 空白路径等同于「没有给路径」。
 *
 * 宿主的 browse 后端把缺省参数解释成主目录，但显式传 '' 走的是另一条分支：
 * 它只接受绝对路径，于是回 cannot list "": not a fully qualified path。
 */
function blankPath(path: unknown): boolean {
  return typeof path !== 'string' || path.trim() === ''
}

/** 三处空洞共用的出口组件：只把 owner props 与宿主服务转交给对话框。 */
export function createDirectoryFlowOutlet(ctx: ClientContext) {
  const directory: PickerDirectory = {
    // 调用时现取 uiWorkspace：它可能晚于本插件就绪，缓存下来就会一直失败。
    listDirectory: (path?: string, signal?: AbortSignal) => {
      const uiWorkspace = readService(ctx, 'uiWorkspace')
      if (typeof uiWorkspace?.listDirectory !== 'function') {
        return Promise.reject(new Error('目录浏览服务尚未就绪。'))
      }
      // 空串不是合法路径：宿主的 browse 后端只认绝对路径（缺省 = 主目录），
      // 传 '' 会直接回 cannot list "": not a fully qualified path。
      return uiWorkspace.listDirectory(blankPath(path) ? undefined : path, signal)
    },
  }
  const createDirectory = (path: string, name: string): Promise<string> => {
    const uiWorkspace = readService(ctx, 'uiWorkspace')
    if (typeof uiWorkspace?.createDirectory !== 'function') {
      return Promise.reject(new Error('目录创建服务尚未就绪。'))
    }
    if (blankPath(path)) return Promise.reject(new Error('没有选中的目录。'))
    return uiWorkspace.createDirectory(path, name)
  }

  return function DirectoryFlowOutlet(props: DirectoryFlowOwnerProps) {
    // 每次渲染现读文案：切换语言后对话框立刻跟着变，不会被首次渲染的 t 锁死。
    const t = (readService(ctx, 'locale')?.bind?.(PICKER_NS) ?? ((key: string) => key)) as (key: string) => string
    const labels: PickerLabels = {
      title: t('browser.title'),
      home: t('browser.home'),
      loading: t('browser.loading'),
      truncated: t('browser.truncated'),
      showHidden: t('browser.showHidden'),
      editPath: t('browser.editPath'),
      newFolder: t('browser.newFolder'),
      folderName: t('browser.folderName'),
      untitledFolder: t('browser.untitledFolder'),
      createIn: (name: string) => t('browser.createIn').replace('{name}', name),
      create: t('browser.create'),
      cancel: t('browser.cancel'),
      open: t('browser.open'),
    }
    const create: PickerCreate = {
      directory: createDirectory,
      labels: {
        newFolder: labels.newFolder,
        folderName: labels.folderName,
        untitledFolder: labels.untitledFolder,
        createIn: labels.createIn,
        create: labels.create,
      },
    }
    return (
      <DirectoryBrowser
        open={props.open}
        busy={props.busy}
        directory={directory}
        create={create}
        labels={labels}
        onOpen={(path) => props.onPicked(path)}
        onClose={() => props.onCancel()}
      />
    )
  }
}

/**
 * 注册目录选择器。
 *
 * 侧栏那份通过 legacy-app 的 registerWorkspaceDirectoryFlow 生效：它监听
 * sidebar.workspaces.directoryFlow，把条目转发到本插件自绘的
 * sidebar.codex.directoryFlow 单槽里渲染 —— 这里注册的正是它要转发的对象。
 *
 * 两种退化都只影响本功能，不影响侧栏本身：
 *   - 某个空洞在当前宿主版本里不存在：inject 回调不会执行，自然跳过；
 *   - 宿主没有 remoteAccess 服务：直接注册，不做授权跟随。
 */
export function registerDirectoryPicker(ctx: ClientContext): void {
  const locale = (ctx as any).locale
  ctx.effect(() => locale.register(PICKER_NS, { zh, en }), 'dsh-best-workspace: directory picker copy')
  const Outlet = createDirectoryFlowOutlet(ctx)
  const slots = (ctx as any).slots
  // remoteAccess 不在本插件 fiber 的 inject 里：经 readService 读取，缺失时退化为直接注册。
  const remoteAccess = readService(ctx, 'remoteAccess')

  for (const hole of DIRECTORY_FLOW_HOLES) {
    // inject 先探测空洞声明，再跟随 directoryPicker/list 的访问答案装卸。
    try {
      ctx.effect(
        () => slots.inject(hole, () => {
          const register = () => slots.register({ name: hole }, Outlet as any)
          if (typeof remoteAccess?.whenAccess !== 'function') return register()
          return remoteAccess.whenAccess(LIST_ACTION, register)
        }),
        'dsh-best-workspace: directory picker ' + hole,
      )
    } catch (error) {
      ctx.logger?.warn?.('dsh-best-workspace: 目录选择器空洞不可用 ' + hole, error)
    }
  }
}
