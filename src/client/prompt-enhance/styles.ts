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
  position: relative;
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

/* 心法库按钮上的角标：改写后显示本次套用的场景名，2 个字，压在图标右下角。 */
.dsh-bw-pe-chip-badge {
  position: absolute;
  right: -6px;
  bottom: -4px;
  padding: 0 3px;
  border-radius: 5px;
  background: var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
  color: var(--dsw-alias-label-inverse, #fff);
  font-size: 9px;
  line-height: 12px;
  font-weight: 500;
  white-space: nowrap;
  pointer-events: none;
}

/* 心法胶囊：一行小字，左侧是当前套用的心法，点开可换。刻意比按钮矮一档，不抢发送按钮的注意力。 */
.dsh-bw-pe-chip {
  display: inline-flex;
  align-items: center;
  flex: 0 1 auto;
  max-width: 220px;
  height: 22px;
  padding: 0 8px;
  border: none;
  border-radius: 11px;
  outline: none;
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11px;
  line-height: 22px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
}

@media (hover: hover) {
  .dsh-bw-pe-chip:hover { color: var(--dsw-alias-label-primary); }
}

.dsh-bw-pe-chip:focus-visible {
  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
}

.dsh-bw-pe-chip[data-heart-source='explicit'] {
  color: var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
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
  chip: 'dsh-bw-pe-chip',
  chipBadge: 'dsh-bw-pe-chip-badge',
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
/**
 * 心法库弹窗：左列表 + 右详情，两栏各自滚动。
 *
 * 尺寸收在卡片（.dsh-bw-pe-heart-modal）上，而不是宿主的 contentClassName 上：
 * contentClassName 落在宿主卡片里的 content 层（header + description + body），
 * 那层的子元素链上没有任何一个 min-height: 0 的滚动区，给 content 层写 height
 * 只会让两栏按内容撑高、再被卡片的 overflow: hidden 裁掉——表现就是
 * “内容显示不全且滑不动”。所以要先把卡片和中间两层都设成可收缩的 flex 链，
 * 最后才轮到网格层限制高度和解锁滚动。
 * 高度写死上限而不是 100%：宿主卡片是按内容定尺寸、用 margin: auto 居中，
 * 在这条链上写百分比高度会依赖自身内容尺寸，浏览器会直接退回内容高度。
 */
export const HEART_LIBRARY_CSS = `
/* 卡片封顶：header + description + 两栏 + footer 都在这一个高度内分配，
 * 所以两条栏之间无论多长，footer 都不会被顶出可视区。 */
.dsh-bw-pe-heart-modal {
  width: min(880px, calc(100vw - 64px));
  max-width: 880px;
  max-height: min(640px, calc(100dvh - 48px));
}

/* 中间两层只做一件事：允许被压缩（min-height: 0），否则 flex 子项的默认 min-height: auto
 * 会把它按内容撑开，卡片上的 max-height 就落不到两栏身上。 */
.dsh-bw-pe-heart-body {
  padding: 0;
  min-height: 0;
}

.dsh-bw-pe-heart {
  display: grid;
  grid-template-columns: 232px minmax(0, 1fr);
  flex: 1 1 auto;
  min-height: 0;
  /* 固定面板高度：内容短的场景不会留出半屏空白，内容长的场景在 520px 内滚动。 */
  height: 520px;
}

.dsh-bw-pe-heart-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px;
  overflow-y: auto;
  border-right: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.16));
}

.dsh-bw-pe-heart-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 10px;
  border: none;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  text-align: left;
  cursor: pointer;
  font: inherit;
}

@media (hover: hover) {
  .dsh-bw-pe-heart-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
}

.dsh-bw-pe-heart-row[data-active] { background: var(--dsw-alias-interactive-bg-active); }

.dsh-bw-pe-heart-row:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
}

.dsh-bw-pe-heart-rowTitle {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
}

.dsh-bw-pe-heart-badge {
  padding: 0 5px;
  border-radius: 4px;
  background: var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
  color: var(--dsw-alias-label-inverse, #fff);
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
}

.dsh-bw-pe-heart-rowSummary {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 17px;
}

.dsh-bw-pe-heart-detail {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 20px 20px;
  overflow-y: auto;
  color: var(--dsw-alias-label-primary);
}

.dsh-bw-pe-heart-head { display: flex; flex-direction: column; gap: 4px; }

.dsh-bw-pe-heart-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.dsh-bw-pe-heart-summary {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
}

.dsh-bw-pe-heart-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 2px 0 0;
  padding: 0;
  list-style: none;
}

.dsh-bw-pe-heart-tags li {
  padding: 1px 7px;
  border-radius: 10px;
  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-border-l3);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 18px;
}

.dsh-bw-pe-heart-section {
  margin: 8px 0 0;
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-bw-pe-heart-note {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-bw-pe-heart-snippet {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding-left: 20px;
  font-size: 13px;
  line-height: 21px;
}

.dsh-bw-pe-heart-rules {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding-left: 18px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 19px;
}

/* 窄屏：两栏叠成上下，列表横向滚动，避免把详情挤到不可读的宽度。
 * 叠层后网格从两列变成两行：列表必须 auto 高度（否则它会吃掉整块面板，把详情压到 0），
 * 详情才是 1fr 的剩余空间并自己滚动。 */
@media (max-width: 640px) {
  .dsh-bw-pe-heart {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }
  .dsh-bw-pe-heart-list {
    flex-direction: row;
    overflow-x: auto;
    overflow-y: hidden;
    border-right: none;
    border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.16));
  }
  .dsh-bw-pe-heart-row { min-width: 160px; }
}
`