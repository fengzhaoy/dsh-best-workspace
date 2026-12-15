/**
 * 心法库弹窗：左侧场景标题、右侧心法内容，底部两个动作。
 *
 * 三个设计决定都来自实际约束：
 *   1. 用宿主的 `Modal`（body portal + 聚焦管理 + Esc 关闭），因为输入框停靠时会包含子元素，
 *      任何挂在输入框内部的浮层都会错位；宿主契约也明确要求浮层 portal 到 document.body。
 *   2. “附加到本次改写”只改 selection，不碰草稿；“填入输入框”只写条款摘要，并且走同一套撤销窗口。
 *   3. 心法内容来自 shared/heart-methods.ts，和宿主侧注入给改写模型的规则是同一份定义，
 *      所以弹窗里看到的就是实际会生效的条款，不会出现“展示的和执行的不是一回事”。
 */
import { useMemo, useState } from 'react'
import { Button, Modal } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { DEFAULT_HEART_METHOD_ID, HEART_METHODS, heartMethodById } from '../../shared/heart-methods.ts'
import { HEART_METHOD_AUTO } from '../../shared/prompt-enhance-protocol.ts'
import { HEART_LIBRARY_CSS } from './styles.ts'

interface Props {
  open: boolean
  onClose: () => void
  /** 当前默认档位：'auto' 表示自动判定，其它值是固定场景。 */
  value: string
  /** 选中某个档位（'auto' 或稳定 id）。 */
  onSelect: (id: string) => void
  /** 把条款摘要写回输入框（只写摘要，不写全文）。 */
  onFill: (id: string) => void
  t: (key: string) => string
}

/** 把摘要拼成一段可直接发出去的文本：一行一条，空行分隔程度靠编号而不是空行。 */
export function snippetText(id: string): string {
  const method = heartMethodById(id)
  if (method === undefined) return ''
  return method.snippet.map((line, index) => `${index + 1}. ${line}`).join('\n')
}

export function HeartLibraryDialog({ open, onClose, value, onSelect, onFill, t }: Props) {
  const [activeId, setActiveId] = useState<string>(() => (heartMethodById(value) ?? HEART_METHODS[0]).id)
  // 每次重新打开都从“当前档位”开始：上次临时点开看过的那份不该成为下次的默认选中。
  const [openedWith, setOpenedWith] = useState<string | null>(null)
  if (open && openedWith !== value) {
    setOpenedWith(value)
    setActiveId((heartMethodById(value) ?? HEART_METHODS[0]).id)
  }
  if (!open && openedWith !== null) setOpenedWith(null)
  const active = useMemo(() => heartMethodById(activeId) ?? HEART_METHODS[0], [activeId])
  const isAuto = value === HEART_METHOD_AUTO
  const pinnedId = isAuto ? DEFAULT_HEART_METHOD_ID : value

  if (!open) return null

  const rows = [{ id: HEART_METHOD_AUTO, title: t('heart.auto.title'), summary: t('heart.auto.summary'), tags: ['自动判定'] }, ...HEART_METHODS]

  return (
    <Modal
      open
      onClose={onClose}
      title={t('heart.dialog.title')}
      description={t('heart.dialog.description')}
      closeLabel={t('heart.dialog.close')}
      className="dsh-bw-pe-heart-modal"
      // 卡片的尺寸收在弹窗层（见 HEART_LIBRARY_CSS）：宿主的 contentClassName 落在
      // header + description + body 这一层，而那层的子元素链上没有可收缩的滚动区，
      // 高度写在这里只会把两栏撑出卡片、被宿主的 overflow: hidden 裁掉且不可滚动。
      contentClassName="dsh-bw-pe-heart-body"
      footer={(
        <>
          <Button variant="outline" size="md" onClick={onClose}>{t('heart.dialog.done')}</Button>
          <Button
            variant="ghost"
            size="md"
            disabled={activeId === HEART_METHOD_AUTO}
            onClick={() => { onFill(activeId); onClose() }}
          >
            {t('heart.dialog.fill')}
          </Button>
          <Button
            variant="primary"
            size="md"
            disabled={activeId === HEART_METHOD_AUTO}
            onClick={() => { onSelect(activeId); onClose() }}
          >
            {t('heart.dialog.use')}
          </Button>
        </>
      )}
    >
      <style>{HEART_LIBRARY_CSS}</style>
      <div className="dsh-bw-pe-heart">
        <nav className="dsh-bw-pe-heart-list" aria-label={t('heart.dialog.title')}>
          {rows.map((row) => {
            const selected = row.id === activeId
            const current = row.id === HEART_METHOD_AUTO ? isAuto : row.id === pinnedId
            return (
              <button
                key={row.id}
                type="button"
                className="dsh-bw-pe-heart-row"
                data-active={selected ? '' : undefined}
                aria-current={selected ? 'true' : undefined}
                onClick={() => { setActiveId(row.id) }}
              >
                <span className="dsh-bw-pe-heart-rowTitle">
                  {row.title}
                  {current ? <span className="dsh-bw-pe-heart-badge">{t('heart.current')}</span> : null}
                </span>
                <span className="dsh-bw-pe-heart-rowSummary">{row.summary}</span>
              </button>
            )
          })}
        </nav>
        <section className="dsh-bw-pe-heart-detail" data-heart-id={active.id}>
          <header className="dsh-bw-pe-heart-head">
            <h4 className="dsh-bw-pe-heart-title">{active.title}</h4>
            <p className="dsh-bw-pe-heart-summary">{active.summary}</p>
            <ul className="dsh-bw-pe-heart-tags">
              {active.tags.map((tag) => (<li key={tag}>{tag}</li>))}
            </ul>
          </header>
          <h5 className="dsh-bw-pe-heart-section">{t('heart.section.snippet')}</h5>
          <ol className="dsh-bw-pe-heart-snippet">
            {active.snippet.map((line) => (<li key={line}>{line}</li>))}
          </ol>
          <h5 className="dsh-bw-pe-heart-section">{t('heart.section.rules')}</h5>
          <p className="dsh-bw-pe-heart-note">{t('heart.rules.note')}</p>
          <ul className="dsh-bw-pe-heart-rules">
            {active.rules.map((rule) => (<li key={rule}>{rule}</li>))}
          </ul>
        </section>
      </div>
    </Modal>
  )
}
