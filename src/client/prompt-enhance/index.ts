/**
 * 提示词优化的客户端接线：两个槽位注册 + 两份文案。
 *
 *   1. `conversation.input.left` —— 魔法棒按钮。宿主 InputBar 把该列表渲染在
 *      `conversation.input.permission`（权限选择框）之后，所以视觉上就在它后面。
 *   2. `settings.section` —— 设置里的「提示词优化」页（选模型 / 上下文开关）。
 *
 * 两个槽位都只在宿主提供对应声明时注册；宿主版本不认识 `conversation.input.left`
 * 时整块跳过，不影响侧栏。
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
// 类型侧拉进 ctx.slots / ctx.locale 的合并声明（运行期由宿主模块表提供）。
import type {} from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import { EnhanceButton, createEnhanceInjected, primeEnhancePreferences } from './EnhanceButton.tsx'
import { PromptEnhanceSettings } from './PromptEnhanceSettings.tsx'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
// 以下两个是会话 / 语言插件声明的命名空间合并点：
//   - 槽位（`conversation.input.left`、`settings.section`）由 conversation / settings 契约声明；
//   - 文案命名空间由本插件的 LocaleNamespaceMap 声明。
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'

import type {} from './namespaces.ts'

/** 输入框槽位的文案命名空间。 */
export const INPUT_NS = 'dsh-best-workspace.prompt-enhance'
/** 设置页文案的命名空间。 */
export const SETTINGS_NS = 'dsh-best-workspace.prompt-enhance.settings'

const zh = {
  'input.enhance.action': '优化提示词',
  'input.enhance.running': '正在优化提示词，点一下取消',
  'input.enhance.undo': '撤销这次优化',
  'input.enhance.undone': '已恢复优化前的草稿。',
  'input.enhance.busy': '消息正在发送，请稍后再优化。',
  'input.enhance.conflict': '草稿在优化期间被修改过，结果没有覆盖你的内容。',
  'input.enhance.failed': '提示词优化失败，草稿保持不变。',
}

const en = {
  'input.enhance.action': 'Enhance prompt',
  'input.enhance.running': 'Enhancing the prompt — click to cancel',
  'input.enhance.undo': 'Undo this enhancement',
  'input.enhance.undone': 'Restored the draft from before the enhancement.',
  'input.enhance.busy': 'A message is being sent; try again in a moment.',
  'input.enhance.conflict': 'The draft changed while enhancing, so the result was not applied.',
  'input.enhance.failed': 'Prompt enhancement failed; the draft is unchanged.',
}

const settingsZh = {
  'settings.workspace.description': '这里汇总当前工作区里由 DSH 工作区侧栏插件提供的功能开关。关闭某一项后，它在界面上的入口会一并隐藏。',
  'settings.workspace.title': '工作区设置',
  'settings.promptEnhance.title': '提示词优化',
  'settings.promptEnhance.description': '输入框左侧的魔法棒按钮会把当前草稿改写成一整段可直接执行的提示词，只改内容、不发送、不运行；点按钮旁的撤销箭头或按 Ctrl+Z 都能退回去。',
  'settings.promptEnhance.enabled': '显示提示词优化图标',
  'settings.promptEnhance.enabledHint': '在会话输入框的权限选择框后面显示魔法棒按钮。关闭后按钮隐藏，下面这些配置也不再出现。',
  'settings.promptEnhance.route': '用哪个模型改写',
  'settings.promptEnhance.routeHint': '默认跟随当前会话选中的模型。',
  'settings.promptEnhance.followSession': '跟随会话模型',
  'settings.promptEnhance.provider': '模型提供商',
  'settings.promptEnhance.model': '模型',
  'settings.promptEnhance.context': '参考会话上下文',
  'settings.promptEnhance.contextHint': '把本轮对话已经说定的目标与约束一起交给改写的模型，结果不会与你之前的决定冲突。',
  'settings.promptEnhance.on': '已开启',
  'settings.promptEnhance.off': '已关闭',
  'settings.promptEnhance.saved': '已保存',
  'settings.promptEnhance.saveFailed': '保存失败，请稍后重试。',
  'settings.promptEnhance.footnote': '改写是一次真实的模型调用：想更快拿到结果，可以指定一个响应更快的模型。',
}

