/**
 * 侧栏客户端入口：左侧边栏（工作区/会话树）+ 目录选择器。
 * 侧栏实现移植自上游 codex-ui 1.1.49 的侧栏子系统，见 ./sidebar/legacy-app.ts；
 * 目录选择器补的是 browse 交互面的三个 directoryFlow 空洞，见 ./directory-picker。
 */
export { apply, inject } from './sidebar/legacy-app.ts'
