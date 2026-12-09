/**
 * 「排队顺序」面板的样式：与插件其余部分同一套做法（内联 <style>、`dsh-bw-` 前缀、
 * 颜色全部取宿主主题令牌），保证浅色 / 深色自动跟随，也不会和宿主的队列面板抢视觉。
 */
export const QUEUE_ORDER_CSS = `
/* 折叠条：比宿主队列面板更轻，读起来像它的附属工具条。 */
.dsh-bw-qo {
  display: flex;
  flex-direction: column;
  margin: 0 0 6px;
  border-radius: var(--dsw-radius-md, 8px);
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.06));
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-bw-qo-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  min-height: 28px;
  padding: 0 10px;
  border: none;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

@media (hover: hover) {
  .dsh-bw-qo-head:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-bw-qo-head:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
}

.dsh-bw-qo-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-bw-qo-chevron {
  display: inline-flex;
  flex: 0 0 auto;
  transition: transform 140ms ease;
}

.dsh-bw-qo-chevron.dsh-bw-qo-open {
  transform: rotate(180deg);
}

.dsh-bw-qo-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 2px 6px 6px;
  list-style: none;
}

.dsh-bw-qo-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 26px;
  padding: 0 4px;
  border-radius: var(--dsw-radius-sm);
}

@media (hover: hover) {
  .dsh-bw-qo-row:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.dsh-bw-qo-index {
  flex: 0 0 auto;
  width: 16px;
  color: var(--dsw-alias-label-dimmed, var(--dsw-alias-label-secondary));
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.dsh-bw-qo-preview {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-primary);
}

.dsh-bw-qo-actions {
  display: inline-flex;
  flex: 0 0 auto;
  gap: 2px;
}

.dsh-bw-qo-btn {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}

@media (hover: hover) {
  .dsh-bw-qo-btn:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-bw-qo-btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
}

.dsh-bw-qo-btn:disabled {
  color: var(--dsw-alias-label-dimmed);
  cursor: default;
  opacity: 0.45;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-bw-qo-chevron {
    transition: none;
  }
}
`
