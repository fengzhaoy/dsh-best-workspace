/**
 * 提示词优化的样式（纯字符串常量的 CSS 文本）。
 *
 * 为什么不用 `*.module.css`：本插件走 tsdown/rolldown，CSS 产物会落到单独的 `lib/style.css`，
 * 而 DSH 的 `__ModuleLoader__` 只加载 JS 模块，不会去取那份 CSS，类名会全部变成 `undefined`。
 * 宿主自身的做法是把样式单据内联成 <style>，这里照做：类名用 `dsh-bw-pe-` 前缀全局定义，
 * 随组件挂载立刻生效。
 *
 * 颜色、圆角、字号全部取宿主主题令牌，浅色 / 深色自动跟随。
 *
 * 设置面板与按钮共用一个前缀，但类名不相交（按钮：trigger / spinner；设置：section / row / …）。
 */

/** 输入框魔法棒按钮的样式。 */
export const ENHANCE_BUTTON_CSS = `
/* 纯图标按钮：28×28 的方形命中区，和权限 / 计划两个芯片同一行高、同样的圆角与悬停色。 */
.dsh-bw-pe-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: var(--dsw-radius-sm);
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}

@media (hover: hover) {
  .dsh-bw-pe-trigger:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.dsh-bw-pe-trigger:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}

.dsh-bw-pe-trigger:focus-visible {
  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
}

.dsh-bw-pe-trigger[data-phase='running'] {
  color: var(--dsw-alias-label-primary);
}

.dsh-bw-pe-trigger[data-applied] {
  color: var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
}

.dsh-bw-pe-trigger svg {
  flex: 0 0 auto;
}

@keyframes dsh-bw-pe-spin {
  to {
    transform: rotate(360deg);
  }
}

.dsh-bw-pe-spinner {
  animation: dsh-bw-pe-spin 0.9s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-bw-pe-spinner {
    animation: none;
  }
}
`

/** 魔法棒 / 转圈 / 回退箭头共用的类名索引（避免组件里散落字符串）。 */
export const enhanceButtonClass = {
  trigger: 'dsh-bw-pe-trigger',
  spinner: 'dsh-bw-pe-spinner',
} as const

/** 设置页「提示词优化」的样式。 */
export const PROMPT_ENHANCE_SETTINGS_CSS = `
.dsh-bw-pe-section {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 4px 0 8px;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
}

/* 分组面板：一块圆角卡片，把同一功能的所有配置包在一起，与宿主设置页的分组观感一致。 */
.dsh-bw-pe-panel {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 16px 12px;
  margin: 12px 0 4px;
  border-radius: var(--dsw-radius-md, 8px);
  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.16));
}

.dsh-bw-pe-panelHead {
  padding: 12px 0 4px;
}

.dsh-bw-pe-panelTitle {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  font-weight: 600;
}

.dsh-bw-pe-panelDescription {
  margin: 4px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-bw-pe-header {
  padding: 12px 0 8px;
}

.dsh-bw-pe-title {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
}

.dsh-bw-pe-description,
.dsh-bw-pe-hint {
  margin: 4px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
}

.dsh-bw-pe-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.16));
}

.dsh-bw-pe-field {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dsh-bw-pe-fieldText {
  font-weight: 500;
}

.dsh-bw-pe-fieldHint {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-bw-pe-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  cursor: pointer;
}

.dsh-bw-pe-select {
  min-width: 200px;
  max-width: 320px;
  height: 28px;
  padding: 0 8px;
  border: none;
  border-radius: var(--dsw-radius-sm);
  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-border-l3);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
}

.dsh-bw-pe-status {
  margin: 8px 0 0;
  color: var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
  font-size: 12px;
}

.dsh-bw-pe-hint {
  padding-top: 8px;
}
`
