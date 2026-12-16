import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Button,
  IconCheckOutlineRegular,
  IconChevronRightOutlineRegular,
  IconEditOutlineRegular,
  IconFolderCloseRegular,
  IconFolderOpenRegular,
  IconLoadingOutlineRegular,
  IconPlusOutlineRegular,
  Modal,
} from '@deepseek-ai/dsh-client-ui-primitives'
import type { DirectoryEntry, DirectoryListing } from './types.ts'
import { PICKER_CSS, pickerClass as c } from './styles.ts'

/**
 * 进程内目录浏览器（browse 交互面）。
 *
 * 等价于官方 @deepseek-ai/dsh-client-ui-directory-picker-browse 的对话内容，但
 * 控件改用宿主 primitives 拼装，保证和我们自己的侧栏同字体、同密度、同主题令牌。
 *
 * 交互模型（Miller 两列）：
 *   - 左列列出「父级目录」，右键列列出「当前选中目录的子级」；
 *   - 点父级某一项 = 选中它，加载它的子级；点子级某一项 = 下沉一级；
 *   - 面包屑可点跳转；面包屑右端的铅笔图标把整条路径变成可编辑输入框，
 *     Enter 跳转、Esc 取消，输入时按前缀在一个级别内实时过滤；
 *   - 「打开」提交当前选中目录（没有子目录时提交当前级别）。
 */

const SLOW_SCAN_DELAY_MS = 300
const PARENT_LEG_WAIT_MS = 200
const DRAFT_PREVIEW_DEBOUNCE_MS = 250

/** 对话框文案：由桥接层从 locale 命名空间绑定后传入，组件本身不读全局 locale。 */
export interface PickerLabels {
  title: string
  home: string
  loading: string
  truncated: string
  showHidden: string
  editPath: string
  newFolder: string
  folderName: string
  untitledFolder: string
  createIn: (name: string) => string
  create: string
  cancel: string
  open: string
}

/** 目录操作：由桥接层从 ctx.uiWorkspace 转发，组件不直接依赖宿主服务。 */
export interface PickerDirectory {
  listDirectory: (path?: string, signal?: AbortSignal) => Promise<DirectoryListing>
}

/** 新建文件夹：不可用时整块入口隐藏（例如宿主没有 createDirectory 端点）。 */
export interface PickerCreate {
  directory: (path: string, name: string) => Promise<string>
  labels: {
    newFolder: string
    folderName: string
    untitledFolder: string
    createIn: (name: string) => string
    create: string
  }
}

export interface DirectoryBrowserProps {
  open: boolean
  busy?: boolean
  directory: PickerDirectory
  create?: PickerCreate
  labels: PickerLabels
  onOpen: (path: string) => void
  onClose: () => void
}

function failureText(reason: unknown): string {
  if (reason !== null && typeof reason === 'object' && 'rpcError' in reason) {
    const rpc: any = (reason as any).rpcError
    if (rpc !== null && typeof rpc === 'object' && typeof rpc.message === 'string') return rpc.message
  }
  return reason instanceof Error ? reason.message : String(reason)
}

function displayCrumbs(listing: DirectoryListing, homeLabel: string): DirectoryEntry[] {
  const home = listing.home
  const index = home === undefined ? -1 : listing.crumbs.findIndex((crumb) => crumb.path === home)
  if (home === undefined || index === -1) return listing.crumbs as DirectoryEntry[]
  return [{ name: homeLabel, path: home, hidden: false }, ...(listing.crumbs.slice(index + 1) as DirectoryEntry[])]
}

function separatorOf(listing: DirectoryListing): string {
  return (listing.home ?? listing.crumbs[0]?.path ?? listing.path).includes('\\') ? '\\' : '/'
}

function levelDirectory(listing: DirectoryListing): string {
  const sep = separatorOf(listing)
  return listing.path.endsWith(sep) ? listing.path : listing.path + sep
}

function draftDirectory(listing: DirectoryListing, draft: string): string | null {
  const cut = separatorOf(listing) === '\\'
    ? Math.max(draft.lastIndexOf('\\'), draft.lastIndexOf('/'))
    : draft.lastIndexOf('/')
  return cut === -1 ? null : draft.slice(0, cut + 1)
}

