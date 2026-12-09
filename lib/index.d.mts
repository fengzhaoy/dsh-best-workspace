import { Context } from "@deepseek-ai/cordis";
//#region src/prompt-enhance.d.ts
/**
 * 挂载提示词优化的宿主端点（改写 + 偏好）。
 *
 * 两条路由各自在自己的 `ctx.effect` 里注册；注册失败只打日志、不抛错——侧栏与输入历史
 * 不应当因为提示词优化注册失败而整块不加载。
 * @returns 每条路由是否注册成功，供应用层决定是否延后重试。
 */
declare function registerPromptEnhanceRoutes(ctx: Context): {
  enhance: boolean;
  settings: boolean;
};
//#endregion
//#region src/index.d.ts
/**
 * Host 侧只保留一个业务端点：工作区偏好（置顶 / 分组）的读写。
 * 侧栏其余能力全部走客户端 store 与宿主原生服务，不再需要 Host 路由。
 */
declare const inject: string[];
declare function apply(ctx: Context): void;
//#endregion
export { apply, inject, registerPromptEnhanceRoutes };