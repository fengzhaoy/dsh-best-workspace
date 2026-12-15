/**
 * 设置 →「提示词优化」面板：魔法棒用哪个模型改写、是否参考会话上下文。
 *
 * 默认「跟随会话模型」——和宿主自身的其他辅助调用一致，用户不需要理解 provider 目录；
 * 想固定一个又快又便宜的模型专门做改写时，才填下面两栏。
 */
import { useEffect, useState, useSyncExternalStore } from 'react'
import type { ClientContext } from './context.ts'
import { enhanceStore, getEnhanceSnapshot, subscribeEnhance } from './store.ts'
import { PROMPT_ENHANCE_SETTINGS_CSS } from './styles.ts'
import { HEART_METHODS } from '../../shared/heart-methods.ts'
import { HEART_METHOD_AUTO } from '../../shared/prompt-enhance-protocol.ts'

/** 宿主注入给设置面板的业务面。 */
export interface PromptEnhanceSettingsInjected {
  /** 读 provider / model 目录，给出可选的固定路由。 */
  listProviders: () => readonly { id: string; name?: string }[]
  listModels: (provider: string) => readonly { id: string; name?: string }[]
}

interface Props extends PromptEnhanceSettingsInjected {
  t: (key: string) => string
}

export function PromptEnhanceSettings({ t, listProviders, listModels }: Props) {
  const preferences = useSyncExternalStore(subscribeEnhance, getEnhanceSnapshot, getEnhanceSnapshot)
  const [providers, setProviders] = useState<readonly { id: string; name?: string }[]>([])
  const [models, setModels] = useState<readonly { id: string; name?: string }[]>([])
  const [status, setStatus] = useState<string | null>(null)

  useEffect(() => {
    void enhanceStore.load()
    try {
      setProviders(listProviders())
    } catch {
      setProviders([])
    }
  }, [listProviders])

  useEffect(() => {
    if (preferences.provider === '') {
      setModels([])
      return
    }
    try {
      setModels(listModels(preferences.provider))
    } catch {
      setModels([])
    }
  }, [listModels, preferences.provider])

  const save = (patch: Parameters<typeof enhanceStore.save>[0], okText: string) => {
    void enhanceStore.save(patch).then((ok) => {
      setStatus(ok ? okText : t('settings.promptEnhance.saveFailed'))
      window.setTimeout(() => { setStatus(null) }, 2400)
    })
  }

  const followSession = preferences.provider === '' || preferences.model === ''

  return (
    <section className="dsh-bw-pe-section" data-prompt-enhance-settings>
      <style>{PROMPT_ENHANCE_SETTINGS_CSS}</style>
      {/* 页面级标题由设置外壳渲染；这里只放这一页的说明与各功能分组。 */}
      <p className="dsh-bw-pe-description">{t('settings.workspace.description')}</p>

      {/* 分组：提示词优化。开关关掉时，它自己的配置项一并收起。 */}
      <section className="dsh-bw-pe-panel" data-prompt-enhance-panel>
        <header className="dsh-bw-pe-panelHead">
          <h3 className="dsh-bw-pe-panelTitle">{t('settings.promptEnhance.title')}</h3>
          <p className="dsh-bw-pe-panelDescription">{t('settings.promptEnhance.description')}</p>
        </header>

        <div className="dsh-bw-pe-row">
          <label className="dsh-bw-pe-field" htmlFor="dsh-prompt-enhance-enabled">
            <span className="dsh-bw-pe-fieldText">{t('settings.promptEnhance.enabled')}</span>
            <span className="dsh-bw-pe-fieldHint">{t('settings.promptEnhance.enabledHint')}</span>
          </label>
          <label className="dsh-bw-pe-switch">
            <input
              id="dsh-prompt-enhance-enabled"
              type="checkbox"
              checked={preferences.enabled}
              onChange={(event) => { save({ enabled: event.target.checked }, t('settings.promptEnhance.saved')) }}
            />
            <span>{preferences.enabled ? t('settings.promptEnhance.on') : t('settings.promptEnhance.off')}</span>
          </label>
        </div>

        {preferences.enabled ? (
          <div data-prompt-enhance-options>
            <div className="dsh-bw-pe-row">
              <label className="dsh-bw-pe-field" htmlFor="dsh-prompt-enhance-heart">
                <span className="dsh-bw-pe-fieldText">{t('settings.promptEnhance.heart')}</span>
                <span className="dsh-bw-pe-fieldHint">{t('settings.promptEnhance.heartHint')}</span>
              </label>
              <select
                id="dsh-prompt-enhance-heart"
                className="dsh-bw-pe-select"
                value={preferences.heartMethod === HEART_METHOD_AUTO ? HEART_METHOD_AUTO : preferences.heartMethod}
                onChange={(event) => { save({ heartMethod: event.target.value }, t('settings.promptEnhance.saved')) }}
              >
                <option value={HEART_METHOD_AUTO}>{t('settings.promptEnhance.heartAuto')}</option>
                {HEART_METHODS.map((method) => (
                  <option key={method.id} value={method.id}>{method.title}</option>
                ))}
              </select>
            </div>

            <div className="dsh-bw-pe-row">
              <label className="dsh-bw-pe-field" htmlFor="dsh-prompt-enhance-follow">
                <span className="dsh-bw-pe-fieldText">{t('settings.promptEnhance.route')}</span>
                <span className="dsh-bw-pe-fieldHint">{t('settings.promptEnhance.routeHint')}</span>
              </label>
              <label className="dsh-bw-pe-switch">
                <input
                  id="dsh-prompt-enhance-follow"
                  type="checkbox"
                  checked={followSession}
                  onChange={(event) => {
                    if (event.target.checked) {
                      save({ provider: '', model: '' }, t('settings.promptEnhance.saved'))
                    } else {
                      const provider = providers[0]?.id ?? ''
                      const model = provider === '' ? '' : (listModels(provider)[0]?.id ?? '')
                      save({ provider, model }, t('settings.promptEnhance.saved'))
                    }
                  }}
                />
                <span>{t('settings.promptEnhance.followSession')}</span>
              </label>
            </div>

            {followSession ? null : (
              <>
                <div className="dsh-bw-pe-row">
                  <label className="dsh-bw-pe-field" htmlFor="dsh-prompt-enhance-provider">
                    <span className="dsh-bw-pe-fieldText">{t('settings.promptEnhance.provider')}</span>
                  </label>
                  <select
                    id="dsh-prompt-enhance-provider"
                    className="dsh-bw-pe-select"
                    value={preferences.provider}
                    onChange={(event) => {
                      const provider = event.target.value
                      const model = listModels(provider)[0]?.id ?? ''
                      save({ provider, model }, t('settings.promptEnhance.saved'))
                    }}
                  >
                    {providers.map((entry) => (
                      <option key={entry.id} value={entry.id}>{entry.name ?? entry.id}</option>
                    ))}
                  </select>
                </div>
                <div className="dsh-bw-pe-row">
                  <label className="dsh-bw-pe-field" htmlFor="dsh-prompt-enhance-model">
                    <span className="dsh-bw-pe-fieldText">{t('settings.promptEnhance.model')}</span>
                  </label>
                  <select
                    id="dsh-prompt-enhance-model"
                    className="dsh-bw-pe-select"
                    value={preferences.model}
                    onChange={(event) => { save({ model: event.target.value }, t('settings.promptEnhance.saved')) }}
                  >
                    {models.map((entry) => (
                      <option key={entry.id} value={entry.id}>{entry.name ?? entry.id}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div className="dsh-bw-pe-row">
              <label className="dsh-bw-pe-field" htmlFor="dsh-prompt-enhance-context">
                <span className="dsh-bw-pe-fieldText">{t('settings.promptEnhance.context')}</span>
                <span className="dsh-bw-pe-fieldHint">{t('settings.promptEnhance.contextHint')}</span>
              </label>
              <label className="dsh-bw-pe-switch">
                <input
                  id="dsh-prompt-enhance-context"
                  type="checkbox"
                  checked={preferences.useContext}
                  onChange={(event) => { save({ useContext: event.target.checked }, t('settings.promptEnhance.saved')) }}
                />
                <span>{preferences.useContext ? t('settings.promptEnhance.on') : t('settings.promptEnhance.off')}</span>
              </label>
            </div>

            <p className="dsh-bw-pe-hint">{t('settings.promptEnhance.footnote')}</p>
          </div>
        ) : null}
      </section>

      {status === null ? null : <p className="dsh-bw-pe-status" role="status">{status}</p>}
    </section>
  )
}