const settingsEn = {
  'settings.workspace.description': 'This page collects the feature switches this workspace sidebar plugin contributes. Turning an item off also hides its entry points in the interface.',
  'settings.workspace.title': 'Workspace settings',
  'settings.promptEnhance.title': 'Prompt enhancement',
  'settings.promptEnhance.description': 'The magic wand beside the composer rewrites the current draft into a complete, directly executable prompt. It only edits the text — it never sends or runs it — and the undo arrow (or Ctrl+Z) restores the original.',
  'settings.promptEnhance.enabled': 'Show the prompt-enhancement icon',
  'settings.promptEnhance.enabledHint': 'Show the magic wand after the permission picker in the composer toolbar. Turning it off hides the button and the settings below it.',
  'settings.promptEnhance.route': 'Model used for rewriting',
  'settings.promptEnhance.routeHint': 'By default this follows the model selected in the current session.',
  'settings.promptEnhance.followSession': 'Follow the session model',
  'settings.promptEnhance.provider': 'Provider',
  'settings.promptEnhance.model': 'Model',
  'settings.promptEnhance.context': 'Reference the conversation',
  'settings.promptEnhance.contextHint': 'Pass the goals and constraints already settled in this conversation to the rewriting model, so the result cannot contradict them.',
  'settings.promptEnhance.on': 'On',
  'settings.promptEnhance.off': 'Off',
  'settings.promptEnhance.saved': 'Saved',
  'settings.promptEnhance.saveFailed': 'Could not save; try again later.',
  'settings.promptEnhance.footnote': 'Enhancing is a real model call: pick a faster model if you want quicker results.',
}

/** 尝试注册一个槽位：宿主版本较早、声明被别的插件替换时静默跳过，而不是让整块注册抛错。 */
function tryRegister(ctx: ClientContext, name: string, register: () => void): boolean {
  try {
    ;(ctx as any).slots.inject(name, (() => {
      register()
      return () => {}
    }))
    return true
  } catch (error) {
    console.warn(`[dsh-best-workspace] 提示词优化跳过槽位 ${name}`, error)
    return false
  }
}

/** 模型选择插件暴露给页面的目录：里面同时装着 provider / model 列表与当前默认路由。 */
interface ModelDirectoryFace {
  readonly store: { getSnapshot: () => { readonly current?: { provider?: string; model?: string } | null, readonly groups?: readonly any[] } }
  load?: () => Promise<unknown> | undefined
}

/**
 * 拿到模型目录：输入框的模型选择器读的就是这一份。
 * 服务由 dsh-client-ui-model-selection 提供，名字是 `modelDirectories`。
 */
function modelDirectoryOf(ctx: ClientContext): ModelDirectoryFace | undefined {
  try {
    const directories = (ctx as any).get?.('modelDirectories')
    return directories !== undefined && typeof directories.directoryFor === 'function' ? directories : undefined
  } catch {
    return undefined
  }
}

/** 当前会话的模型目录（目录按会话创建，同一份数据驱动输入框的模型选择器）。 */
function currentDirectory(ctx: ClientContext, sessionId: string): ModelDirectoryFace | undefined {
  try {
    const services = modelDirectoryOf(ctx)
    return services === undefined ? undefined : (services as any).directoryFor(sessionId)
  } catch {
    return undefined
  }
}

/**
 * 设置页的下拉框数据：从模型目录读 provider / model。
 * 目录是宿主下发的当前可用路由，比 remote.llm 更贴近输入框实际能选的模型。
 */
