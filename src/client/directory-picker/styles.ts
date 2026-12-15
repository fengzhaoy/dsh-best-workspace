
/**
 * 目录选择器的样式（纯字符串常量的 CSS 文本），类名前缀 dsh-bw-dp-。
 *
 * 为什么不写 module.css：本插件产物是单文件 client.js，DSH 的 __ModuleLoader__
 * 只加载 JS，不会去取单独的 CSS 文件，类名会全部失效。宿主自己的 browse 面也是把
 * 样式内联成 <style>，这里照做（见 PointerDialog 里的 <style>）。
 *
 * 颜色 / 圆角 / 字号全部取宿主主题令牌，浅色深色自动跟随。
 */

export const PICKER_CSS = `
/* 对话框：固定宽高、无外层间距，标题与面包屑都在自绘头部里。 */
.dsh-bw-dp-dialog.dsh-bw-dp-dialog {
  gap: 0;
  width: min(680px, 100%);
  height: min(500px, 100dvh - 32px);
  padding: 0;
}

.dsh-bw-dp-editorScope {
  display: contents;
}

.dsh-bw-dp-header {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 8px;
  padding: 16px 14px 8px 24px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-bw-dp-title {
  display: flex;
  align-items: flex-end;
  min-height: 28px;
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 16px;
  font-weight: 510;
  line-height: 24px;
}

.dsh-bw-dp-crumbBar {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 4px;
  min-height: 24px;
  margin-left: -9px;
  padding: 0 8px;
  border: 1px solid transparent;
  border-radius: var(--dsw-radius-sm);
}

.dsh-bw-dp-crumbBar:has(.dsh-bw-dp-pathInput),
.dsh-bw-dp-crumbBar:has(.dsh-bw-dp-crumbEditZone:focus-visible) {
  border-color: var(--dsw-alias-border-l2);
}

@media (hover: hover) {
  .dsh-bw-dp-crumbBar:has(.dsh-bw-dp-crumbEditZone:enabled:hover) {
    border-color: var(--dsw-alias-border-l2);
  }
}

.dsh-bw-dp-crumbTrail {
  display: flex;
  flex: 0 auto;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.dsh-bw-dp-crumbSeat {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  min-width: 0;
}

.dsh-bw-dp-crumb {
  max-width: 160px;
  padding: 0;
  overflow: hidden;
  border: none;
  background: none;
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.dsh-bw-dp-crumb:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

@media (hover: hover) {
  .dsh-bw-dp-crumb:hover {
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-bw-dp-crumbChevron {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-bw-dp-crumbEditZone {
  display: flex;
  flex: 1 0 34px;
  align-items: center;
  justify-content: flex-end;
  min-width: 34px;
  height: 22px;
  padding: 0;
  border: none;
  outline: none;
  background: none;
  cursor: text;
}

.dsh-bw-dp-crumbEditGlyph {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-bw-dp-crumbEditZone:focus-visible .dsh-bw-dp-crumbEditGlyph {
  color: var(--dsw-alias-label-primary);
}

@media (hover: hover) {
  .dsh-bw-dp-crumbEditZone:enabled:hover .dsh-bw-dp-crumbEditGlyph {
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-bw-dp-crumbEditZone:disabled {
  cursor: default;
}

.dsh-bw-dp-crumbEditZone:disabled .dsh-bw-dp-crumbEditGlyph {
  color: var(--dsw-alias-label-caption);
}

.dsh-bw-dp-pathInput {
  box-sizing: border-box;
  flex: 1 1 0;
  min-width: 0;
  height: 22px;
  padding: 0;
  border: none;
  outline: none;
  background: none;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 20px;
}

.dsh-bw-dp-content {
  position: relative;
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  min-height: 0;
  padding: 16px 16px 16px 24px;
}

/* Miller 列：左右两列列出父级 / 子级目录，整体可横向滚动。 */
.dsh-bw-dp-millerRow {
  transition: opacity 120ms ease;
}

/* 换目录时旧内容先变淡，避免一列空白闪动。 */
.dsh-bw-dp-content[data-busy] .dsh-bw-dp-millerRow {
  opacity: 0.55;
}

.dsh-bw-dp-millerRow {
  display: flex;
  flex: 1 1 0;
  align-items: stretch;
  gap: 12px;
  min-height: 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.dsh-bw-dp-column {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 256px;
  padding-right: 8px;
  overflow-y: auto;
}

.dsh-bw-dp-divider {
  flex: none;
  width: 0.5px;
  background: var(--dsw-alias-border-l3);
}

.dsh-bw-dp-rowSeat {
  display: flex;
  flex: none;
}

.dsh-bw-dp-row {
  display: flex;
  flex: none;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 28px;
  padding: 4px;
  border: none;
  border-radius: var(--dsw-radius-sm);
  background: none;
  text-align: left;
  cursor: pointer;
}

.dsh-bw-dp-row:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

@media (hover: hover) {
  .dsh-bw-dp-row:not(:disabled):hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.dsh-bw-dp-row:disabled {
  cursor: default;
}

.dsh-bw-dp-rowSelected,
.dsh-bw-dp-rowSelected:not(:disabled):hover {
  background: var(--dsw-alias-interactive-bg-active, var(--dsw-alias-interactive-bg-hover));
}

.dsh-bw-dp-rowIcon {
  flex: none;
  color: var(--dsw-alias-label-secondary);
}

.dsh-bw-dp-rowIconSelected {
  flex: none;
  color: var(--dsw-alias-button-info-fill, var(--dsw-alias-label-primary));
}

.dsh-bw-dp-rowName {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-bw-dp-rowChevron {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-bw-dp-status,
.dsh-bw-dp-error {
  padding: 4px 120px 4px 4px;
  font-size: 12px;
  line-height: 18px;
}

.dsh-bw-dp-status {
  color: var(--dsw-alias-label-secondary);
}

.dsh-bw-dp-error {
  color: var(--dsw-alias-state-error-primary, var(--dsw-alias-label-primary));
}

.dsh-bw-dp-loadingFloat {
  position: absolute;
  right: 16px;
  bottom: 12px;
  padding: 1px 6px;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
}

/* 右上角的转圈：只要在加载就显示，慢扫描的「加载中…」另做文字提示。 */
.dsh-bw-dp-spinner {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
  animation: dsh-bw-dp-spin 0.9s linear infinite;
}

@keyframes dsh-bw-dp-spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-bw-dp-spinner { animation-duration: 2.4s; }
}

.dsh-bw-dp-footerBar {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 16px 24px;
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-bw-dp-toggle {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0;
  border: none;
  background: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
}

@media (hover: hover) {
  .dsh-bw-dp-toggle:hover:not(:disabled) {
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-bw-dp-toggle:disabled {
  color: var(--dsw-alias-label-caption);
  cursor: default;
}

.dsh-bw-dp-toggleActive {
  color: var(--dsw-alias-label-primary);
}

.dsh-bw-dp-footerGap {
  flex: 1 1 0;
}

.dsh-bw-dp-footerAction {
  min-width: 72px;
}

.dsh-bw-dp-createDialog.dsh-bw-dp-createDialog {
  gap: 0;
  width: min(380px, 100%);
  padding: 0;
}

.dsh-bw-dp-createBody {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 22px 24px 20px;
}

.dsh-bw-dp-createTitle {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 16px;
  font-weight: 510;
  line-height: 24px;
}

.dsh-bw-dp-createIn {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
}

.dsh-bw-dp-createInput {
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  padding: 7px 14px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-lg);
  outline: none;
  background: none;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
}

.dsh-bw-dp-createInput::placeholder {
  color: var(--dsw-alias-label-caption);
}

.dsh-bw-dp-createActions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}
`

