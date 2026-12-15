/**
 * 土豆姐（Lauren Tan）提示词心法的内置档位。
 *
 * 内容来自 prompt-pack 的 7 份场景文档（场景-日常办公 / 写代码与重构 / 查bug / 接手上下文 /
 * 重复错误自动化 / 审查与破坏性验证 / 写文档与复盘），按“能注入改写规则”的形式重写：
 *   - rules   ：给改写模型看的规则段，随 system prompt 一起下发给宿主；
 *   - snippet ：给用户看的条款摘要，也是“填入输入框”时写回草稿的唯一内容（不填全文）；
 *   - keywords：自动判定场景用的关键词，命中即默认选中，可被用户手动覆盖。
 *
 * 这里只放数据，不放逻辑；服务端与浏览器半都引用同一份定义。
 */

export interface HeartMethodDefinition {
  /** 稳定 id，会写进偏好文件，不要随意改名。 */
  readonly id: string
  /** 中文标题（弹窗左侧、胶囊、设置页共用）。 */
  readonly title: string
  /** 英文标题，与插件其余文案同一套命名。 */
  readonly enTitle: string
  /** 一句话适用场景。 */
  readonly summary: string
  /** 自动判定场景的关键词（小写匹配）。 */
  readonly keywords: readonly string[]
  /** 弹窗里展示的心法标签。 */
  readonly tags: readonly string[]
  /** 注入改写 system prompt 的规则段。 */
  readonly rules: readonly string[]
  /** 条款摘要：给用户看，也是“填入输入框”写回草稿的内容。 */
  readonly snippet: readonly string[]
}

