/**
 * 本插件在客户端模块表里注册的两份文案命名空间。
 *
 * `ctx.locale.register(ns, dict)` 与槽位的 `locale:` 选项都按这个键查表；把它声明进
 * `LocaleNamespaceMap` 后，注册调用和槽位注册都会被宿主类型系统校验，写错键名会在编译期报错。
 */
declare module '@deepseek-ai/dsh-client-locale/client' {
  interface LocaleNamespaceMap {
    /** 输入框魔法棒按钮的提示与状态文案。 */
    'dsh-best-workspace.prompt-enhance': string
    /** 设置页「提示词优化」的文案。 */
    'dsh-best-workspace.prompt-enhance.settings': string
  }
}

import type { LocaleNamespaceMap as Map } from '@deepseek-ai/dsh-client-locale/client'

export type { Map as LocaleNamespaceMap }
