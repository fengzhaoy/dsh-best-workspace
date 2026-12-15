/**
 * 目录选择器用到的宿主类型（仅类型，无运行时代码）。
 *
 * 形状与 @deepseek-ai/dsh-host-directory-picker/types 里的 DirectoryEntry /
 * DirectoryListing 完全一致（宿主通过 dsh-api-remotes 把它们原样交给客户端），
 * 但这里自己声明一份：那个包是宿主内部实现，不保证在客户端依赖图里可见，
 * 依赖它做类型会让打包 / 类型检查在别的 DSH 版本上断掉。
 */

/** 一行目录：某个级别的子目录，或面包屑上的祖先节点。 */
export interface DirectoryEntry {
  /** 列表里显示的名字（根节点面包屑放整条路径）。 */
  name: string
  /** 宿主绝对路径 —— 客户端从不自己拼路径。 */
  path: string
  /** 按宿主平台约定是否为隐藏项（POSIX 下是点开头）。 */
  hidden: boolean
}

/** 一个目录级别连同它的祖先链。 */
export interface DirectoryListing {
  /** 被列出的目录的绝对路径。 */
  path: string
  /** 宿主账户的主目录，面包屑的「主目录」从这里起算。 */
  home: string
  /** 从文件系统根到当前目录的祖先链（含当前目录）。 */
  crumbs: DirectoryEntry[]
  /** 直属子目录，按名字排序；指向目录的符号链接也算。 */
  entries: DirectoryEntry[]
  /** 条目被截断（超过后端上限）时为 true。 */
  truncated: boolean
}