export const HEART_METHODS: readonly HeartMethodDefinition[] = [
  {
    id: 'bug',
    title: '查 bug',
    enTitle: 'Bug triage',
    summary: '一个 bug 修过两次还在反复，或想先拿到确诊再动手。',
    keywords: ['报错', '异常', '崩', '报错信息', '复现', '复现步骤', '栈', '堆栈', 'traceback', 'stack trace', '日志', '定位', '排查', '排查一下', 'bug', '修复', '修一下', '没生效', '不生效', '偶现', '报错日志', '线上问题', '500', '失败'],
    tags: ['狂想线', '只诊断不改', '复现优先', 'be empirical', '修完固化'],
    rules: [
      'This draft is a bug investigation. Before proposing any change, reproduce the failure with the smallest runnable command or script and show its real output. If you cannot reproduce it, say so and name the missing information; never claim a reproduction you did not run.',
      'Separate diagnosis from fix. First state the symptom, the expected behaviour, and the smallest repro, then trace back to the first place the system did something it should not do. Stop at that cause, not at where the symptom surfaced.',
      'Every conclusion must carry the command, its output, and a file:line. One that cannot is written as UNVERIFIED and kept, not deleted and not invented.',
      'After the fix: name why the previous attempt missed it, then turn this failure into the narrowest automatic check (test, lint, or type) that fails on the old behaviour and passes on the new one.',
      'For a bug that has been fixed twice already: do not patch again. Write down the premise every earlier fix assumed, design one observation that tests that premise, and run it.',
    ],
    snippet: [
      '先说清：这个 bug 的现象、预期行为、现在实际行为。',
      '先复现：给最小可复跑命令，贴真实输出；复现不出来就说复现不出来。',
      '只诊断不改代码：追到系统第一次做错事的地方，每个结论附命令、输出、文件:行；给不出的写“未证实”。',
      '修完回答：为什么之前那次没兜住；把这次失败固化成能抓到它的测试或 lint。',
    ],
  },
  {
    id: 'code',
    title: '写代码与重构',
    enTitle: 'Build and refactor',
    summary: '新增功能、重构、迁移大改，用一个狂想级目标推着走。',
    keywords: ['实现', '新增', '开发', '重构', '迁移', '改写', '重写', '性能', '优化性能', '快', '慢', '耗时', '接口', '函数', '模块', '组件', '页面', '代码', 'bug', 'feature', 'refactor'],
    tags: ['狂想线', '先定形状', '单元验证', 'be empirical', '不写第三次'],
    rules: [
      'Before writing code, state the data shape: the core types, who owns each piece of state, and the implicit invariants. If one invariant is maintained in three places, name them.',
      'Write the ambition line explicitly: what command goes from failing to passing. If the stated target is not reachable, say why and propose an equally ambitious but verifyable substitute. Never substitute the smallest possible change for the ambitious target.',
      'Advance in verifiable units. Each unit ends with a command and its real output pasted in. Self-report, \'should work\', or \'compiles\' is not evidence: be empirical.',
      'Any reported improvement must carry the before number, the after number, the run count, the spread, and what limits it. Without a named limiter, report INCONCLUSIVE.',
      'No symptom hiding: no swallowed errors, no retries, no clamping to make a check pass. Do not weaken the check itself.',
      'The same mistake is not to be corrected a third time. Corrections one and two may add a rule; on the third occurrence the rule becomes a test or lint. Do not keep adding prose to a rule document.',
    ],
    snippet: [
      '狂想线：如果按「[目标]」来做，哪条命令会从失败变成通过？够不着就说明理由并给可验证替代，不要退回最小改动。',
      '先定数据形状（类型、谁拥有哪份状态、隐式不变量）再写代码。',
      '每完成一个单元跑一次验证，贴真实输出；数字要给前值、后值、次数、波动范围、瓶颈在哪。',
      '不许改验收来通过验收，不许吞异常/加重试/夹值遮症状。',
      '同一个错别让我说第三次：第二次出现就升级成测试或 lint。',
    ],
  },
  {
    id: 'context',
    title: '接手上下文',
    enTitle: 'Resume context',
    summary: '任务在别的窗口跑过一段，或你自己忘了上次干到哪。',
    keywords: ['继续', '接着', '上次', '之前', '进度', '状态', '接手', '交接', '上下文', '我在哪里', '做到哪', '分支', '工作区', 'summary', '总结一下现在'],
    tags: ['状态标签', '证据溯源', '不信任摘要', '下一步唯一'],
    rules: [
      'Do not assume any prior summary is true. Treat it as a lead; verify against the original record (commits, diffs, logs, decision log).',
      'Each work thread gets exactly one status tag: merged, open PR, in flight, verified uncommitted, reverted, planned, or UNVERIFIED. A thread with no tag is not finished.',
      'State the scope you are searching before you search: which repository, which time window, which directories. Do not quietly turn \'all\' into \'recent N\'.',
      'End with exactly one next action, concrete enough to execute. Not a todo list.',
      'Anything you could not confirm goes in a gaps list. Never fill a gap with a plausible guess.',
    ],
    snippet: [
      '先别往下做。把现状复述一遍：做完了什么、卡在哪、下一步是什么，每条都给证据（提交号/PR/文件:行/命令输出）。',
      '不要相信任何摘要，摘要只当线索，事实回到原始记录核对。',
      '按线程分组，每条行首一个状态标签：已合并/开着PR/进行中/已验证未提交/已回滚/计划中/待核实。',
      '给我一个缺口清单（确认不了的列出来），最后只给一个下一步。',
    ],
  },
  {
    id: 'automate',
    title: '重复错误自动化',
    enTitle: 'Encode repeated mistakes',
    summary: '同一条纠正已说到第三遍，要让下一个 agent 做不出这个错。',
    keywords: ['又犯了', '总是', '每次', '反复', '重复', '老毛病', '又一次', '说了多少次', '纠正', '规则', 'lint', '测试', '规范', '固化', '训练', 'skill'],
    tags: ['两次才算一类', '架构>类型>测试>文档', '旧错误上先失败', '规则表'],
    rules: [
      'Do not fix this instance again. Change the repository so the next agent cannot make the mistake: assume every contributor sees only the files it opens and copies the nearest example.',
      'Classify first. Read recent commits, reverts, review comments, and workaround comments. A class counts only once it has happened twice. Present the classes and wait for confirmation before changing anything.',
      'Fix each class at the highest level that works, in this order: eliminate it with architecture; enforce it with types or a lint whose error names the replacement; catch it with a behaviour test; write it in docs last, only for judgment calls nothing can automate.',
      'Prove every new check on a real past mistake: run it against the old code, show it fail, run it against the current code, show it pass. A check that passes on the old code is useless: delete it and start over.',
      'Keep a table pairing each rule with what enforces it. A rule nothing enforces is a repeat waiting to happen. A rule whose mistake can no longer happen is deleted.',
      'If a rule already existed and the mistake still happened, do not rewrite the prose. That is a structural failure: escalate to a type, a lint, or architecture.',
    ],
    snippet: [
      '这次别再修这一处。把这个错误变成“不可能再发生”。',
      '先把纠正归类：一个类要出现两次才算（只出现一次的单独列出）。',
      '按层级修：架构消掉 > 类型/lint 挡住 > 测试抓 > 文档最后。',
      '每条新检查都要在旧代码上先失败一次、在新代码上通过一次，贴两次输出。</n>维护一张「规则 → 由什么保证」表。',
      '规则本来就有却照样犯：不要改文字，直接升级成类型或 lint。',
    ],
  },
  {
    id: 'review',
    title: '审查与破坏性验证',
    enTitle: 'Adversarial review',
    summary: '改动看起来对但心里没底，想让别人或别的模型来打一遍。',
    keywords: ['审查', 'review', 'review 一下', '看看有没有问题', '有没有漏洞', '风险', '评审', '挑刺', '打穿', '检查一下', '帮我看看'],
    tags: ['只保留跑出来的', '安全事实', 'be empirical', '已丢弃也要报'],
    rules: [
      'Your job is to break this change, not to fix it. Apply no edits. Report only.',
      'A finding survives only when a command reproduces it. For each: the exact command, its real output, and how that output violates the stated intent. Anything you did not run is dropped, including style, naming, structure, and hypothetical future risks.',
      '\'No verified findings\' is a valid result. Do not manufacture findings to look useful.',
      'Find the one fact the change is safe because of, and push it as far down the proof ladder as is cheap: assertion, file:line, step-by-step walk, a script that runs the real code, a reproduction in the running app. Say which rung you stopped at. Unproven is a valid verdict.',
      'List what you checked and cleared separately. A search that finds nothing is also an answer.',
      'Do not paginate the callers. Look where grep stops: the library source at its pinned version, execution timing, wire formats, feature flags.',
    ],
    snippet: [
      '你是对抗性审查者：目标是打穿，不是改代码。',
      '只有跑出来的结论算数：每条给命令、真实输出、它怎么违背意图。没跑过的（风格/命名/结构/假想风险）全部丢掉。',
      '没有发现也是合法结果，别为了交差找问题。',
      '找出“这次改动之所以安全”的那一个事实，按证据等级往下压（断言→文件:行→推演→跑真实代码→运行中复现），说明停在哪一级；证明不了写“未证明”。',
      '报告里单独列「已检查没问题」和「已丢弃」。',
    ],
  },
  {
    id: 'docs',
    title: '写文档与复盘',
    enTitle: 'Docs and retro',
    summary: 'README、方案说明、事故复盘；或者知道自己想要什么但说不清。',
    keywords: ['文档', 'readme', '说明', '讲解', '解释', '复盘', '事故', 'postmortem', '总结', '周报', '方案', '设计文档', '注释', '写一篇', '整理成'],
    tags: ['读者第一', '出处可追', 'be empirical', '措辞纪律'],
    rules: [
      'State the reader, what they already know, and the one concrete action they should be able to take after reading. The bar is not \'a document exists\'; it is that a newcomer can act on it unaided.',
      'Pick exactly one mode and say why not the other three: tutorial, how-to, reference, explanation. Split rather than mixing modes.',
      'Every \'why it is this way\' carries a source: commit, ticket, review comment, or quotation. When the record does not say, write \'the record does not say\'. Never invent a plausible reason. Mark your own inference as inference.',
      'be empirical: every claim points back to evidence. Numbers carry units and sources; examples use real values, real commands, real output.',
      'For a retro: facts and timeline with sources first, then what we believed and what evidence overturned it, then what change stops this class of incident, ordered by automation level (auto-blocked, auto-alerted, process, document).',
      'One idea per sentence. One word per concept. No \'not just X but Y\'. Cut any sentence that could sit unchanged in another project\'s docs.',
    ],
    snippet: [
      '先复述：读者是谁、他已经知道什么、读完要能做出哪个具体动作。',
      '一篇只选一种模式：教程/操作/参考/解释，说明为什么不是另外三种。',
      '每个“为什么是这样”都要有出处；记录里没写的就写“记录里没有写”，不许编。',
      '复盘：事实时间线（带出处）→ 当时的判断和被什么证据推翻 → 能防住这一类的改动（按可自动化程度排序）。',
      '一句话一件事，一个概念一个词。',
    ],
  },
  {
    id: 'office',
    title: '日常办公',
    enTitle: 'Daily office',
    summary: '邮件、纪要、周报、数据表格；重点是别编造、能溯源。',
    keywords: ['周报', '日报', '月报', '邮件', '会议纪要', '纪要', '整理', '表格', 'excel', 'csv', '邮件回复', '写一封', '汇报', '汇总', '统计'],
    tags: ['溯源优先', '不编数字', 'be empirical', '检查清单'],
    rules: [
      'Every number must point back to its source: a row, a cell, or a quoted sentence. A number you cannot trace must not appear.',
      'Where the material is silent, write UNCONFIRMED. Never fill a gap with a plausible figure.',
      'Separate what the material states from what you inferred, and label the inference explicitly.',
      'Do not add embellishment for polish. No \'highly valued\', no \'significant progress\'.',
      'End with an evidence table: each key conclusion next to its source.',
      'Repeatable formatting complaints become a short checklist (or a template rule), not a paragraph of advice.',
    ],
    snippet: [
      '每个数字都要能指回原材料：哪一行、哪个单元格、哪一句。指不回去的不许出现。',
      '拿不准写“未确认”，不要用看起来合理的数字填空。',
      '把“材料里写了的”和“我推断的”分开标。',
      '最后给一段证据表：关键结论 → 出处。',
      '反复出现的格式要求，转成检查清单或模板规则。',
    ],
  },
]

const BY_ID: ReadonlyMap<string, HeartMethodDefinition> = new Map(HEART_METHODS.map((method) => [method.id, method]))

/** 按 id 取档位；未知 id 返回 undefined（调用方回退到自动判定）。 */
export function heartMethodById(id: string | undefined): HeartMethodDefinition | undefined {
  return id === undefined ? undefined : BY_ID.get(id)
}

/** 默认档位：自动判定失败时用它，保证每次改写都至少挂一条心法。 */
export const DEFAULT_HEART_METHOD_ID = 'code'