function readDraft(listing: DirectoryListing, draft: string, scanned: { directory: string; landed: string } | null): { directory: string | null; tail: string | null } {
  const directory = draftDirectory(listing, draft)
  if (directory === null) return { directory: null, tail: null }
  const landed = directory === levelDirectory(listing)
    || (scanned !== null && scanned.directory === directory && scanned.landed === listing.path)
  return { directory, tail: landed ? draft.slice(directory.length) : null }
}

function visibleEntries(entries: readonly DirectoryEntry[], selectedPath: string | null, showHidden: boolean, filterPrefix: string | null): readonly DirectoryEntry[] {
  const needle = filterPrefix === null ? '' : filterPrefix.toLowerCase()
  const displayable = (entry: DirectoryEntry) => showHidden || !entry.hidden || needle.startsWith('.')
  const matches = (entry: DirectoryEntry) => displayable(entry) && entry.name.toLowerCase().startsWith(needle)
  const narrowing = needle !== '' && entries.some(matches)
  return entries.filter((entry) => {
    if (entry.path === selectedPath) return true
    if (narrowing) return matches(entry)
    return showHidden || !entry.hidden
  })
}

interface LevelColumnProps {
  entries: readonly DirectoryEntry[]
  selectedPath: string | null
  busy: boolean
  onPick: (entry: DirectoryEntry) => void
  showHidden: boolean
  filterPrefix: string | null
  pathEditing: boolean
}

function LevelColumn({ entries, selectedPath, busy, onPick, showHidden, filterPrefix, pathEditing }: LevelColumnProps) {
  const visible = visibleEntries(entries, selectedPath, showHidden, filterPrefix)
  return (
    <div className={c.column} role="list">
      {visible.map((entry) => {
        const selected = entry.path === selectedPath
        return (
          <span key={entry.path} role="listitem" className={c.rowSeat}>
            <button
              type="button"
              aria-current={selected || undefined}
              className={selected ? c.row + ' ' + c.rowSelected : c.row}
              disabled={busy}
              // 路径框编辑期间点列表不抢焦点，否则 onBlur 会把编辑状态取消掉。
              onMouseDown={pathEditing ? (event) => { event.preventDefault() } : undefined}
              onClick={() => { onPick(entry) }}
            >
              {selected
                ? <IconFolderOpenRegular size={16} className={c.rowIconSelected} />
                : <IconFolderCloseRegular size={16} className={c.rowIcon} />}
              <span className={c.rowName}>{entry.name}</span>
              <IconChevronRightOutlineRegular size={12} className={c.rowChevron} />
            </button>
          </span>
        )
      })}
    </div>
  )
}