/** 样式表对应的类名表，组件里按名取用。 */
export const pickerClass = {
  dialog: 'dsh-bw-dp-dialog',
  editorScope: 'dsh-bw-dp-editorScope',
  header: 'dsh-bw-dp-header',
  title: 'dsh-bw-dp-title',
  crumbBar: 'dsh-bw-dp-crumbBar',
  crumbTrail: 'dsh-bw-dp-crumbTrail',
  crumbSeat: 'dsh-bw-dp-crumbSeat',
  crumb: 'dsh-bw-dp-crumb',
  crumbChevron: 'dsh-bw-dp-crumbChevron',
  crumbEditZone: 'dsh-bw-dp-crumbEditZone',
  crumbEditGlyph: 'dsh-bw-dp-crumbEditGlyph',
  pathInput: 'dsh-bw-dp-pathInput',
  content: 'dsh-bw-dp-content',
  millerRow: 'dsh-bw-dp-millerRow',
  column: 'dsh-bw-dp-column',
  divider: 'dsh-bw-dp-divider',
  rowSeat: 'dsh-bw-dp-rowSeat',
  row: 'dsh-bw-dp-row',
  rowSelected: 'dsh-bw-dp-rowSelected',
  rowIcon: 'dsh-bw-dp-rowIcon',
  rowIconSelected: 'dsh-bw-dp-rowIconSelected',
  rowName: 'dsh-bw-dp-rowName',
  rowChevron: 'dsh-bw-dp-rowChevron',
  status: 'dsh-bw-dp-status',
  error: 'dsh-bw-dp-error',
  loadingFloat: 'dsh-bw-dp-loadingFloat',
  spinner: 'dsh-bw-dp-spinner',
  footerBar: 'dsh-bw-dp-footerBar',
  toggle: 'dsh-bw-dp-toggle',
  toggleActive: 'dsh-bw-dp-toggleActive',
  footerGap: 'dsh-bw-dp-footerGap',
  footerAction: 'dsh-bw-dp-footerAction',
  createDialog: 'dsh-bw-dp-createDialog',
  createBody: 'dsh-bw-dp-createBody',
  createTitle: 'dsh-bw-dp-createTitle',
  createIn: 'dsh-bw-dp-createIn',
  createInput: 'dsh-bw-dp-createInput',
  createActions: 'dsh-bw-dp-createActions',
} as const
