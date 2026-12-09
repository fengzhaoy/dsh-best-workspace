/**
 * `@deepseek-ai/dsh-client-ui-primitives/client` 子路径的类型入口：
 * 0.2.x 的包只发布了 `./`（等价于同一份 client 产物），运行期 require 到的就是这个文件，
 * 这里把它声明成同一个模块，组件代码就能按宿主的推荐写法引用。
 */
declare module '@deepseek-ai/dsh-client-ui-primitives/client' {
  export * from '@deepseek-ai/dsh-client-ui-primitives'
}