export function DirectoryBrowser({ open, busy, directory, create, labels, onOpen, onClose }: DirectoryBrowserProps) {
  const [parent, setParent] = useState<DirectoryListing | null>(null)
  const [selected, setSelected] = useState<DirectoryEntry | null>(null)
  const [child, setChild] = useState<DirectoryListing | null>(null)
  const [loading, setLoading] = useState(false)
  const [slowScan, setSlowScan] = useState(false)
  const [scanWindow, setScanWindow] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [pathDraft, setPathDraft] = useState<string | null>(null)
  const [showHidden, setShowHidden] = useState(false)
  const [folderDraft, setFolderDraft] = useState<string | null>(null)
  const [creatingFolder, setCreatingFolder] = useState(false)
  const [createError, setCreateError] = useState<string | null>(null)

  const requestSeq = useRef(0)
  const scanController = useRef<AbortController | null>(null)
  const openGeneration = useRef(0)
  const crumbTrailRef = useRef<HTMLSpanElement | null>(null)
  const millerRowRef = useRef<HTMLDivElement | null>(null)
  const pathInputRef = useRef<HTMLInputElement | null>(null)
  const editZoneRef = useRef<HTMLButtonElement | null>(null)
  const composingRef = useRef(false)
  const previewSuspended = useRef(false)
  const viewRef = useRef<{ parent: DirectoryListing | null; child: DirectoryListing | null }>({ parent: null, child: null })
  const scanned = useRef<{ directory: string; landed: string } | null>(null)
  const refocusPathInput = useRef(false)
  const refocusPick = useRef(false)
  const refocusEditZone = useRef(false)

  const listDirectory = directory.listDirectory

  const compositionGuard = {
    onCompositionStart: () => { composingRef.current = true },
    onCompositionEnd: () => { composingRef.current = false },
  }

  useEffect(() => () => {
    requestSeq.current += 1
    openGeneration.current += 1
    scanController.current?.abort()
  }, [])

  useEffect(() => { viewRef.current = { parent, child } }, [parent, child])

  const supersede = useCallback(() => {
    scanController.current?.abort()
    scanController.current = null
    requestSeq.current += 1
    return requestSeq.current
  }, [])

  const restartSlowScanWindow = useCallback(() => {
    setSlowScan(false)
    setScanWindow((value) => value + 1)
  }, [])

  const launchListing = useCallback((path?: string) => {
    const seq = supersede()
    const controller = new AbortController()
    scanController.current = controller
    restartSlowScanWindow()
    return { seq, scan: listDirectory(path, controller.signal) }
  }, [supersede, restartSlowScanWindow, listDirectory])

  const continueScan = useCallback((path: string) => {
    const controller = new AbortController()
    scanController.current = controller
    restartSlowScanWindow()
    return listDirectory(path, controller.signal)
  }, [restartSlowScanWindow, listDirectory])

  /**
   * 落到某个目录：先列它自己的子级，再补列「父级目录」并把自己放回父列里选中，
   * 这样两列视图在任意入口都能还原（与官方 browse 面的做法一致）。
   */
  const land = useCallback((path: string | undefined, options: { closeEditor: boolean, announce: boolean }) => {
    const { seq, scan } = launchListing(path)
    setLoading(true)
    if (options.announce) setError(null)
    const settle = () => {
      setLoading(false)
      if (options.closeEditor) { setPathDraft(null); return }
      setError(null)
      refocusPathInput.current = true
    }
    scan.then((target) => {
      if (seq !== requestSeq.current) return
      if (!options.closeEditor && path !== undefined) scanned.current = { directory: path, landed: target.path }
      let landed = false
      const landSingle = () => {
        if (landed || seq !== requestSeq.current) return
        landed = true
        setParent(target)
        setSelected(null)
        setChild(null)
        settle()
      }
      if (displayCrumbs(target, '').length < 2) { landSingle(); return }
      const parentCrumb = target.crumbs.at(-2)
      if (parentCrumb === undefined) { landSingle(); return }
      continueScan(parentCrumb.path).then((parentLevel) => {
        if (seq !== requestSeq.current) return
        const sep = separatorOf(parentLevel)
        const fold = (value: string) => (sep === '\\' ? value.toLowerCase() : value)
        const match = parentLevel.entries.find((entry) => fold(entry.path) === fold(target.path))
        if (match === undefined) { landSingle(); return }
        landed = true
        setParent(parentLevel)
        setSelected(match)
        setChild(target)
        settle()
      }, () => { landSingle() })
      if (options.closeEditor) window.setTimeout(landSingle, PARENT_LEG_WAIT_MS)
    }, (reason) => {
      if (seq !== requestSeq.current) return
      setLoading(false)
      if (options.announce) setError(failureText(reason))
    })
  }, [launchListing, continueScan])

  // 省略 path == 列宿主主目录；绝不传 ''，那不是合法路径（见 index.tsx 的 blankPath）。
  const navigate = useCallback((path?: string) => { land(path, { closeEditor: true, announce: true }) }, [land])
  const previewDraftLevel = useCallback((dir: string) => { land(dir, { closeEditor: false, announce: false }) }, [land])

  /** 选中父列中的一项，并把它的子级加载到右列。 */
  const select = useCallback((entry: DirectoryEntry) => {
    const { seq, scan } = launchListing(entry.path)
    if (pathDraft !== null) refocusPick.current = true
    setPathDraft(null)
    setSelected(entry)
    setChild(null)
    setLoading(true)
    setError(null)
    scan.then((next) => {
      if (seq !== requestSeq.current) return
      setChild(next)
      setLoading(false)
    }, (reason) => {
      if (seq !== requestSeq.current) return
      setLoading(false)
      setError(failureText(reason))
      setSelected(null)
      refocusEditZone.current = true
    })
  }, [launchListing, pathDraft])

  const cancelPathEdit = useCallback(() => {
    supersede()
    setLoading(false)
    setPathDraft(null)
    setError(null)
    if (child === null) setSelected(null)
    // 从没加载过才重来一次；已经有一个级别时就留在原地，别拿空路径去打宿主。
    if (parent === null) navigate(undefined)
  }, [supersede, child, parent, navigate])

  /** 点子级某一项：当前子级升为父级，选中项成为它自己的子级列表。 */
  const advance = useCallback((entry: DirectoryEntry) => {
    if (child === null) return
    setParent(child)
    select(entry)
  }, [child, select])

  // 每次打开都从宿主主目录重新开始，避免上一次的浏览位置残留。
  useEffect(() => {
    openGeneration.current += 1
    if (open) {
      setParent(null)
      setSelected(null)
      setChild(null)
      setCreatingFolder(false)
      setShowHidden(false)
      // 省略参数才是「列主目录」：显式传 '' 会被宿主当成相对路径，回
      // cannot list "": not a fully qualified path。
      navigate(undefined)
      return
    }
    supersede()
    setLoading(false)
    setError(null)
    setPathDraft(null)
    setFolderDraft(null)
    setCreateError(null)
    refocusPick.current = false
    refocusEditZone.current = false
  }, [open, navigate, supersede])

  useEffect(() => {
    if (!loading) { setSlowScan(false); return }
    const timer = window.setTimeout(() => { setSlowScan(true) }, SLOW_SCAN_DELAY_MS)
    return () => { window.clearTimeout(timer) }
  }, [loading, scanWindow])

  // 路径草稿的实时预览：输入到某个目录加分隔符时自动切到那一级，展示其子目录。
  useEffect(() => {
    if (pathDraft === null) return
    const timer = window.setTimeout(() => {
      if (previewSuspended.current) return
      const current = viewRef.current.child ?? viewRef.current.parent
      if (current === null) return
      const { directory, tail } = readDraft(current, pathDraft, scanned.current)
      if (directory === null || tail !== null) return
      previewDraftLevel(directory)
    }, DRAFT_PREVIEW_DEBOUNCE_MS)
    return () => { window.clearTimeout(timer) }
  }, [pathDraft, previewDraftLevel])

  const crumbSource = child ?? parent
  const typedPrefix = crumbSource === null || pathDraft === null
    ? null
    : readDraft(crumbSource, pathDraft, scanned.current).tail
  const crumbs = crumbSource === null ? [] : displayCrumbs(crumbSource, labels.home)
  const crumbTail = crumbs.at(-1)?.path
  /** 目录切换期间标记：列在加载时把正文变淡，而不是整块留白。 */
  const loadingBusy = loading && parent !== null

  useEffect(() => {
    const trail = crumbTrailRef.current
    if (trail !== null) trail.scrollLeft = trail.scrollWidth
  }, [crumbTail])

  const childPath = child?.path
  useEffect(() => {
    const row = millerRowRef.current
    if (row !== null && childPath !== undefined) row.scrollLeft = row.scrollWidth
  }, [childPath])

  useEffect(() => {
    if (refocusPathInput.current) {
      refocusPathInput.current = false
      if (document.activeElement === document.body) pathInputRef.current?.focus()
    }
    if (pathDraft !== null) return
    if (refocusPick.current) {
      refocusPick.current = false
      refocusEditZone.current = false
      const host = millerRowRef.current
      if (host === null) return
      const row = host.querySelector('button[aria-current="true"]')
      if (row === null) return
      ;(row as HTMLElement).focus()
      return
    }
    if (refocusEditZone.current) {
      refocusEditZone.current = false
      if (document.activeElement !== document.body) return
      editZoneRef.current?.focus()
    }
  })

  const targetPath = selected?.path ?? parent?.path ?? null
  const openTarget = useCallback(() => {
    if (targetPath === null) return
    onOpen(targetPath)
  }, [onOpen, targetPath])

  const targetName = selected?.name
    ?? (parent === null ? '' : displayCrumbs(parent, labels.home).at(-1)?.name ?? parent.path)

  const confirmCreate = useCallback(() => {
    if (targetPath === null || folderDraft === null || creatingFolder || create === undefined) return
    const name = folderDraft
    if (name.trim() === '') return
    setCreatingFolder(true)
    setCreateError(null)
    const generation = openGeneration.current
    create.directory(targetPath, name).then((createdPath) => {
      if (generation !== openGeneration.current) return
      setCreatingFolder(false)
      setFolderDraft(null)
      const { seq, scan } = launchListing(targetPath)
      setLoading(true)
      setError(null)
      scan.then((level) => {
        if (seq !== requestSeq.current) return
        setParent(level)
        setLoading(false)
        select({ name, path: createdPath, hidden: false })
      }, (reason) => {
        if (seq !== requestSeq.current) return
        setLoading(false)
        setError(failureText(reason))
      })
    }, (reason) => {
      if (generation !== openGeneration.current) return
      setCreatingFolder(false)
      setCreateError(failureText(reason))
    })
  }, [create, creatingFolder, folderDraft, launchListing, select, targetPath])

  const dismissFlow = useCallback(() => {
    if (folderDraft === null && !busy) onClose()
  }, [busy, folderDraft, onClose])

  const twoPane = selected !== null
  const parentInert = Boolean(busy) || folderDraft !== null
  const draftPending = pathDraft !== null

  return (
    <Modal
      open={open}
      onClose={dismissFlow}
      title={labels.title}
      className={c.dialog}
      headless
    >
      <style>{PICKER_CSS}</style>
      <div
        className={c.editorScope}
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || pathDraft === null) return
          event.stopPropagation()
          refocusEditZone.current = document.activeElement === pathInputRef.current
          cancelPathEdit()
        }}
        onBlur={(event) => {
          if (pathDraft === null) return
          // 焦点移出窗口（切到别的应用）不算取消编辑。
          if (!document.hasFocus()) return
          const card = event.currentTarget.closest('[role="dialog"]')
          if (card === null) return
          if (card.contains(event.relatedTarget)) return
          refocusEditZone.current = false
          cancelPathEdit()
        }}
      >
        <div className={c.header}>
          <h2 className={c.title}>{labels.title}</h2>
          <div className={c.crumbBar}>
            {pathDraft === null ? (
              <>
                <span className={c.crumbTrail} role="navigation" ref={crumbTrailRef}>
                  {crumbs.map((crumb, index) => (
                    <span key={crumb.path} className={c.crumbSeat}>
                      {index > 0 && <IconChevronRightOutlineRegular size={12} className={c.crumbChevron} />}
                      <button
                        type="button"
                        className={c.crumb}
                        disabled={parentInert}
                        onClick={() => { navigate(crumb.path) }}
                      >
                        {crumb.name}
                      </button>
                    </span>
                  ))}
                </span>
                <button
                  type="button"
                  className={c.crumbEditZone}
                  aria-label={labels.editPath}
                  title={labels.editPath}
                  disabled={parentInert}
                  ref={editZoneRef}
                  onClick={() => {
                    supersede()
                    setLoading(false)
                    previewSuspended.current = false
                    if (parent === null) { setPathDraft(''); return }
                    const base = selected?.path ?? parent.path
                    const sep = separatorOf(parent)
                    setPathDraft(base.endsWith(sep) ? base : base + sep)
                  }}
                >
                  <IconEditOutlineRegular size={14} className={c.crumbEditGlyph} />
                </button>
              </>
            ) : (
              <input
                className={c.pathInput}
                value={pathDraft}
                aria-label={labels.editPath}
                autoFocus
                ref={pathInputRef}
                disabled={parentInert}
                onChange={(event) => {
                  supersede()
                  setLoading(false)
                  previewSuspended.current = false
                  setPathDraft(event.target.value)
                }}
                {...compositionGuard}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !composingRef.current) {
                    event.preventDefault()
                    if (pathDraft.trim() !== '') {
                      refocusEditZone.current = true
                      previewSuspended.current = true
                      navigate(pathDraft)
                    }
                  }
                }}
              />
            )}
            {loading && <IconLoadingOutlineRegular size={14} className={c.spinner} aria-hidden />}
          </div>
        </div>
        <div className={c.content} data-busy={loadingBusy ? '' : undefined}>
          <div className={c.millerRow} ref={millerRowRef}>
            {parent !== null && (
              <LevelColumn
                entries={parent.entries}
                selectedPath={selected?.path ?? null}
                busy={parentInert}
                onPick={select}
                showHidden={showHidden}
                filterPrefix={child === null ? typedPrefix : null}
                pathEditing={draftPending}
              />
            )}
            {twoPane && <span className={c.divider} />}
            {twoPane && child !== null && (
              <LevelColumn
                entries={child.entries}
                selectedPath={null}
                busy={parentInert}
                onPick={advance}
                showHidden={showHidden}
                filterPrefix={typedPrefix}
                pathEditing={draftPending}
              />
            )}
          </div>
          {loading && slowScan && <div className={c.status + ' ' + c.loadingFloat} role="status">{labels.loading}</div>}
          {(parent?.truncated === true || child?.truncated === true) && (
            <div className={c.status} role="status">{labels.truncated}</div>
          )}
          {error !== null && <div className={c.error} role="alert">{error}</div>}
        </div>
        <div className={c.footerBar}>
          {create === undefined ? null : (
            <Button
              variant="outline"
              size="sm"
              icon={<IconPlusOutlineRegular size={14} />}
              disabled={parent === null || loading || parentInert || draftPending}
              onClick={() => { setFolderDraft(''); setCreateError(null) }}
            >
              {create.labels.newFolder}
            </Button>
          )}
          <button
            type="button"
            className={showHidden ? c.toggle + ' ' + c.toggleActive : c.toggle}
            aria-pressed={showHidden}
            disabled={parentInert}
            onMouseDown={draftPending ? (event) => { event.preventDefault() } : undefined}
            onClick={() => { setShowHidden((previous) => !previous) }}
          >
            {labels.showHidden}
            {showHidden && <IconCheckOutlineRegular size={14} />}
          </button>
          <span className={c.footerGap} />
          <Button variant="outline" className={c.footerAction} disabled={parentInert} onClick={onClose}>
            {labels.cancel}
          </Button>
          <Button
            variant="primary"
            className={c.footerAction}
            disabled={targetPath === null || loading || parentInert || draftPending}
            onClick={openTarget}
          >
            {labels.open}
          </Button>
        </div>
      </div>
      {create === undefined ? null : (
        <Modal
          open={folderDraft !== null}
          onClose={() => { if (!creatingFolder) setFolderDraft(null) }}
          title={create.labels.newFolder}
          className={c.createDialog}
          headless
        >
          <div className={c.createBody}>
            <h3 className={c.createTitle}>{create.labels.newFolder}</h3>
            <p className={c.createIn}>{create.labels.createIn(targetName)}</p>
            <input
              className={c.createInput}
              value={folderDraft ?? ''}
              aria-label={create.labels.folderName}
              placeholder={create.labels.untitledFolder}
              data-modal-autofocus
              disabled={creatingFolder}
              onChange={(event) => { setFolderDraft(event.target.value) }}
              {...compositionGuard}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !composingRef.current) {
                  event.preventDefault()
                  confirmCreate()
                }
                if (event.key === 'Escape') {
                  event.stopPropagation()
                  if (!creatingFolder) setFolderDraft(null)
                }
              }}
            />
            {createError !== null && <div className={c.error} role="alert">{createError}</div>}
            <div className={c.createActions}>
              <Button variant="outline" disabled={creatingFolder} onClick={() => { setFolderDraft(null) }}>
                {labels.cancel}
              </Button>
              <Button
                variant="primary"
                disabled={creatingFolder || folderDraft === null || folderDraft.trim() === ''}
                onClick={confirmCreate}
              >
                {create.labels.create}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </Modal>
  )
}