function enhanceDirectory(ctx: ClientContext) {
  const snapshot = () => {
    try {
      const sessionId = (ctx as any)?.sessions?.current?.()
      if (typeof sessionId !== 'string' || sessionId === '') return {}
      return (currentDirectory(ctx, sessionId)?.store.getSnapshot() ?? {}) as { groups?: readonly any[] }
    } catch {
      return {} as { groups?: readonly any[] }
    }
  }
  const listProviders = (): readonly { id: string; name?: string }[] => {
    const groups = snapshot().groups ?? []
    return groups
      .map((group: any) => ({ id: String(group?.id ?? ''), name: typeof group?.name === 'string' ? group.name : undefined }))
      .filter((entry) => entry.id !== '')
  }
  const listModels = (provider: string): readonly { id: string; name?: string }[] => {
    const group = (snapshot().groups ?? []).find((candidate: any) => candidate?.id === provider)
    return Array.isArray(group?.models)
      ? group.models
          .map((model: any) => ({ id: String(model?.id ?? ''), name: typeof model?.name === 'string' ? model.name : undefined }))
          .filter((entry: { id: string }) => entry.id !== '')
      : []
  }
  return { listProviders, listModels }
}

/**
 * 当前会话实际会使用的路由：与输入框模型选择器同源。
 *
 * 模型选择器显示的优先是会话投影里的 `next`，没有就把目录里的默认路由当作当前值
 * （见 dsh-client-ui-model-selection 的 syncInputs）。这里照同样的规则取值，
 * 保证「跟随会话模型」和你在输入框里看到的是同一个模型。
 */
function resolveClientRoute(ctx: ClientContext, sessionId: string): { provider: string, model: string } | undefined {
  try {
    const binding = (ctx as any).sessions?.binding?.(sessionId)
    const projected = binding?.session?.projections?.faceOf?.('modelSelection')?.getSnapshot?.() as
      { next?: { provider?: string, model?: string } | null, lastUsed?: { provider?: string, model?: string } | null } | undefined
    const services = modelDirectoryOf(ctx)
    const directory = services === undefined ? undefined : (services as any).directoryFor(sessionId)
    const current = directory === undefined ? null : (directory.store.getSnapshot() as { current?: { provider?: string; model?: string } | null }).current
    for (const candidate of [projected?.next, current, projected?.lastUsed]) {
      const provider = candidate?.provider
      const model = candidate?.model
      if (typeof provider === 'string' && provider !== '' && typeof model === 'string' && model !== '') {
        return { provider, model }
      }
    }
  } catch {}
  return undefined
}
/** 注册魔法棒按钮与设置页。 */
export function registerPromptEnhance(ctx: ClientContext): void {
  const locale = ctx.locale as unknown as { register: (ns: string, dict: object) => () => void, bind: (ns: string) => (key: string) => string }
  ctx.effect(() => locale.register(INPUT_NS, { zh, en }), 'dsh-best-workspace: prompt-enhance copy')
  ctx.effect(() => locale.register(SETTINGS_NS, { zh: settingsZh, en: settingsEn }), 'dsh-best-workspace: prompt-enhance settings copy')
  const tInput = locale.bind(INPUT_NS)
  const tSettings = locale.bind(SETTINGS_NS)
  primeEnhancePreferences()

  // 列表槽位的 `order` 实际没被 ItemRow 消费（宿主渲染顺序＝注册顺序），所以这条
  // 注册必须发生在任何其它 conversation.input.left 条目之前：本插件目前没有别的
  // 左侧条目，将来要加请排在它后面。
  tryRegister(ctx, 'conversation.input.left', () => (ctx as any).slots.register({
    name: 'conversation.input.left',
    id: 'dsh-best-workspace-prompt-enhance',
    locale: INPUT_NS,
    inject: (sessionId: string) => ({
      ...createEnhanceInjected(ctx, sessionId),
      // 输入框正在显示的模型：和模型选择器同一份数据，用户换了模型下一次点击就是新路由。
      route: resolveClientRoute(ctx, sessionId),
      t: tInput as (key: string) => string,
    }),
  }, EnhanceButton as any))

  const directory = enhanceDirectory(ctx)
  tryRegister(ctx, 'settings.section', () => (ctx as any).slots.register({
    name: 'settings.section',
    id: 'dsh-best-workspace-prompt-enhance',
    order: 60,
    label: () => tSettings('settings.workspace.title'),
    locale: SETTINGS_NS,
    inject: () => ({
      t: tSettings as (key: string) => string,
      listProviders: directory.listProviders,
      listModels: directory.listModels,
    }),
  }, PromptEnhanceSettings as any))
}
