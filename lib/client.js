window.__ModuleLoader__.load({
	id: "@zhaoyang10/dsh-best-workspace",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let react = require("react");
		react = __toESM(react, 1);
		let react_jsx_runtime = require("react/jsx-runtime");
		react_jsx_runtime = __toESM(react_jsx_runtime, 1);
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		_deepseek_ai_dsh_client_ui_primitives = __toESM(_deepseek_ai_dsh_client_ui_primitives, 1);
		let _deepseek_ai_dsh_client_ui_primitives_client = require("@deepseek-ai/dsh-client-ui-primitives/client");
		//#region src/shared/prompt-enhance-protocol.ts
		/**
		* 会话输入框「提示词优化」（魔法棒）的共享类型：浏览器半与宿主半共用的路由应答信封。
		*
		* 宿主只做两件事：读草稿（+ 可选的历史上下文）→ 调一次模型 → 返回改写后的整段提示词。
		* 文本永远不会在宿主侧被提交：写回输入框由浏览器半用 `setDraft()` 完成，用户可以 Ctrl+Z 撤回。
		*/
		/** 宿主端点：改写一段草稿。 */
		const ENHANCE_PATH = "/api/dsh-best-workspace/prompt-enhance";
		/** 宿主端点：保存 / 读取用户的增强偏好（模型路由、上下文开关）。 */
		const SETTINGS_PATH = "/api/dsh-best-workspace/prompt-enhance/settings";
		/** 'auto' = 每次按草稿判定；其它值 = 固定套用某个场景。 */
		const HEART_METHOD_AUTO = "auto";
		const DEFAULT_PREFERENCES = Object.freeze({
			enabled: true,
			provider: "",
			model: "",
			useContext: true,
			heartMethod: "auto",
			exists: false
		});
		//#endregion
		//#region src/shared/heart-methods.ts
		const HEART_METHODS = [
			{
				id: "bug",
				title: "查 bug",
				enTitle: "Bug triage",
				summary: "一个 bug 修过两次还在反复，或想先拿到确诊再动手。",
				keywords: [
					"报错",
					"异常",
					"崩",
					"报错信息",
					"复现",
					"复现步骤",
					"栈",
					"堆栈",
					"traceback",
					"stack trace",
					"日志",
					"定位",
					"排查",
					"排查一下",
					"bug",
					"修复",
					"修一下",
					"没生效",
					"不生效",
					"偶现",
					"报错日志",
					"线上问题",
					"500",
					"失败"
				],
				tags: [
					"狂想线",
					"只诊断不改",
					"复现优先",
					"be empirical",
					"修完固化"
				],
				rules: [
					"This draft is a bug investigation. Before proposing any change, reproduce the failure with the smallest runnable command or script and show its real output. If you cannot reproduce it, say so and name the missing information; never claim a reproduction you did not run.",
					"Separate diagnosis from fix. First state the symptom, the expected behaviour, and the smallest repro, then trace back to the first place the system did something it should not do. Stop at that cause, not at where the symptom surfaced.",
					"Every conclusion must carry the command, its output, and a file:line. One that cannot is written as UNVERIFIED and kept, not deleted and not invented.",
					"After the fix: name why the previous attempt missed it, then turn this failure into the narrowest automatic check (test, lint, or type) that fails on the old behaviour and passes on the new one.",
					"For a bug that has been fixed twice already: do not patch again. Write down the premise every earlier fix assumed, design one observation that tests that premise, and run it."
				],
				snippet: [
					"先说清：这个 bug 的现象、预期行为、现在实际行为。",
					"先复现：给最小可复跑命令，贴真实输出；复现不出来就说复现不出来。",
					"只诊断不改代码：追到系统第一次做错事的地方，每个结论附命令、输出、文件:行；给不出的写“未证实”。",
					"修完回答：为什么之前那次没兜住；把这次失败固化成能抓到它的测试或 lint。"
				]
			},
			{
				id: "code",
				title: "写代码与重构",
				enTitle: "Build and refactor",
				summary: "新增功能、重构、迁移大改，用一个狂想级目标推着走。",
				keywords: [
					"实现",
					"新增",
					"开发",
					"重构",
					"迁移",
					"改写",
					"重写",
					"性能",
					"优化性能",
					"快",
					"慢",
					"耗时",
					"接口",
					"函数",
					"模块",
					"组件",
					"页面",
					"代码",
					"bug",
					"feature",
					"refactor"
				],
				tags: [
					"狂想线",
					"先定形状",
					"单元验证",
					"be empirical",
					"不写第三次"
				],
				rules: [
					"Before writing code, state the data shape: the core types, who owns each piece of state, and the implicit invariants. If one invariant is maintained in three places, name them.",
					"Write the ambition line explicitly: what command goes from failing to passing. If the stated target is not reachable, say why and propose an equally ambitious but verifyable substitute. Never substitute the smallest possible change for the ambitious target.",
					"Advance in verifiable units. Each unit ends with a command and its real output pasted in. Self-report, 'should work', or 'compiles' is not evidence: be empirical.",
					"Any reported improvement must carry the before number, the after number, the run count, the spread, and what limits it. Without a named limiter, report INCONCLUSIVE.",
					"No symptom hiding: no swallowed errors, no retries, no clamping to make a check pass. Do not weaken the check itself.",
					"The same mistake is not to be corrected a third time. Corrections one and two may add a rule; on the third occurrence the rule becomes a test or lint. Do not keep adding prose to a rule document."
				],
				snippet: [
					"狂想线：如果按「[目标]」来做，哪条命令会从失败变成通过？够不着就说明理由并给可验证替代，不要退回最小改动。",
					"先定数据形状（类型、谁拥有哪份状态、隐式不变量）再写代码。",
					"每完成一个单元跑一次验证，贴真实输出；数字要给前值、后值、次数、波动范围、瓶颈在哪。",
					"不许改验收来通过验收，不许吞异常/加重试/夹值遮症状。",
					"同一个错别让我说第三次：第二次出现就升级成测试或 lint。"
				]
			},
			{
				id: "context",
				title: "接手上下文",
				enTitle: "Resume context",
				summary: "任务在别的窗口跑过一段，或你自己忘了上次干到哪。",
				keywords: [
					"继续",
					"接着",
					"上次",
					"之前",
					"进度",
					"状态",
					"接手",
					"交接",
					"上下文",
					"我在哪里",
					"做到哪",
					"分支",
					"工作区",
					"summary",
					"总结一下现在"
				],
				tags: [
					"状态标签",
					"证据溯源",
					"不信任摘要",
					"下一步唯一"
				],
				rules: [
					"Do not assume any prior summary is true. Treat it as a lead; verify against the original record (commits, diffs, logs, decision log).",
					"Each work thread gets exactly one status tag: merged, open PR, in flight, verified uncommitted, reverted, planned, or UNVERIFIED. A thread with no tag is not finished.",
					"State the scope you are searching before you search: which repository, which time window, which directories. Do not quietly turn 'all' into 'recent N'.",
					"End with exactly one next action, concrete enough to execute. Not a todo list.",
					"Anything you could not confirm goes in a gaps list. Never fill a gap with a plausible guess."
				],
				snippet: [
					"先别往下做。把现状复述一遍：做完了什么、卡在哪、下一步是什么，每条都给证据（提交号/PR/文件:行/命令输出）。",
					"不要相信任何摘要，摘要只当线索，事实回到原始记录核对。",
					"按线程分组，每条行首一个状态标签：已合并/开着PR/进行中/已验证未提交/已回滚/计划中/待核实。",
					"给我一个缺口清单（确认不了的列出来），最后只给一个下一步。"
				]
			},
			{
				id: "automate",
				title: "重复错误自动化",
				enTitle: "Encode repeated mistakes",
				summary: "同一条纠正已说到第三遍，要让下一个 agent 做不出这个错。",
				keywords: [
					"又犯了",
					"总是",
					"每次",
					"反复",
					"重复",
					"老毛病",
					"又一次",
					"说了多少次",
					"纠正",
					"规则",
					"lint",
					"测试",
					"规范",
					"固化",
					"训练",
					"skill"
				],
				tags: [
					"两次才算一类",
					"架构>类型>测试>文档",
					"旧错误上先失败",
					"规则表"
				],
				rules: [
					"Do not fix this instance again. Change the repository so the next agent cannot make the mistake: assume every contributor sees only the files it opens and copies the nearest example.",
					"Classify first. Read recent commits, reverts, review comments, and workaround comments. A class counts only once it has happened twice. Present the classes and wait for confirmation before changing anything.",
					"Fix each class at the highest level that works, in this order: eliminate it with architecture; enforce it with types or a lint whose error names the replacement; catch it with a behaviour test; write it in docs last, only for judgment calls nothing can automate.",
					"Prove every new check on a real past mistake: run it against the old code, show it fail, run it against the current code, show it pass. A check that passes on the old code is useless: delete it and start over.",
					"Keep a table pairing each rule with what enforces it. A rule nothing enforces is a repeat waiting to happen. A rule whose mistake can no longer happen is deleted.",
					"If a rule already existed and the mistake still happened, do not rewrite the prose. That is a structural failure: escalate to a type, a lint, or architecture."
				],
				snippet: [
					"这次别再修这一处。把这个错误变成“不可能再发生”。",
					"先把纠正归类：一个类要出现两次才算（只出现一次的单独列出）。",
					"按层级修：架构消掉 > 类型/lint 挡住 > 测试抓 > 文档最后。",
					"每条新检查都要在旧代码上先失败一次、在新代码上通过一次，贴两次输出。</n>维护一张「规则 → 由什么保证」表。",
					"规则本来就有却照样犯：不要改文字，直接升级成类型或 lint。"
				]
			},
			{
				id: "review",
				title: "审查与破坏性验证",
				enTitle: "Adversarial review",
				summary: "改动看起来对但心里没底，想让别人或别的模型来打一遍。",
				keywords: [
					"审查",
					"review",
					"review 一下",
					"看看有没有问题",
					"有没有漏洞",
					"风险",
					"评审",
					"挑刺",
					"打穿",
					"检查一下",
					"帮我看看"
				],
				tags: [
					"只保留跑出来的",
					"安全事实",
					"be empirical",
					"已丢弃也要报"
				],
				rules: [
					"Your job is to break this change, not to fix it. Apply no edits. Report only.",
					"A finding survives only when a command reproduces it. For each: the exact command, its real output, and how that output violates the stated intent. Anything you did not run is dropped, including style, naming, structure, and hypothetical future risks.",
					"'No verified findings' is a valid result. Do not manufacture findings to look useful.",
					"Find the one fact the change is safe because of, and push it as far down the proof ladder as is cheap: assertion, file:line, step-by-step walk, a script that runs the real code, a reproduction in the running app. Say which rung you stopped at. Unproven is a valid verdict.",
					"List what you checked and cleared separately. A search that finds nothing is also an answer.",
					"Do not paginate the callers. Look where grep stops: the library source at its pinned version, execution timing, wire formats, feature flags."
				],
				snippet: [
					"你是对抗性审查者：目标是打穿，不是改代码。",
					"只有跑出来的结论算数：每条给命令、真实输出、它怎么违背意图。没跑过的（风格/命名/结构/假想风险）全部丢掉。",
					"没有发现也是合法结果，别为了交差找问题。",
					"找出“这次改动之所以安全”的那一个事实，按证据等级往下压（断言→文件:行→推演→跑真实代码→运行中复现），说明停在哪一级；证明不了写“未证明”。",
					"报告里单独列「已检查没问题」和「已丢弃」。"
				]
			},
			{
				id: "docs",
				title: "写文档与复盘",
				enTitle: "Docs and retro",
				summary: "README、方案说明、事故复盘；或者知道自己想要什么但说不清。",
				keywords: [
					"文档",
					"readme",
					"说明",
					"讲解",
					"解释",
					"复盘",
					"事故",
					"postmortem",
					"总结",
					"周报",
					"方案",
					"设计文档",
					"注释",
					"写一篇",
					"整理成"
				],
				tags: [
					"读者第一",
					"出处可追",
					"be empirical",
					"措辞纪律"
				],
				rules: [
					"State the reader, what they already know, and the one concrete action they should be able to take after reading. The bar is not 'a document exists'; it is that a newcomer can act on it unaided.",
					"Pick exactly one mode and say why not the other three: tutorial, how-to, reference, explanation. Split rather than mixing modes.",
					"Every 'why it is this way' carries a source: commit, ticket, review comment, or quotation. When the record does not say, write 'the record does not say'. Never invent a plausible reason. Mark your own inference as inference.",
					"be empirical: every claim points back to evidence. Numbers carry units and sources; examples use real values, real commands, real output.",
					"For a retro: facts and timeline with sources first, then what we believed and what evidence overturned it, then what change stops this class of incident, ordered by automation level (auto-blocked, auto-alerted, process, document).",
					"One idea per sentence. One word per concept. No 'not just X but Y'. Cut any sentence that could sit unchanged in another project's docs."
				],
				snippet: [
					"先复述：读者是谁、他已经知道什么、读完要能做出哪个具体动作。",
					"一篇只选一种模式：教程/操作/参考/解释，说明为什么不是另外三种。",
					"每个“为什么是这样”都要有出处；记录里没写的就写“记录里没有写”，不许编。",
					"复盘：事实时间线（带出处）→ 当时的判断和被什么证据推翻 → 能防住这一类的改动（按可自动化程度排序）。",
					"一句话一件事，一个概念一个词。"
				]
			},
			{
				id: "office",
				title: "日常办公",
				enTitle: "Daily office",
				summary: "邮件、纪要、周报、数据表格；重点是别编造、能溯源。",
				keywords: [
					"周报",
					"日报",
					"月报",
					"邮件",
					"会议纪要",
					"纪要",
					"整理",
					"表格",
					"excel",
					"csv",
					"邮件回复",
					"写一封",
					"汇报",
					"汇总",
					"统计"
				],
				tags: [
					"溯源优先",
					"不编数字",
					"be empirical",
					"检查清单"
				],
				rules: [
					"Every number must point back to its source: a row, a cell, or a quoted sentence. A number you cannot trace must not appear.",
					"Where the material is silent, write UNCONFIRMED. Never fill a gap with a plausible figure.",
					"Separate what the material states from what you inferred, and label the inference explicitly.",
					"Do not add embellishment for polish. No 'highly valued', no 'significant progress'.",
					"End with an evidence table: each key conclusion next to its source.",
					"Repeatable formatting complaints become a short checklist (or a template rule), not a paragraph of advice."
				],
				snippet: [
					"每个数字都要能指回原材料：哪一行、哪个单元格、哪一句。指不回去的不许出现。",
					"拿不准写“未确认”，不要用看起来合理的数字填空。",
					"把“材料里写了的”和“我推断的”分开标。",
					"最后给一段证据表：关键结论 → 出处。",
					"反复出现的格式要求，转成检查清单或模板规则。"
				]
			}
		];
		const BY_ID = new Map(HEART_METHODS.map((method) => [method.id, method]));
		/** 按 id 取档位；未知 id 返回 undefined（调用方回退到自动判定）。 */
		function heartMethodById(id) {
			return id === void 0 ? void 0 : BY_ID.get(id);
		}
		/** 默认档位：自动判定失败时用它，保证每次改写都至少挂一条心法。 */
		const DEFAULT_HEART_METHOD_ID = "code";
		//#endregion
		//#region src/client/prompt-enhance/styles.ts
		/**
		* 提示词优化的样式（纯字符串常量的 CSS 文本）。
		*
		* 为什么不用 `*.module.css`：本插件走 tsdown/rolldown，CSS 产物会落到单独的 `lib/style.css`，
		* 而 DSH 的 `__ModuleLoader__` 只加载 JS 模块，不会去取那份 CSS，类名会全部变成 `undefined`。
		* 宿主自身的做法是把样式单据内联成 <style>，这里照做：类名用 `dsh-bw-pe-` 前缀全局定义，
		* 随组件挂载立刻生效。
		*
		* 颜色、圆角、字号全部取宿主主题令牌，浅色 / 深色自动跟随。
		*
		* 设置面板与按钮共用一个前缀，但类名不相交（按钮：trigger / spinner；设置：section / row / …）。
		*/
		/** 输入框魔法棒按钮的样式。 */
		const ENHANCE_BUTTON_CSS = `
/* 纯图标按钮：28×28 的方形命中区，和权限 / 计划两个芯片同一行高、同样的圆角与悬停色。 */
.dsh-bw-pe-trigger {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: var(--dsw-radius-sm);
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}

@media (hover: hover) {
  .dsh-bw-pe-trigger:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.dsh-bw-pe-trigger:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}

.dsh-bw-pe-trigger:focus-visible {
  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
}

.dsh-bw-pe-trigger[data-phase='running'] {
  color: var(--dsw-alias-label-primary);
}

.dsh-bw-pe-trigger[data-applied] {
  color: var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
}

.dsh-bw-pe-trigger svg {
  flex: 0 0 auto;
}

/* 心法库按钮上的角标：改写后显示本次套用的场景名，2 个字，压在图标右下角。 */
.dsh-bw-pe-chip-badge {
  position: absolute;
  right: -6px;
  bottom: -4px;
  padding: 0 3px;
  border-radius: 5px;
  background: var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
  color: var(--dsw-alias-label-inverse, #fff);
  font-size: 9px;
  line-height: 12px;
  font-weight: 500;
  white-space: nowrap;
  pointer-events: none;
}

/* 心法胶囊：一行小字，左侧是当前套用的心法，点开可换。刻意比按钮矮一档，不抢发送按钮的注意力。 */
.dsh-bw-pe-chip {
  display: inline-flex;
  align-items: center;
  flex: 0 1 auto;
  max-width: 220px;
  height: 22px;
  padding: 0 8px;
  border: none;
  border-radius: 11px;
  outline: none;
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11px;
  line-height: 22px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
}

@media (hover: hover) {
  .dsh-bw-pe-chip:hover { color: var(--dsw-alias-label-primary); }
}

.dsh-bw-pe-chip:focus-visible {
  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
}

.dsh-bw-pe-chip[data-heart-source='explicit'] {
  color: var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
}

@keyframes dsh-bw-pe-spin {
  to {
    transform: rotate(360deg);
  }
}

.dsh-bw-pe-spinner {
  animation: dsh-bw-pe-spin 0.9s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-bw-pe-spinner {
    animation: none;
  }
}
`;
		/** 魔法棒 / 转圈 / 回退箭头共用的类名索引（避免组件里散落字符串）。 */
		const enhanceButtonClass = {
			trigger: "dsh-bw-pe-trigger",
			spinner: "dsh-bw-pe-spinner",
			chip: "dsh-bw-pe-chip",
			chipBadge: "dsh-bw-pe-chip-badge"
		};
		/** 设置页「提示词优化」的样式。 */
		const PROMPT_ENHANCE_SETTINGS_CSS = `
.dsh-bw-pe-section {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 4px 0 8px;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
}

/* 分组面板：一块圆角卡片，把同一功能的所有配置包在一起，与宿主设置页的分组观感一致。 */
.dsh-bw-pe-panel {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 16px 12px;
  margin: 12px 0 4px;
  border-radius: var(--dsw-radius-md, 8px);
  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.16));
}

.dsh-bw-pe-panelHead {
  padding: 12px 0 4px;
}

.dsh-bw-pe-panelTitle {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  font-weight: 600;
}

.dsh-bw-pe-panelDescription {
  margin: 4px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-bw-pe-header {
  padding: 12px 0 8px;
}

.dsh-bw-pe-title {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
}

.dsh-bw-pe-description,
.dsh-bw-pe-hint {
  margin: 4px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
}

.dsh-bw-pe-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.16));
}

.dsh-bw-pe-field {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dsh-bw-pe-fieldText {
  font-weight: 500;
}

.dsh-bw-pe-fieldHint {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-bw-pe-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  cursor: pointer;
}

.dsh-bw-pe-select {
  min-width: 200px;
  max-width: 320px;
  height: 28px;
  padding: 0 8px;
  border: none;
  border-radius: var(--dsw-radius-sm);
  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-border-l3);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
}

.dsh-bw-pe-status {
  margin: 8px 0 0;
  color: var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
  font-size: 12px;
}

.dsh-bw-pe-hint {
  padding-top: 8px;
}
`;
		/**
		* 心法库弹窗：左列表 + 右详情，两栏各自滚动。
		*
		* 尺寸收在卡片（.dsh-bw-pe-heart-modal）上，而不是宿主的 contentClassName 上：
		* contentClassName 落在宿主卡片里的 content 层（header + description + body），
		* 那层的子元素链上没有任何一个 min-height: 0 的滚动区，给 content 层写 height
		* 只会让两栏按内容撑高、再被卡片的 overflow: hidden 裁掉——表现就是
		* “内容显示不全且滑不动”。所以要先把卡片和中间两层都设成可收缩的 flex 链，
		* 最后才轮到网格层限制高度和解锁滚动。
		* 高度写死上限而不是 100%：宿主卡片是按内容定尺寸、用 margin: auto 居中，
		* 在这条链上写百分比高度会依赖自身内容尺寸，浏览器会直接退回内容高度。
		*/
		const HEART_LIBRARY_CSS = `
/* 卡片封顶：header + description + 两栏 + footer 都在这一个高度内分配，
 * 所以两条栏之间无论多长，footer 都不会被顶出可视区。 */
.dsh-bw-pe-heart-modal {
  width: min(880px, calc(100vw - 64px));
  max-width: 880px;
  max-height: min(640px, calc(100dvh - 48px));
}

/* 中间两层只做一件事：允许被压缩（min-height: 0），否则 flex 子项的默认 min-height: auto
 * 会把它按内容撑开，卡片上的 max-height 就落不到两栏身上。 */
.dsh-bw-pe-heart-body {
  padding: 0;
  min-height: 0;
}

.dsh-bw-pe-heart {
  display: grid;
  grid-template-columns: 232px minmax(0, 1fr);
  flex: 1 1 auto;
  min-height: 0;
  /* 固定面板高度：内容短的场景不会留出半屏空白，内容长的场景在 520px 内滚动。 */
  height: 520px;
}

.dsh-bw-pe-heart-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px;
  overflow-y: auto;
  border-right: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.16));
}

.dsh-bw-pe-heart-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 10px;
  border: none;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  text-align: left;
  cursor: pointer;
  font: inherit;
}

@media (hover: hover) {
  .dsh-bw-pe-heart-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
}

.dsh-bw-pe-heart-row[data-active] { background: var(--dsw-alias-interactive-bg-active); }

.dsh-bw-pe-heart-row:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
}

.dsh-bw-pe-heart-rowTitle {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
}

.dsh-bw-pe-heart-badge {
  padding: 0 5px;
  border-radius: 4px;
  background: var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
  color: var(--dsw-alias-label-inverse, #fff);
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
}

.dsh-bw-pe-heart-rowSummary {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 17px;
}

.dsh-bw-pe-heart-detail {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 20px 20px;
  overflow-y: auto;
  color: var(--dsw-alias-label-primary);
}

.dsh-bw-pe-heart-head { display: flex; flex-direction: column; gap: 4px; }

.dsh-bw-pe-heart-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.dsh-bw-pe-heart-summary {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
}

.dsh-bw-pe-heart-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 2px 0 0;
  padding: 0;
  list-style: none;
}

.dsh-bw-pe-heart-tags li {
  padding: 1px 7px;
  border-radius: 10px;
  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-border-l3);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 18px;
}

.dsh-bw-pe-heart-section {
  margin: 8px 0 0;
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-bw-pe-heart-note {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-bw-pe-heart-snippet {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding-left: 20px;
  font-size: 13px;
  line-height: 21px;
}

.dsh-bw-pe-heart-rules {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding-left: 18px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 19px;
}

/* 窄屏：两栏叠成上下，列表横向滚动，避免把详情挤到不可读的宽度。
 * 叠层后网格从两列变成两行：列表必须 auto 高度（否则它会吃掉整块面板，把详情压到 0），
 * 详情才是 1fr 的剩余空间并自己滚动。 */
@media (max-width: 640px) {
  .dsh-bw-pe-heart {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }
  .dsh-bw-pe-heart-list {
    flex-direction: row;
    overflow-x: auto;
    overflow-y: hidden;
    border-right: none;
    border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.16));
  }
  .dsh-bw-pe-heart-row { min-width: 160px; }
}
`;
		//#endregion
		//#region src/client/prompt-enhance/HeartLibraryDialog.tsx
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
		/** 把摘要拼成一段可直接发出去的文本：一行一条，空行分隔程度靠编号而不是空行。 */
		function snippetText(id) {
			const method = heartMethodById(id);
			if (method === void 0) return "";
			return method.snippet.map((line, index) => `${index + 1}. ${line}`).join("\n");
		}
		function HeartLibraryDialog({ open, onClose, value, onSelect, onFill, t }) {
			const [activeId, setActiveId] = (0, react.useState)(() => (heartMethodById(value) ?? HEART_METHODS[0]).id);
			const [openedWith, setOpenedWith] = (0, react.useState)(null);
			if (open && openedWith !== value) {
				setOpenedWith(value);
				setActiveId((heartMethodById(value) ?? HEART_METHODS[0]).id);
			}
			if (!open && openedWith !== null) setOpenedWith(null);
			const active = (0, react.useMemo)(() => heartMethodById(activeId) ?? HEART_METHODS[0], [activeId]);
			const isAuto = value === HEART_METHOD_AUTO;
			const pinnedId = isAuto ? DEFAULT_HEART_METHOD_ID : value;
			if (!open) return null;
			const rows = [{
				id: HEART_METHOD_AUTO,
				title: t("heart.auto.title"),
				summary: t("heart.auto.summary"),
				tags: ["自动判定"]
			}, ...HEART_METHODS];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives_client.Modal, {
				open: true,
				onClose,
				title: t("heart.dialog.title"),
				description: t("heart.dialog.description"),
				closeLabel: t("heart.dialog.close"),
				className: "dsh-bw-pe-heart-modal",
				contentClassName: "dsh-bw-pe-heart-body",
				footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
						variant: "outline",
						size: "md",
						onClick: onClose,
						children: t("heart.dialog.done")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
						variant: "ghost",
						size: "md",
						disabled: activeId === HEART_METHOD_AUTO,
						onClick: () => {
							onFill(activeId);
							onClose();
						},
						children: t("heart.dialog.fill")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
						variant: "primary",
						size: "md",
						disabled: activeId === HEART_METHOD_AUTO,
						onClick: () => {
							onSelect(activeId);
							onClose();
						},
						children: t("heart.dialog.use")
					})
				] }),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: HEART_LIBRARY_CSS }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-bw-pe-heart",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("nav", {
						className: "dsh-bw-pe-heart-list",
						"aria-label": t("heart.dialog.title"),
						children: rows.map((row) => {
							const selected = row.id === activeId;
							const current = row.id === "auto" ? isAuto : row.id === pinnedId;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "dsh-bw-pe-heart-row",
								"data-active": selected ? "" : void 0,
								"aria-current": selected ? "true" : void 0,
								onClick: () => {
									setActiveId(row.id);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "dsh-bw-pe-heart-rowTitle",
									children: [row.title, current ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-bw-pe-heart-badge",
										children: t("heart.current")
									}) : null]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dsh-bw-pe-heart-rowSummary",
									children: row.summary
								})]
							}, row.id);
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "dsh-bw-pe-heart-detail",
						"data-heart-id": active.id,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
								className: "dsh-bw-pe-heart-head",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
										className: "dsh-bw-pe-heart-title",
										children: active.title
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "dsh-bw-pe-heart-summary",
										children: active.summary
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
										className: "dsh-bw-pe-heart-tags",
										children: active.tags.map((tag) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: tag }, tag))
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h5", {
								className: "dsh-bw-pe-heart-section",
								children: t("heart.section.snippet")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", {
								className: "dsh-bw-pe-heart-snippet",
								children: active.snippet.map((line) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: line }, line))
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h5", {
								className: "dsh-bw-pe-heart-section",
								children: t("heart.section.rules")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dsh-bw-pe-heart-note",
								children: t("heart.rules.note")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
								className: "dsh-bw-pe-heart-rules",
								children: active.rules.map((rule) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: rule }, rule))
							})
						]
					})]
				})]
			});
		}
		//#endregion
		//#region src/client/prompt-enhance/store.ts
		/**
		* 提示词优化的客户端偏好存储：一份进程内快照 + 简单的订阅，宿主负责持久化。
		*
		* 偏好只有三项（用哪个模型改写、是否参考上下文），读写都走宿主端点；这里不缓存**改写
		* 结果**，也不持久化到 localStorage——多浏览器打开同一 profile 时以宿主为准。
		*/
		function createEnhanceStore() {
			let snapshot = DEFAULT_PREFERENCES;
			let loading;
			const listeners = /* @__PURE__ */ new Set();
			const publish = (next) => {
				snapshot = next;
				for (const listener of listeners) try {
					listener();
				} catch {}
			};
			const load = () => {
				if (loading !== void 0) return loading;
				loading = (async () => {
					try {
						const response = await fetch(SETTINGS_PATH, {
							credentials: "same-origin",
							cache: "no-store"
						});
						if (!response.ok) return;
						const body = await response.json();
						if (body?.ok === true && body.preferences !== void 0) publish({
							...DEFAULT_PREFERENCES,
							...body.preferences,
							enabled: body.preferences.enabled !== false
						});
					} catch {} finally {
						loading = void 0;
					}
				})();
				return loading;
			};
			const save = async (patch) => {
				const previous = snapshot;
				publish({
					...snapshot,
					...patch,
					exists: true
				});
				try {
					const response = await fetch(SETTINGS_PATH, {
						method: "PUT",
						credentials: "same-origin",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({
							enabled: snapshot.enabled,
							provider: snapshot.provider,
							model: snapshot.model,
							useContext: snapshot.useContext
						})
					});
					if (!response.ok) throw new Error("settings write failed");
					const body = await response.json();
					if (body?.ok !== true || body.preferences === void 0) throw new Error("settings write failed");
					publish(body.preferences);
					return true;
				} catch {
					publish(previous);
					return false;
				}
			};
			return {
				getSnapshot: () => snapshot,
				subscribe: (listener) => {
					listeners.add(listener);
					return () => {
						listeners.delete(listener);
					};
				},
				load,
				save
			};
		}
		/** 进程内单例：输入框按钮与设置面板共享同一份偏好。 */
		const enhanceStore = createEnhanceStore();
		/** 用 `useSyncExternalStore` 需要的稳定适配器。 */
		function subscribeEnhance(listener) {
			return enhanceStore.subscribe(listener);
		}
		function getEnhanceSnapshot() {
			return enhanceStore.getSnapshot();
		}
		//#endregion
		//#region src/client/prompt-enhance/EnhanceButton.tsx
		/**
		* 会话输入框「提示词优化」按钮（魔法棒）。
		*
		* 挂载在 `conversation.input.left`：宿主内核把该槽位渲染在 `conversation.input.permission`
		* （权限选择框）之后、工具栏左侧末尾，位置正是「权限选择框后面」。
		*
		* 交互：
		*   - 草稿为空时不渲染（和原生控件一致：没有可优化的内容就不占位置）；
		*   - 点击 → 发送前先冻结文案 → 宿主用当前会话模型改写 → `setDraft()` 原地写回；
		*   - 运行中再点一次 = 取消；成功后再点 = 撤销回原草稿（按钮短暂变成回退箭头）；
		*   - 失败只弹提示（`notify('error')`），草稿一字不动。
		*
		* 之所以用 `setDraft()` 而不是直接改 Lexical：`InputActions` 是宿主公开给所有
		* 会话槽组件的稳定编辑面，写回会走编辑器自己的撤销栈，Ctrl+Z 可用。
		*/
		/** 魔法棒图标：与宿主产品图标同一套 16px 线框视觉（currentColor 描边）。 */
		function MagicWandIcon({ size = 16 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 16 16",
				width: size,
				height: size,
				"aria-hidden": true,
				fill: "none",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M2.6 13.4 9.2 6.8M10.6 3.1l.35 1.1 1.1.35-1.1.35-.35 1.1-.35-1.1-1.1-.35 1.1-.35zM6.4 2l.28.86.86.28-.86.28-.28.86-.28-.86-.86-.28.86-.28zM12.9 8.1l.24.76.76.24-.76.24-.24.76-.24-.76-.76-.24.76-.24z",
					stroke: "currentColor",
					strokeWidth: "1.35",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		/** 回退箭头：优化成功后短时占据同一位置，点一下恢复原草稿。 */
		function UndoIcon({ size = 16 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 16 16",
				width: size,
				height: size,
				"aria-hidden": true,
				fill: "none",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M3 7.2h6.1a3.4 3.4 0 0 1 0 6.8H6.2M3 7.2l2.7-2.7M3 7.2l2.7 2.7",
					stroke: "currentColor",
					strokeWidth: "1.4",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		/** 心法库图标：叠起来的几行文本，暗示“一叠可选的写法”，和魔法棒区分开。 */
		function HeartLibraryIcon({ size = 16 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 16 16",
				width: size,
				height: size,
				"aria-hidden": true,
				fill: "none",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M3.2 3.4h7.2a1.6 1.6 0 0 1 1.6 1.6v7.6M4.9 6h4.4M4.9 8.5h4.4M4.9 11h2.6",
					stroke: "currentColor",
					strokeWidth: "1.35",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M12 5.2v8.4a1.5 1.5 0 0 1-1.5 1.5H4.2a1.5 1.5 0 0 1-1.5-1.5V5",
					stroke: "currentColor",
					strokeWidth: "1.35",
					strokeLinecap: "round"
				})]
			});
		}
		/** 运行中的转圈：和发送按钮的 loading 同一视觉语言。 */
		function SpinnerIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				className: enhanceButtonClass.spinner,
				viewBox: "0 0 16 16",
				width: "16",
				height: "16",
				"aria-hidden": true,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "8",
					cy: "8",
					r: "6",
					fill: "none",
					stroke: "currentColor",
					strokeOpacity: "0.3",
					strokeWidth: "1.6"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M8 2a6 6 0 0 1 6 6",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.6",
					strokeLinecap: "round"
				})]
			});
		}
		const UNDO_WINDOW_MS = 3e4;
		function EnhanceButton({ sessionId, route, t, readInput, readHistory, writeDraft, notify, focus }) {
			const preferences = (0, react.useSyncExternalStore)(subscribeEnhance, getEnhanceSnapshot, getEnhanceSnapshot);
			const [phase, setPhase] = (0, react.useState)("idle");
			const [applied, setApplied] = (0, react.useState)(null);
			const [draft, setDraft] = (0, react.useState)("");
			const [libraryOpen, setLibraryOpen] = (0, react.useState)(false);
			/** 一次“填入输入框”的原文，供 Ctrl 撤销/再次点击恢复；与改写撤销分开，互不覆盖。 */
			const [filled, setFilled] = (0, react.useState)(null);
			const controllerRef = (0, react.useRef)(null);
			const undoRef = (0, react.useRef)(null);
			/** 本轮会话里用户手选的档位；undefined 表示跟随设置（auto 或设置里固定）。 */
			const [picked, setPicked] = (0, react.useState)(void 0);
			(0, react.useEffect)(() => {
				const sync = () => {
					const next = readInput().draft;
					setDraft((current) => current === next ? current : next);
				};
				sync();
				const timer = window.setInterval(sync, 250);
				return () => {
					window.clearInterval(timer);
				};
			}, [readInput, sessionId]);
			(0, react.useEffect)(() => () => {
				controllerRef.current?.abort();
				controllerRef.current = null;
			}, [sessionId]);
			(0, react.useEffect)(() => {
				if (applied === null) return void 0;
				const timer = window.setTimeout(() => {
					setApplied(null);
				}, UNDO_WINDOW_MS);
				return () => {
					window.clearTimeout(timer);
				};
			}, [applied]);
			const cancel = (0, react.useCallback)(() => {
				controllerRef.current?.abort();
				controllerRef.current = null;
				setPhase("idle");
			}, []);
			const undo = (0, react.useCallback)(() => {
				const last = undoRef.current;
				if (last === null) return;
				writeDraft(last.original);
				setApplied(null);
				setDraft(last.original);
				notify("info", t("input.enhance.undone"));
				focus();
			}, [
				focus,
				notify,
				t,
				writeDraft
			]);
			/** 把某档心法的条款摘要写回输入框（只写摘要，不写全文），保留原文供撤销。 */
			const fillSnippet = (0, react.useCallback)((id) => {
				const snippet = snippetText(id);
				if (snippet === "") return;
				const state = readInput();
				if (state.phase !== "plain") {
					notify("info", t("input.enhance.busy"));
					return;
				}
				writeDraft(snippet);
				setDraft(snippet);
				setFilled({ original: state.draft });
				setApplied(null);
				notify("info", t("input.heart.filled"));
				focus();
			}, [
				focus,
				notify,
				readInput,
				t,
				writeDraft
			]);
			const restoreFilled = (0, react.useCallback)(() => {
				if (filled === null) return;
				writeDraft(filled.original);
				setDraft(filled.original);
				setFilled(null);
				notify("info", t("input.enhance.undone"));
				focus();
			}, [
				filled,
				focus,
				notify,
				t,
				writeDraft
			]);
			const enhance = (0, react.useCallback)(async () => {
				const state = readInput();
				const original = state.draft;
				if (original.trim() === "") return;
				if (state.phase !== "plain") {
					notify("info", t("input.enhance.busy"));
					return;
				}
				const controller = new AbortController();
				controllerRef.current = controller;
				setPhase("running");
				setApplied(null);
				try {
					const body = await (await fetch(ENHANCE_PATH, {
						method: "POST",
						credentials: "same-origin",
						cache: "no-store",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({
							draft: original,
							sessionId,
							references: [...state.references],
							useContext: preferences.useContext,
							heartMethod: picked ?? preferences.heartMethod,
							...route === void 0 ? {} : { route },
							...preferences.useContext ? { history: readHistory() } : {},
							requestId: String(Date.now())
						}),
						signal: controller.signal
					})).json();
					if (body.ok === false) {
						if (body.code !== "ABORTED") notify("error", body.message);
						return;
					}
					if (readInput().draft !== original) {
						notify("error", t("input.enhance.conflict"));
						return;
					}
					writeDraft(body.prompt);
					setDraft(body.prompt);
					const last = {
						original,
						sessionId,
						heartMethod: body.heartMethod ?? "",
						heartMethodSource: body.heartMethodSource ?? "auto"
					};
					undoRef.current = last;
					setApplied(last);
					setFilled(null);
					focus();
				} catch (error) {
					if (error?.name !== "AbortError") notify("error", t("input.enhance.failed"));
				} finally {
					if (controllerRef.current === controller) {
						controllerRef.current = null;
						setPhase("idle");
					}
				}
			}, [
				focus,
				notify,
				picked,
				preferences.heartMethod,
				preferences.useContext,
				readHistory,
				readInput,
				route,
				sessionId,
				t,
				writeDraft
			]);
			if (!preferences.enabled && phase !== "running") return null;
			const showEnhance = !(draft.trim() === "" && applied === null && phase === "idle");
			const label = phase === "running" ? t("input.enhance.running") : applied !== null ? t("input.enhance.undo") : t("input.enhance.action");
			const onClick = () => {
				if (phase === "running") {
					cancel();
					return;
				}
				if (applied !== null) {
					undo();
					return;
				}
				enhance();
			};
			const appliedMethod = applied === null ? void 0 : heartMethodById(applied.heartMethod);
			const chipText = applied === null ? t("input.enhance.pickHeart") : t("input.heart.chip").replace("{name}", appliedMethod?.title ?? applied.heartMethod).replace("{source}", t(applied.heartMethodSource === "auto" ? "input.heart.source.auto" : applied.heartMethodSource === "preference" ? "input.heart.source.preference" : "input.heart.source.explicit"));
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: ENHANCE_BUTTON_CSS }),
				showEnhance ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
					label,
					side: "top",
					delayMs: 400,
					portal: true,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: enhanceButtonClass.trigger,
						"data-prompt-enhance": true,
						"data-phase": phase,
						"data-applied": applied === null ? void 0 : "",
						"aria-label": label,
						"aria-busy": phase === "running",
						onMouseDown: (event) => {
							event.preventDefault();
						},
						onClick,
						children: phase === "running" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SpinnerIcon, {}) : applied !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UndoIcon, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MagicWandIcon, {})
					})
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
					label: applied === null ? t("input.enhance.pickHeartHint") : chipText,
					side: "top",
					delayMs: 400,
					portal: true,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: enhanceButtonClass.trigger,
						"data-heart-library": true,
						"data-heart-chip": applied === null ? void 0 : applied.heartMethod,
						"data-heart-source": applied === null ? void 0 : applied.heartMethodSource,
						"aria-label": applied === null ? t("input.heart.library") : chipText,
						onMouseDown: (event) => {
							event.preventDefault();
						},
						onClick: () => {
							setLibraryOpen(true);
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(HeartLibraryIcon, {}), applied === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: enhanceButtonClass.chipBadge,
							"aria-hidden": true,
							children: appliedMethod?.title.slice(0, 2) ?? ""
						})]
					})
				}),
				filled !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: enhanceButtonClass.chip,
					"data-heart-filled": "",
					title: t("input.heart.filledUndo"),
					onMouseDown: (event) => {
						event.preventDefault();
					},
					onClick: restoreFilled,
					children: t("input.heart.filled")
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(HeartLibraryDialog, {
					open: libraryOpen,
					onClose: () => {
						setLibraryOpen(false);
						focus();
					},
					value: picked ?? preferences.heartMethod,
					onSelect: (id) => {
						setPicked(id === "auto" ? HEART_METHOD_AUTO : id);
						notify("info", t("input.heart.selected"));
						focus();
					},
					onFill: fillSnippet,
					t
				})
			] });
		}
		/** 注册入口：把宿主 ctx 收敛成按钮需要的业务面。 */
		function createEnhanceInjected(ctx, sessionId) {
			const conversation = ctx.conversation;
			const binding = ctx.sessions?.binding?.(sessionId);
			const readInput = () => {
				try {
					const state = conversation.input.for(binding.ctx).state.getSnapshot();
					const references = (Array.isArray(state.occurrences) ? state.occurrences : []).map((occurrence) => occurrence?.clipboardText ?? occurrence?.text).filter((text) => typeof text === "string" && text.trim() !== "");
					return {
						draft: state.draft,
						phase: state.phase,
						references
					};
				} catch {
					return {
						draft: "",
						phase: "inert",
						references: []
					};
				}
			};
			const input = () => conversation.input.for(binding.ctx);
			/**
			* 最近 16 条用户 / 助手文本，总长不超过 6000 字；读不到就返回 undefined。
			*
			* 数据源是会话的事件窗口（消息列表渲染用的同一份）：每个条目带事件类型与消息投影，
			* 这里只取对话双方的文字块，跳过工具调用、推理与系统提示。
			*/
			const readHistory = () => {
				try {
					const window = binding.session.eventSource.getSnapshot();
					const entries = Array.isArray(window?.entries) ? window.entries : [];
					const lines = [];
					let chars = 0;
					for (let index = entries.length - 1; index >= 0 && lines.length < 16; index -= 1) {
						const entry = entries[index];
						const message = entry?.message ?? entry?.event?.message ?? entry;
						const role = message?.role;
						if (role !== "user" && role !== "assistant") continue;
						const text = (Array.isArray(message.content) ? message.content : []).filter((block) => block?.type === "text" && typeof block.text === "string" && block.text.trim() !== "").map((block) => block.text).join("\n").trim();
						if (text === "") continue;
						const line = (role === "user" ? "User: " : "Assistant: ") + (text.length > 1e3 ? text.slice(0, 1e3) + "…" : text);
						if (chars + line.length > 6e3) break;
						lines.unshift(line);
						chars += line.length;
					}
					return lines.length === 0 ? void 0 : lines.join("\n\n");
				} catch {
					return;
				}
			};
			return {
				readInput,
				readHistory,
				writeDraft: (text) => {
					input().setDraft(text);
				},
				notify: (level, text) => {
					input().notify(level, text);
				},
				focus: () => {
					input().focus();
				}
			};
		}
		/** 供注册处调用的偏好预读（面板与按钮共用）。 */
		function primeEnhancePreferences() {
			enhanceStore.load();
		}
		//#endregion
		//#region src/client/prompt-enhance/PromptEnhanceSettings.tsx
		/**
		* 设置 →「提示词优化」面板：魔法棒用哪个模型改写、是否参考会话上下文。
		*
		* 默认「跟随会话模型」——和宿主自身的其他辅助调用一致，用户不需要理解 provider 目录；
		* 想固定一个又快又便宜的模型专门做改写时，才填下面两栏。
		*/
		function PromptEnhanceSettings({ t, listProviders, listModels }) {
			const preferences = (0, react.useSyncExternalStore)(subscribeEnhance, getEnhanceSnapshot, getEnhanceSnapshot);
			const [providers, setProviders] = (0, react.useState)([]);
			const [models, setModels] = (0, react.useState)([]);
			const [status, setStatus] = (0, react.useState)(null);
			(0, react.useEffect)(() => {
				enhanceStore.load();
				try {
					setProviders(listProviders());
				} catch {
					setProviders([]);
				}
			}, [listProviders]);
			(0, react.useEffect)(() => {
				if (preferences.provider === "") {
					setModels([]);
					return;
				}
				try {
					setModels(listModels(preferences.provider));
				} catch {
					setModels([]);
				}
			}, [listModels, preferences.provider]);
			const save = (patch, okText) => {
				enhanceStore.save(patch).then((ok) => {
					setStatus(ok ? okText : t("settings.promptEnhance.saveFailed"));
					window.setTimeout(() => {
						setStatus(null);
					}, 2400);
				});
			};
			const followSession = preferences.provider === "" || preferences.model === "";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "dsh-bw-pe-section",
				"data-prompt-enhance-settings": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: PROMPT_ENHANCE_SETTINGS_CSS }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-bw-pe-description",
						children: t("settings.workspace.description")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "dsh-bw-pe-panel",
						"data-prompt-enhance-panel": true,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
								className: "dsh-bw-pe-panelHead",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: "dsh-bw-pe-panelTitle",
									children: t("settings.promptEnhance.title")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "dsh-bw-pe-panelDescription",
									children: t("settings.promptEnhance.description")
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-bw-pe-row",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
									className: "dsh-bw-pe-field",
									htmlFor: "dsh-prompt-enhance-enabled",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-bw-pe-fieldText",
										children: t("settings.promptEnhance.enabled")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-bw-pe-fieldHint",
										children: t("settings.promptEnhance.enabledHint")
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
									className: "dsh-bw-pe-switch",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										id: "dsh-prompt-enhance-enabled",
										type: "checkbox",
										checked: preferences.enabled,
										onChange: (event) => {
											save({ enabled: event.target.checked }, t("settings.promptEnhance.saved"));
										}
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: preferences.enabled ? t("settings.promptEnhance.on") : t("settings.promptEnhance.off") })]
								})]
							}),
							preferences.enabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								"data-prompt-enhance-options": true,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-bw-pe-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
											className: "dsh-bw-pe-field",
											htmlFor: "dsh-prompt-enhance-heart",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dsh-bw-pe-fieldText",
												children: t("settings.promptEnhance.heart")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dsh-bw-pe-fieldHint",
												children: t("settings.promptEnhance.heartHint")
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
											id: "dsh-prompt-enhance-heart",
											className: "dsh-bw-pe-select",
											value: preferences.heartMethod === "auto" ? HEART_METHOD_AUTO : preferences.heartMethod,
											onChange: (event) => {
												save({ heartMethod: event.target.value }, t("settings.promptEnhance.saved"));
											},
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: HEART_METHOD_AUTO,
												children: t("settings.promptEnhance.heartAuto")
											}), HEART_METHODS.map((method) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: method.id,
												children: method.title
											}, method.id))]
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-bw-pe-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
											className: "dsh-bw-pe-field",
											htmlFor: "dsh-prompt-enhance-follow",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dsh-bw-pe-fieldText",
												children: t("settings.promptEnhance.route")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dsh-bw-pe-fieldHint",
												children: t("settings.promptEnhance.routeHint")
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
											className: "dsh-bw-pe-switch",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
												id: "dsh-prompt-enhance-follow",
												type: "checkbox",
												checked: followSession,
												onChange: (event) => {
													if (event.target.checked) save({
														provider: "",
														model: ""
													}, t("settings.promptEnhance.saved"));
													else {
														const provider = providers[0]?.id ?? "";
														const model = provider === "" ? "" : listModels(provider)[0]?.id ?? "";
														save({
															provider,
															model
														}, t("settings.promptEnhance.saved"));
													}
												}
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("settings.promptEnhance.followSession") })]
										})]
									}),
									followSession ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-bw-pe-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
											className: "dsh-bw-pe-field",
											htmlFor: "dsh-prompt-enhance-provider",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dsh-bw-pe-fieldText",
												children: t("settings.promptEnhance.provider")
											})
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
											id: "dsh-prompt-enhance-provider",
											className: "dsh-bw-pe-select",
											value: preferences.provider,
											onChange: (event) => {
												const provider = event.target.value;
												const model = listModels(provider)[0]?.id ?? "";
												save({
													provider,
													model
												}, t("settings.promptEnhance.saved"));
											},
											children: providers.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: entry.id,
												children: entry.name ?? entry.id
											}, entry.id))
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-bw-pe-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
											className: "dsh-bw-pe-field",
											htmlFor: "dsh-prompt-enhance-model",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dsh-bw-pe-fieldText",
												children: t("settings.promptEnhance.model")
											})
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
											id: "dsh-prompt-enhance-model",
											className: "dsh-bw-pe-select",
											value: preferences.model,
											onChange: (event) => {
												save({ model: event.target.value }, t("settings.promptEnhance.saved"));
											},
											children: models.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: entry.id,
												children: entry.name ?? entry.id
											}, entry.id))
										})]
									})] }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-bw-pe-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
											className: "dsh-bw-pe-field",
											htmlFor: "dsh-prompt-enhance-context",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dsh-bw-pe-fieldText",
												children: t("settings.promptEnhance.context")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dsh-bw-pe-fieldHint",
												children: t("settings.promptEnhance.contextHint")
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
											className: "dsh-bw-pe-switch",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
												id: "dsh-prompt-enhance-context",
												type: "checkbox",
												checked: preferences.useContext,
												onChange: (event) => {
													save({ useContext: event.target.checked }, t("settings.promptEnhance.saved"));
												}
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: preferences.useContext ? t("settings.promptEnhance.on") : t("settings.promptEnhance.off") })]
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "dsh-bw-pe-hint",
										children: t("settings.promptEnhance.footnote")
									})
								]
							}) : null
						]
					}),
					status === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-bw-pe-status",
						role: "status",
						children: status
					})
				]
			});
		}
		//#endregion
		//#region src/client/prompt-enhance/index.ts
		/** 输入框槽位的文案命名空间。 */
		const INPUT_NS = "dsh-best-workspace.prompt-enhance";
		/** 设置页文案的命名空间。 */
		const SETTINGS_NS = "dsh-best-workspace.prompt-enhance.settings";
		/** 心法库弹窗的文案命名空间。 */
		const HEART_NS = "dsh-best-workspace.prompt-enhance.heart";
		const zh$2 = {
			"input.enhance.action": "优化提示词",
			"input.enhance.running": "正在优化提示词，点一下取消",
			"input.enhance.undo": "撤销这次优化",
			"input.enhance.undone": "已恢复优化前的草稿。",
			"input.enhance.busy": "消息正在发送，请稍后再优化。",
			"input.enhance.conflict": "草稿在优化期间被修改过，结果没有覆盖你的内容。",
			"input.enhance.failed": "提示词优化失败，草稿保持不变。",
			"input.enhance.pickHeart": "选择心法",
			"input.enhance.pickHeartHint": "打开心法库：挑一套心法、填条款摘要，或直接点魔法棒让它自动判定",
			"input.heart.library": "心法库",
			"input.heart.chip": "已用：{name}（{source}）",
			"input.heart.chipHint": "这次改写套用的心法，点击换一个",
			"input.heart.source.auto": "自动判定",
			"input.heart.source.explicit": "手动指定",
			"input.heart.source.preference": "跟随设置",
			"input.heart.selected": "已切换心法，下次改写生效。",
			"input.heart.filled": "已填入条款摘要",
			"input.heart.filledUndo": "撤销这次填入，恢复原来的草稿"
		};
		const en$2 = {
			"input.enhance.action": "Enhance prompt",
			"input.enhance.running": "Enhancing the prompt — click to cancel",
			"input.enhance.undo": "Undo this enhancement",
			"input.enhance.undone": "Restored the draft from before the enhancement.",
			"input.enhance.busy": "A message is being sent; try again in a moment.",
			"input.enhance.conflict": "The draft changed while enhancing, so the result was not applied.",
			"input.enhance.failed": "Prompt enhancement failed; the draft is unchanged.",
			"input.enhance.pickHeart": "Choose method",
			"input.enhance.pickHeartHint": "Open the method library to pick one, fill its snippet, or just hit the wand and let it decide",
			"input.heart.library": "Method library",
			"input.heart.chip": "Method: {name} ({source})",
			"input.heart.chipHint": "The method this rewrite used; click to change it",
			"input.heart.source.auto": "auto",
			"input.heart.source.explicit": "chosen",
			"input.heart.source.preference": "from settings",
			"input.heart.selected": "Method switched; it applies from the next rewrite.",
			"input.heart.filled": "Snippet filled in",
			"input.heart.filledUndo": "Undo the fill and restore the previous draft"
		};
		const heartZh = {
			"heart.dialog.title": "心法库",
			"heart.dialog.description": "这些心法来自土豆姐的提示词心法。选中一份后，改写会把它的条款一起交给模型；也可以只把条款摘要填进输入框。",
			"heart.dialog.close": "关闭",
			"heart.dialog.done": "完成",
			"heart.dialog.fill": "填入条款摘要",
			"heart.dialog.use": "用这份改写",
			"heart.current": "当前",
			"heart.section.snippet": "条款摘要（填入输入框时写的就是这一段）",
			"heart.section.rules": "注入改写的规则",
			"heart.rules.note": "下面是改写时追加给模型的规则，看到的和实际生效的是同一份。",
			"heart.auto.title": "自动判定",
			"heart.auto.summary": "每次按草稿内容自动挑一份心法，猜错可以在这里手动改。"
		};
		const heartEn = {
			"heart.dialog.title": "Method library",
			"heart.dialog.description": "These methods come from Poteto's prompting principles. A chosen method rides along with the rewrite; you can also fill only its snippet into the composer.",
			"heart.dialog.close": "Close",
			"heart.dialog.done": "Done",
			"heart.dialog.fill": "Fill the snippet",
			"heart.dialog.use": "Rewrite with this",
			"heart.current": "current",
			"heart.section.snippet": "Snippet (this is what filling the composer writes)",
			"heart.section.rules": "Rules injected into the rewrite",
			"heart.rules.note": "The rules below are what gets added for the model; what you read here is what runs.",
			"heart.auto.title": "Auto-detect",
			"heart.auto.summary": "Pick a method from the draft each time; correct it here when the guess is wrong."
		};
		const settingsZh = {
			"settings.workspace.description": "这里汇总当前工作区里由 DSH 工作区侧栏插件提供的功能开关。关闭某一项后，它在界面上的入口会一并隐藏。",
			"settings.workspace.title": "工作区设置",
			"settings.promptEnhance.title": "提示词优化",
			"settings.promptEnhance.description": "输入框左侧的魔法棒按钮会把当前草稿改写成一整段可直接执行的提示词，只改内容、不发送、不运行；点按钮旁的撤销箭头或按 Ctrl+Z 都能退回去。",
			"settings.promptEnhance.enabled": "显示提示词优化图标",
			"settings.promptEnhance.enabledHint": "在会话输入框的权限选择框后面显示魔法棒按钮。关闭后按钮隐藏，下面这些配置也不再出现。",
			"settings.promptEnhance.route": "用哪个模型改写",
			"settings.promptEnhance.routeHint": "默认跟随当前会话选中的模型。",
			"settings.promptEnhance.followSession": "跟随会话模型",
			"settings.promptEnhance.provider": "模型提供商",
			"settings.promptEnhance.model": "模型",
			"settings.promptEnhance.context": "参考会话上下文",
			"settings.promptEnhance.contextHint": "把本轮对话已经说定的目标与约束一起交给改写的模型，结果不会与你之前的决定冲突。",
			"settings.promptEnhance.heart": "默认心法",
			"settings.promptEnhance.heartHint": "改写时追加哪套心法条款。自动判定会按草稿内容挑，猜错了在输入框的「选择心法」里改。",
			"settings.promptEnhance.heartAuto": "自动判定（推荐）",
			"settings.promptEnhance.on": "已开启",
			"settings.promptEnhance.off": "已关闭",
			"settings.promptEnhance.saved": "已保存",
			"settings.promptEnhance.saveFailed": "保存失败，请稍后重试。",
			"settings.promptEnhance.footnote": "改写是一次真实的模型调用：想更快拿到结果，可以指定一个响应更快的模型。"
		};
		const settingsEn = {
			"settings.workspace.description": "This page collects the feature switches this workspace sidebar plugin contributes. Turning an item off also hides its entry points in the interface.",
			"settings.workspace.title": "Workspace settings",
			"settings.promptEnhance.title": "Prompt enhancement",
			"settings.promptEnhance.description": "The magic wand beside the composer rewrites the current draft into a complete, directly executable prompt. It only edits the text — it never sends or runs it — and the undo arrow (or Ctrl+Z) restores the original.",
			"settings.promptEnhance.enabled": "Show the prompt-enhancement icon",
			"settings.promptEnhance.enabledHint": "Show the magic wand after the permission picker in the composer toolbar. Turning it off hides the button and the settings below it.",
			"settings.promptEnhance.route": "Model used for rewriting",
			"settings.promptEnhance.routeHint": "By default this follows the model selected in the current session.",
			"settings.promptEnhance.followSession": "Follow the session model",
			"settings.promptEnhance.provider": "Provider",
			"settings.promptEnhance.model": "Model",
			"settings.promptEnhance.context": "Reference the conversation",
			"settings.promptEnhance.contextHint": "Pass the goals and constraints already settled in this conversation to the rewriting model, so the result cannot contradict them.",
			"settings.promptEnhance.heart": "Default method",
			"settings.promptEnhance.heartHint": "Which method rides along with every rewrite. Auto-detect reads the draft; correct a wrong guess from the composer chip.",
			"settings.promptEnhance.heartAuto": "Auto-detect (recommended)",
			"settings.promptEnhance.on": "On",
			"settings.promptEnhance.off": "Off",
			"settings.promptEnhance.saved": "Saved",
			"settings.promptEnhance.saveFailed": "Could not save; try again later.",
			"settings.promptEnhance.footnote": "Enhancing is a real model call: pick a faster model if you want quicker results."
		};
		/** 尝试注册一个槽位：宿主版本较早、声明被别的插件替换时静默跳过，而不是让整块注册抛错。 */
		function tryRegister(ctx, name, register) {
			try {
				ctx.slots.inject(name, (() => {
					register();
					return () => {};
				}));
				return true;
			} catch (error) {
				console.warn(`[dsh-best-workspace] 提示词优化跳过槽位 ${name}`, error);
				return false;
			}
		}
		/**
		* 拿到模型目录：输入框的模型选择器读的就是这一份。
		* 服务由 dsh-client-ui-model-selection 提供，名字是 `modelDirectories`。
		*/
		function modelDirectoryOf(ctx) {
			try {
				const directories = ctx.get?.("modelDirectories");
				return directories !== void 0 && typeof directories.directoryFor === "function" ? directories : void 0;
			} catch {
				return;
			}
		}
		/** 当前会话的模型目录（目录按会话创建，同一份数据驱动输入框的模型选择器）。 */
		function currentDirectory(ctx, sessionId) {
			try {
				const services = modelDirectoryOf(ctx);
				return services === void 0 ? void 0 : services.directoryFor(sessionId);
			} catch {
				return;
			}
		}
		/**
		* 设置页的下拉框数据：从模型目录读 provider / model。
		* 目录是宿主下发的当前可用路由，比 remote.llm 更贴近输入框实际能选的模型。
		*/
		function enhanceDirectory(ctx) {
			const snapshot = () => {
				try {
					const sessionId = ctx?.sessions?.current?.();
					if (typeof sessionId !== "string" || sessionId === "") return {};
					return currentDirectory(ctx, sessionId)?.store.getSnapshot() ?? {};
				} catch {
					return {};
				}
			};
			const listProviders = () => {
				return (snapshot().groups ?? []).map((group) => ({
					id: String(group?.id ?? ""),
					name: typeof group?.name === "string" ? group.name : void 0
				})).filter((entry) => entry.id !== "");
			};
			const listModels = (provider) => {
				const group = (snapshot().groups ?? []).find((candidate) => candidate?.id === provider);
				return Array.isArray(group?.models) ? group.models.map((model) => ({
					id: String(model?.id ?? ""),
					name: typeof model?.name === "string" ? model.name : void 0
				})).filter((entry) => entry.id !== "") : [];
			};
			return {
				listProviders,
				listModels
			};
		}
		/**
		* 当前会话实际会使用的路由：与输入框模型选择器同源。
		*
		* 模型选择器显示的优先是会话投影里的 `next`，没有就把目录里的默认路由当作当前值
		* （见 dsh-client-ui-model-selection 的 syncInputs）。这里照同样的规则取值，
		* 保证「跟随会话模型」和你在输入框里看到的是同一个模型。
		*/
		function resolveClientRoute(ctx, sessionId) {
			try {
				const projected = (ctx.sessions?.binding?.(sessionId))?.session?.projections?.faceOf?.("modelSelection")?.getSnapshot?.();
				const services = modelDirectoryOf(ctx);
				const directory = services === void 0 ? void 0 : services.directoryFor(sessionId);
				const current = directory === void 0 ? null : directory.store.getSnapshot().current;
				for (const candidate of [
					projected?.next,
					current,
					projected?.lastUsed
				]) {
					const provider = candidate?.provider;
					const model = candidate?.model;
					if (typeof provider === "string" && provider !== "" && typeof model === "string" && model !== "") return {
						provider,
						model
					};
				}
			} catch {}
		}
		/** 注册魔法棒按钮与设置页。 */
		function registerPromptEnhance(ctx) {
			const locale = ctx.locale;
			ctx.effect(() => locale.register(INPUT_NS, {
				zh: zh$2,
				en: en$2
			}), "dsh-best-workspace: prompt-enhance copy");
			ctx.effect(() => locale.register(HEART_NS, {
				zh: heartZh,
				en: heartEn
			}), "dsh-best-workspace: prompt-enhance heart copy");
			ctx.effect(() => locale.register(SETTINGS_NS, {
				zh: settingsZh,
				en: settingsEn
			}), "dsh-best-workspace: prompt-enhance settings copy");
			const tInput = locale.bind(INPUT_NS);
			const tHeart = locale.bind(HEART_NS);
			const tSettings = locale.bind(SETTINGS_NS);
			primeEnhancePreferences();
			tryRegister(ctx, "conversation.input.left", () => ctx.slots.register({
				name: "conversation.input.left",
				id: "dsh-best-workspace-prompt-enhance",
				locale: INPUT_NS,
				inject: (sessionId) => ({
					...createEnhanceInjected(ctx, sessionId),
					route: resolveClientRoute(ctx, sessionId),
					t: ((key) => {
						return key.startsWith("heart.") ? tHeart(key) : tInput(key);
					})
				})
			}, EnhanceButton));
			const directory = enhanceDirectory(ctx);
			tryRegister(ctx, "settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "dsh-best-workspace-prompt-enhance",
				order: 60,
				label: () => tSettings("settings.workspace.title"),
				locale: SETTINGS_NS,
				inject: () => ({
					t: tSettings,
					listProviders: directory.listProviders,
					listModels: directory.listModels
				})
			}, PromptEnhanceSettings));
		}
		//#endregion
		//#region src/client/sidebar/open-in-app.ts
		/**
		* 「在应用中打开」——侧栏里唯一的宿主调用实现。
		*
		* 参照 dsh web 的 `@deepseek-ai/dsh-client-ui-open-in-app`：它的「在应用中打开」
		* 本质上是对宿主两条公开端点的调用，而不是某个菜单组件内部的行为：
		*   - `open-in-app/apps`：GET，返回本机可用的应用 id（按宿主菜单顺序）；
		*   - `open-in-app/open`：POST `{ app, path }`，让宿主用该应用打开这个目录。
		* 侧栏直接复用这两条端点，入参是项目路径，不重写任何打开逻辑。
		*
		* 文案复用参照插件已经注册的 `open-in-app` 命名空间（应用名、「在应用中打开」、
		* 「无法打开」），避免同一句话在仓库里出现第二份翻译。
		*/
		/** 宿主公开端点（与 `@deepseek-ai/dsh-host-open-in-app/shared` 的常量逐字一致）。 */
		const APPS_ROUTE = "open-in-app/apps";
		const OPEN_ROUTE = "open-in-app/open";
		/** 每个应用 id 的 PNG 图标端点（宿主从应用包里抽出来的真实图标）。 */
		const ICON_PREFIX = "open-in-app/icon";
		/** 某个应用的图标 URL。 */
		function openInAppIconUrl(appId) {
			return `${ICON_PREFIX}/${appId}`;
		}
		/** 参照插件注册文案的命名空间。 */
		const OPEN_IN_APP_NS = "open-in-app";
		/** 应用 id → 文案键。与参照实现的 `APP_LABEL_KEY` 对齐；不在此表里的 id 不显示。 */
		const APP_LABEL_KEYS = {
			finder: "app.finder",
			explorer: "app.explorer",
			filemanager: "app.filemanager",
			cursor: "app.cursor",
			vscode: "app.vscode",
			vscodeinsiders: "app.vscodeinsiders",
			windsurf: "app.windsurf",
			zed: "app.zed",
			sublimetext: "app.sublimetext",
			xcode: "app.xcode",
			androidstudio: "app.androidstudio",
			intellij: "app.intellij",
			pycharm: "app.pycharm",
			webstorm: "app.webstorm",
			phpstorm: "app.phpstorm",
			goland: "app.goland",
			rider: "app.rider",
			rustrover: "app.rustrover",
			fork: "app.fork",
			sourcetree: "app.sourcetree",
			github: "app.github",
			tower: "app.tower",
			gitkraken: "app.gitkraken",
			smartgit: "app.smartgit",
			sublimemerge: "app.sublimemerge",
			ghostty: "app.ghostty",
			warp: "app.warp",
			iterm: "app.iterm",
			kitty: "app.kitty",
			terminal: "app.terminal",
			windowsterminal: "app.windowsterminal",
			gitbash: "app.gitbash",
			gnometerminal: "app.gnometerminal",
			konsole: "app.konsole"
		};
		/**
		* 构造项目菜单里的「在应用中打开」子菜单。
		*
		* 形状与参照实现一致：一项「在应用中打开」（图标＝参照插件给这类动作用的上升箭头），
		* 下面挂本机可用的应用，每个应用带它自己的真实图标（宿主 `open-in-app/icon/<id>`，
		* 与中间面板同一个来源）；图标加载失败时回退成同一个上升箭头，不会出现空图标列。
		* 没有路径或没有可用应用时整项不出现，与参照实现返回空数组一致。
		*
		* @param target - 项目路径、应用目录与文案来源。
		* @param actionIcon - 「在应用中打开」这一项自己的图标。
		* @param applicationIcon - 每个应用图标；由调用方决定用 img 还是回退字形。
		* @param onLaunch - 点击某个应用时的回调（由调用方负责真正发请求）。
		* @returns 菜单项数组；不满足显示条件时返回空数组。
		*/
		function buildOpenInAppMenuItem(target, actionIcon, applicationIcon, onLaunch) {
			const path = target.path;
			if (path === void 0 || path === "") return [];
			const applications = target.apps.filter((appId) => APP_LABEL_KEYS[appId] !== void 0);
			if (applications.length === 0) return [];
			const children = applications.map((appId) => ({
				id: `openWith:${appId}`,
				label: target.label(appId),
				icon: applicationIcon(appId),
				disabled: target.busy
			}));
			return [{
				id: "openWith",
				label: target.t("menu.openIn"),
				disabled: target.busy,
				submenu: children,
				...actionIcon === void 0 ? {} : { icon: actionIcon() }
			}];
		}
		/** 解析子菜单项 id（`openWith:appId`），用于把点击转成一次打开。 */
		function parseOpenInAppActionId(id) {
			if (!id.startsWith("openWith:")) return void 0;
			const appId = id.slice(9);
			return appId === "" ? void 0 : appId;
		}
		function createOpenInAppTransport() {
			let pending;
			const loadApps = () => {
				pending ??= (async () => {
					try {
						const response = await fetch(APPS_ROUTE, {
							headers: { accept: "application/json" },
							credentials: "same-origin",
							cache: "no-store"
						});
						if (!response.ok) return [];
						const payload = await response.json();
						return Array.isArray(payload?.apps) ? payload.apps.filter((id) => typeof id === "string") : [];
					} catch {
						return [];
					}
				})();
				return pending;
			};
			const launch = async (appId, path) => {
				try {
					return (await fetch(OPEN_ROUTE, {
						method: "POST",
						credentials: "same-origin",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({
							app: appId,
							path
						})
					})).ok;
				} catch {
					return false;
				}
			};
			return {
				loadApps,
				launch
			};
		}
		function createOpenInAppHandle() {
			const transport = createOpenInAppTransport();
			let apps = [];
			return {
				...transport,
				apps: () => apps,
				loadApps: transport.loadApps,
				refresh: async () => {
					apps = await transport.loadApps();
				}
			};
		}
		/** 应用 id 对应的文案键；不在参照实现的应用表里时返回 undefined（不展示）。 */
		function openInAppLabelKey(appId) {
			return APP_LABEL_KEYS[appId];
		}
		//#endregion
		//#region src/client/queue/queue-order.ts
		/** 这条消息是否带附件（图片/文件任一块即可）。 */
		function hasAttachment(row) {
			return row.content.some((block) => block.type === "image" || block.type === "file");
		}
		/** 取出一条消息的完整文本（重发用）。 */
		function textOf(row) {
			return row.content.map((block) => block.text).filter((value) => typeof value === "string").join("");
		}
		/** 提取纯文本预览。 */
		function previewOf(row, limit = 60) {
			const text = textOf(row).replace(/\s+/gu, " ").trim();
			if (text === "") return "";
			return text.length > limit ? text.slice(0, limit) + "…" : text;
		}
		/**
		* 判断某一行能否「移到末尾」。
		* @param rows - 当前队列（顺序即发送顺序）。
		* @param index - 被操作行在队列中的下标。
		* @param options.locked - 面板是否正忙。
		*/
		function evaluateToEnd(rows, index, options) {
			if (options.locked) return {
				movable: false,
				reason: "busy"
			};
			const row = rows[index];
			if (row === void 0) return {
				movable: false,
				reason: "busy"
			};
			if (index === rows.length - 1) return {
				movable: false,
				reason: "last"
			};
			if (hasAttachment(row)) return {
				movable: false,
				reason: "attachment"
			};
			return { movable: true };
		}
		/**
		* 把一条排队消息移到队尾。
		*
		* 这条消息会换新 id、发送时间刷新——这是「移除后重发」的必然结果，不是缺陷。
		* @param api - 移除与入队能力。
		* @param rows - 操作前的完整队列。
		* @param index - 被操作行下标。
		* @returns 结果；失败时若已移除，会把内容补回队尾并如实返回 restored。
		*/
		async function moveQueuedRowToEnd(api, rows, index) {
			const verdict = evaluateToEnd(rows, index, { locked: false });
			if (!verdict.movable) return {
				kind: "refused",
				reason: verdict.reason
			};
			const row = rows[index];
			const text = textOf(row);
			if (!await api.remove(row.id)) return {
				kind: "failed",
				stage: "remove",
				restored: true
			};
			if (await api.enqueue(text)) return { kind: "moved" };
			return {
				kind: "failed",
				stage: "enqueue",
				restored: await api.enqueue(text)
			};
		}
		//#endregion
		//#region src/client/queue/styles.ts
		/**
		* 「排队顺序」面板的样式：与插件其余部分同一套做法（内联 <style>、`dsh-bw-` 前缀、
		* 颜色全部取宿主主题令牌），保证浅色 / 深色自动跟随，也不会和宿主的队列面板抢视觉。
		*/
		const QUEUE_ORDER_CSS = `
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
`;
		//#endregion
		//#region src/client/queue/QueueOrderPanel.tsx
		/**
		* 「排队顺序」面板：把排队中的消息**移到末尾**。
		*
		* 挂载在 `conversation.input.dock`（与输入历史条目并列），不改宿主 DOM；
		* 数据读会话的 `inbox` 投影，操作走宿主的 `updateQueue(remove)` + `prompt('queue')`。
		*
		* 只提供「移到末尾」而不做上移/下移：宿主没有重排动作，追加永远落在队尾，
		* 相邻交换在语义上不成立（会变成双双挪到末尾）。原因见 ./queue-order.ts 顶部说明。
		*
		* 宿主的队列面板仍负责编辑 / 删除 / 插话，这里只负责顺序，职责不重叠。
		*/
		/** 轮询周期：宿主投影变化不会直接通知 dock，按节奏读快照即可。 */
		const POLL_MS = 600;
		function QueueOrderPanel({ t, readRows, remove, enqueue, notify }) {
			const [rows, setRows] = (0, react.useState)(() => readRows());
			const [expanded, setExpanded] = (0, react.useState)(false);
			const [busy, setBusy] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				const sync = () => {
					const next = readRows();
					setRows((current) => sameRows(current, next) ? current : next);
				};
				sync();
				const timer = window.setInterval(sync, POLL_MS);
				return () => {
					window.clearInterval(timer);
				};
			}, [readRows]);
			const reasonText = (0, react.useCallback)((reason) => {
				switch (reason) {
					case "last": return t("queueOrder.last");
					case "attachment": return t("queueOrder.attachment");
					default: return t("queueOrder.busy");
				}
			}, [t]);
			const move = (0, react.useCallback)((index) => {
				if (busy) return;
				const verdict = evaluateToEnd(rows, index, { locked: busy });
				if (!verdict.movable) {
					notify("info", reasonText(verdict.reason));
					return;
				}
				setBusy(true);
				moveQueuedRowToEnd({
					remove,
					enqueue
				}, rows, index).then((outcome) => {
					if (outcome.kind === "moved") {
						notify("info", t("queueOrder.moved"));
						return;
					}
					if (outcome.kind === "refused") {
						notify("info", reasonText(outcome.reason));
						return;
					}
					if (outcome.stage === "remove") {
						notify("error", t("queueOrder.removeFailed"));
						return;
					}
					notify("error", outcome.restored ? t("queueOrder.failed") : t("queueOrder.failedUnrestored"));
				}, () => {
					notify("error", t("queueOrder.failedUnrestored"));
				}).then(() => {
					setBusy(false);
				});
			}, [
				busy,
				enqueue,
				notify,
				reasonText,
				remove,
				rows,
				t
			]);
			if (rows.length < 2) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-bw-qo",
				"data-queue-order": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: QUEUE_ORDER_CSS }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "dsh-bw-qo-head",
						"aria-expanded": expanded,
						onClick: () => {
							setExpanded((value) => !value);
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "dsh-bw-qo-title",
							children: [
								t("queueOrder.title"),
								"（",
								rows.length,
								"）"
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: `dsh-bw-qo-chevron${expanded ? " dsh-bw-qo-open" : ""}`,
							"aria-hidden": true,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
								viewBox: "0 0 16 16",
								width: "12",
								height: "12",
								fill: "none",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
									d: "M4 6l4 4 4-4",
									stroke: "currentColor",
									strokeWidth: "1.4",
									strokeLinecap: "round",
									strokeLinejoin: "round"
								})
							})
						})]
					}),
					expanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", {
						className: "dsh-bw-qo-list",
						children: rows.map((row, index) => {
							const verdict = evaluateToEnd(rows, index, { locked: busy });
							const last = index === rows.length - 1;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
								className: "dsh-bw-qo-row",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-bw-qo-index",
										"aria-hidden": true,
										children: index + 1
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-bw-qo-preview",
										children: previewOf(row) || t("queueOrder.noText")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-bw-qo-actions",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dsh-bw-qo-btn",
											"aria-label": t("queueOrder.toEnd"),
											title: verdict.movable ? t("queueOrder.toEnd") : reasonText(verdict.reason),
											disabled: busy || !verdict.movable,
											hidden: last,
											onClick: () => {
												move(index);
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
												viewBox: "0 0 16 16",
												width: "14",
												height: "14",
												fill: "none",
												"aria-hidden": true,
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
													d: "M8 3v8.2M4.6 8.2 8 11.6l3.4-3.4M3.2 13.4h9.6",
													stroke: "currentColor",
													strokeWidth: "1.5",
													strokeLinecap: "round",
													strokeLinejoin: "round"
												})
											})
										})
									})
								]
							}, row.id);
						})
					}) : null
				]
			});
		}
		/** 比较两批队列行是否等价（id 与顺序一致即视为没变）。 */
		function sameRows(a, b) {
			if (a.length !== b.length) return false;
			for (let index = 0; index < a.length; index += 1) if (a[index]?.id !== b[index]?.id) return false;
			return true;
		}
		/**
		* 把宿主 ctx 收敛成面板需要的业务面。
		*
		* `conversation.updateQueue` 是**会话作用域**的方法（内部用 `scopedSession()` 找当前会话），
		* 必须从 `sessions.scope(sessionId)` 拿到的 actx 上取，根 ctx 上调用会抛「no scope」。
		*/
		function createQueueOrderInjected(ctx, sessionId) {
			const binding = ctx.sessions?.binding?.(sessionId);
			const scope = ctx.sessions?.scope?.(sessionId);
			const readRows = () => {
				try {
					const inbox = binding?.session?.projections?.faceOf?.("inbox")?.getSnapshot?.();
					return Array.isArray(inbox?.["next-turn"]) ? inbox["next-turn"] : [];
				} catch {
					return [];
				}
			};
			const remove = async (itemId) => {
				try {
					const conversation = scope?.get?.("conversation") ?? ctx.conversation;
					if (typeof conversation?.updateQueue !== "function") return false;
					await conversation.updateQueue(itemId, { kind: "remove" });
					return true;
				} catch {
					return false;
				}
			};
			const enqueue = async (text) => {
				try {
					if (typeof binding?.session?.prompt !== "function") return false;
					return (await binding.session.prompt([{
						type: "text",
						text
					}], "queue"))?.ok !== false;
				} catch {
					return false;
				}
			};
			return {
				readRows,
				remove,
				enqueue,
				notify: (level, text) => {
					try {
						((scope?.get?.("conversation") ?? ctx.conversation)?.input.for(binding.ctx)).notify(level, text);
					} catch {}
				}
			};
		}
		//#endregion
		//#region src/client/directory-picker/styles.ts
		/**
		* 目录选择器的样式（纯字符串常量的 CSS 文本），类名前缀 dsh-bw-dp-。
		*
		* 为什么不写 module.css：本插件产物是单文件 client.js，DSH 的 __ModuleLoader__
		* 只加载 JS，不会去取单独的 CSS 文件，类名会全部失效。宿主自己的 browse 面也是把
		* 样式内联成 <style>，这里照做（见 PointerDialog 里的 <style>）。
		*
		* 颜色 / 圆角 / 字号全部取宿主主题令牌，浅色深色自动跟随。
		*/
		const PICKER_CSS = `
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
`;
		/** 样式表对应的类名表，组件里按名取用。 */
		const pickerClass = {
			dialog: "dsh-bw-dp-dialog",
			editorScope: "dsh-bw-dp-editorScope",
			header: "dsh-bw-dp-header",
			title: "dsh-bw-dp-title",
			crumbBar: "dsh-bw-dp-crumbBar",
			crumbTrail: "dsh-bw-dp-crumbTrail",
			crumbSeat: "dsh-bw-dp-crumbSeat",
			crumb: "dsh-bw-dp-crumb",
			crumbChevron: "dsh-bw-dp-crumbChevron",
			crumbEditZone: "dsh-bw-dp-crumbEditZone",
			crumbEditGlyph: "dsh-bw-dp-crumbEditGlyph",
			pathInput: "dsh-bw-dp-pathInput",
			content: "dsh-bw-dp-content",
			millerRow: "dsh-bw-dp-millerRow",
			column: "dsh-bw-dp-column",
			divider: "dsh-bw-dp-divider",
			rowSeat: "dsh-bw-dp-rowSeat",
			row: "dsh-bw-dp-row",
			rowSelected: "dsh-bw-dp-rowSelected",
			rowIcon: "dsh-bw-dp-rowIcon",
			rowIconSelected: "dsh-bw-dp-rowIconSelected",
			rowName: "dsh-bw-dp-rowName",
			rowChevron: "dsh-bw-dp-rowChevron",
			status: "dsh-bw-dp-status",
			error: "dsh-bw-dp-error",
			loadingFloat: "dsh-bw-dp-loadingFloat",
			spinner: "dsh-bw-dp-spinner",
			footerBar: "dsh-bw-dp-footerBar",
			toggle: "dsh-bw-dp-toggle",
			toggleActive: "dsh-bw-dp-toggleActive",
			footerGap: "dsh-bw-dp-footerGap",
			footerAction: "dsh-bw-dp-footerAction",
			createDialog: "dsh-bw-dp-createDialog",
			createBody: "dsh-bw-dp-createBody",
			createTitle: "dsh-bw-dp-createTitle",
			createIn: "dsh-bw-dp-createIn",
			createInput: "dsh-bw-dp-createInput",
			createActions: "dsh-bw-dp-createActions"
		};
		//#endregion
		//#region src/client/directory-picker/DirectoryBrowser.tsx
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
		const SLOW_SCAN_DELAY_MS = 300;
		const PARENT_LEG_WAIT_MS = 200;
		const DRAFT_PREVIEW_DEBOUNCE_MS = 250;
		function failureText(reason) {
			if (reason !== null && typeof reason === "object" && "rpcError" in reason) {
				const rpc = reason.rpcError;
				if (rpc !== null && typeof rpc === "object" && typeof rpc.message === "string") return rpc.message;
			}
			return reason instanceof Error ? reason.message : String(reason);
		}
		function displayCrumbs(listing, homeLabel) {
			const home = listing.home;
			const index = home === void 0 ? -1 : listing.crumbs.findIndex((crumb) => crumb.path === home);
			if (home === void 0 || index === -1) return listing.crumbs;
			return [{
				name: homeLabel,
				path: home,
				hidden: false
			}, ...listing.crumbs.slice(index + 1)];
		}
		function separatorOf(listing) {
			return (listing.home ?? listing.crumbs[0]?.path ?? listing.path).includes("\\") ? "\\" : "/";
		}
		function levelDirectory(listing) {
			const sep = separatorOf(listing);
			return listing.path.endsWith(sep) ? listing.path : listing.path + sep;
		}
		function draftDirectory(listing, draft) {
			const cut = separatorOf(listing) === "\\" ? Math.max(draft.lastIndexOf("\\"), draft.lastIndexOf("/")) : draft.lastIndexOf("/");
			return cut === -1 ? null : draft.slice(0, cut + 1);
		}
		function readDraft(listing, draft, scanned) {
			const directory = draftDirectory(listing, draft);
			if (directory === null) return {
				directory: null,
				tail: null
			};
			return {
				directory,
				tail: directory === levelDirectory(listing) || scanned !== null && scanned.directory === directory && scanned.landed === listing.path ? draft.slice(directory.length) : null
			};
		}
		function visibleEntries(entries, selectedPath, showHidden, filterPrefix) {
			const needle = filterPrefix === null ? "" : filterPrefix.toLowerCase();
			const displayable = (entry) => showHidden || !entry.hidden || needle.startsWith(".");
			const matches = (entry) => displayable(entry) && entry.name.toLowerCase().startsWith(needle);
			const narrowing = needle !== "" && entries.some(matches);
			return entries.filter((entry) => {
				if (entry.path === selectedPath) return true;
				if (narrowing) return matches(entry);
				return showHidden || !entry.hidden;
			});
		}
		function LevelColumn({ entries, selectedPath, busy, onPick, showHidden, filterPrefix, pathEditing }) {
			const visible = visibleEntries(entries, selectedPath, showHidden, filterPrefix);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: pickerClass.column,
				role: "list",
				children: visible.map((entry) => {
					const selected = entry.path === selectedPath;
					return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						role: "listitem",
						className: pickerClass.rowSeat,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-current": selected || void 0,
							className: selected ? pickerClass.row + " " + pickerClass.rowSelected : pickerClass.row,
							disabled: busy,
							onMouseDown: pathEditing ? (event) => {
								event.preventDefault();
							} : void 0,
							onClick: () => {
								onPick(entry);
							},
							children: [
								selected ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconFolderOpenRegular, {
									size: 16,
									className: pickerClass.rowIconSelected
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconFolderCloseRegular, {
									size: 16,
									className: pickerClass.rowIcon
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: pickerClass.rowName,
									children: entry.name
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutlineRegular, {
									size: 12,
									className: pickerClass.rowChevron
								})
							]
						})
					}, entry.path);
				})
			});
		}
		function DirectoryBrowser({ open, busy, directory, create, labels, onOpen, onClose }) {
			const [parent, setParent] = (0, react.useState)(null);
			const [selected, setSelected] = (0, react.useState)(null);
			const [child, setChild] = (0, react.useState)(null);
			const [loading, setLoading] = (0, react.useState)(false);
			const [slowScan, setSlowScan] = (0, react.useState)(false);
			const [scanWindow, setScanWindow] = (0, react.useState)(0);
			const [error, setError] = (0, react.useState)(null);
			const [pathDraft, setPathDraft] = (0, react.useState)(null);
			const [showHidden, setShowHidden] = (0, react.useState)(false);
			const [folderDraft, setFolderDraft] = (0, react.useState)(null);
			const [creatingFolder, setCreatingFolder] = (0, react.useState)(false);
			const [createError, setCreateError] = (0, react.useState)(null);
			const requestSeq = (0, react.useRef)(0);
			const scanController = (0, react.useRef)(null);
			const openGeneration = (0, react.useRef)(0);
			const crumbTrailRef = (0, react.useRef)(null);
			const millerRowRef = (0, react.useRef)(null);
			const pathInputRef = (0, react.useRef)(null);
			const editZoneRef = (0, react.useRef)(null);
			const composingRef = (0, react.useRef)(false);
			const previewSuspended = (0, react.useRef)(false);
			const viewRef = (0, react.useRef)({
				parent: null,
				child: null
			});
			const scanned = (0, react.useRef)(null);
			const refocusPathInput = (0, react.useRef)(false);
			const refocusPick = (0, react.useRef)(false);
			const refocusEditZone = (0, react.useRef)(false);
			const listDirectory = directory.listDirectory;
			const compositionGuard = {
				onCompositionStart: () => {
					composingRef.current = true;
				},
				onCompositionEnd: () => {
					composingRef.current = false;
				}
			};
			(0, react.useEffect)(() => () => {
				requestSeq.current += 1;
				openGeneration.current += 1;
				scanController.current?.abort();
			}, []);
			(0, react.useEffect)(() => {
				viewRef.current = {
					parent,
					child
				};
			}, [parent, child]);
			const supersede = (0, react.useCallback)(() => {
				scanController.current?.abort();
				scanController.current = null;
				requestSeq.current += 1;
				return requestSeq.current;
			}, []);
			const restartSlowScanWindow = (0, react.useCallback)(() => {
				setSlowScan(false);
				setScanWindow((value) => value + 1);
			}, []);
			const launchListing = (0, react.useCallback)((path) => {
				const seq = supersede();
				const controller = new AbortController();
				scanController.current = controller;
				restartSlowScanWindow();
				return {
					seq,
					scan: listDirectory(path, controller.signal)
				};
			}, [
				supersede,
				restartSlowScanWindow,
				listDirectory
			]);
			const continueScan = (0, react.useCallback)((path) => {
				const controller = new AbortController();
				scanController.current = controller;
				restartSlowScanWindow();
				return listDirectory(path, controller.signal);
			}, [restartSlowScanWindow, listDirectory]);
			/**
			* 落到某个目录：先列它自己的子级，再补列「父级目录」并把自己放回父列里选中，
			* 这样两列视图在任意入口都能还原（与官方 browse 面的做法一致）。
			*/
			const land = (0, react.useCallback)((path, options) => {
				const { seq, scan } = launchListing(path);
				setLoading(true);
				if (options.announce) setError(null);
				const settle = () => {
					setLoading(false);
					if (options.closeEditor) {
						setPathDraft(null);
						return;
					}
					setError(null);
					refocusPathInput.current = true;
				};
				scan.then((target) => {
					if (seq !== requestSeq.current) return;
					if (!options.closeEditor && path !== void 0) scanned.current = {
						directory: path,
						landed: target.path
					};
					let landed = false;
					const landSingle = () => {
						if (landed || seq !== requestSeq.current) return;
						landed = true;
						setParent(target);
						setSelected(null);
						setChild(null);
						settle();
					};
					if (displayCrumbs(target, "").length < 2) {
						landSingle();
						return;
					}
					const parentCrumb = target.crumbs.at(-2);
					if (parentCrumb === void 0) {
						landSingle();
						return;
					}
					continueScan(parentCrumb.path).then((parentLevel) => {
						if (seq !== requestSeq.current) return;
						const sep = separatorOf(parentLevel);
						const fold = (value) => sep === "\\" ? value.toLowerCase() : value;
						const match = parentLevel.entries.find((entry) => fold(entry.path) === fold(target.path));
						if (match === void 0) {
							landSingle();
							return;
						}
						landed = true;
						setParent(parentLevel);
						setSelected(match);
						setChild(target);
						settle();
					}, () => {
						landSingle();
					});
					if (options.closeEditor) window.setTimeout(landSingle, PARENT_LEG_WAIT_MS);
				}, (reason) => {
					if (seq !== requestSeq.current) return;
					setLoading(false);
					if (options.announce) setError(failureText(reason));
				});
			}, [launchListing, continueScan]);
			const navigate = (0, react.useCallback)((path) => {
				land(path, {
					closeEditor: true,
					announce: true
				});
			}, [land]);
			const previewDraftLevel = (0, react.useCallback)((dir) => {
				land(dir, {
					closeEditor: false,
					announce: false
				});
			}, [land]);
			/** 选中父列中的一项，并把它的子级加载到右列。 */
			const select = (0, react.useCallback)((entry) => {
				const { seq, scan } = launchListing(entry.path);
				if (pathDraft !== null) refocusPick.current = true;
				setPathDraft(null);
				setSelected(entry);
				setChild(null);
				setLoading(true);
				setError(null);
				scan.then((next) => {
					if (seq !== requestSeq.current) return;
					setChild(next);
					setLoading(false);
				}, (reason) => {
					if (seq !== requestSeq.current) return;
					setLoading(false);
					setError(failureText(reason));
					setSelected(null);
					refocusEditZone.current = true;
				});
			}, [launchListing, pathDraft]);
			const cancelPathEdit = (0, react.useCallback)(() => {
				supersede();
				setLoading(false);
				setPathDraft(null);
				setError(null);
				if (child === null) setSelected(null);
				if (parent === null) navigate(void 0);
			}, [
				supersede,
				child,
				parent,
				navigate
			]);
			/** 点子级某一项：当前子级升为父级，选中项成为它自己的子级列表。 */
			const advance = (0, react.useCallback)((entry) => {
				if (child === null) return;
				setParent(child);
				select(entry);
			}, [child, select]);
			(0, react.useEffect)(() => {
				openGeneration.current += 1;
				if (open) {
					setParent(null);
					setSelected(null);
					setChild(null);
					setCreatingFolder(false);
					setShowHidden(false);
					navigate(void 0);
					return;
				}
				supersede();
				setLoading(false);
				setError(null);
				setPathDraft(null);
				setFolderDraft(null);
				setCreateError(null);
				refocusPick.current = false;
				refocusEditZone.current = false;
			}, [
				open,
				navigate,
				supersede
			]);
			(0, react.useEffect)(() => {
				if (!loading) {
					setSlowScan(false);
					return;
				}
				const timer = window.setTimeout(() => {
					setSlowScan(true);
				}, SLOW_SCAN_DELAY_MS);
				return () => {
					window.clearTimeout(timer);
				};
			}, [loading, scanWindow]);
			(0, react.useEffect)(() => {
				if (pathDraft === null) return;
				const timer = window.setTimeout(() => {
					if (previewSuspended.current) return;
					const current = viewRef.current.child ?? viewRef.current.parent;
					if (current === null) return;
					const { directory, tail } = readDraft(current, pathDraft, scanned.current);
					if (directory === null || tail !== null) return;
					previewDraftLevel(directory);
				}, DRAFT_PREVIEW_DEBOUNCE_MS);
				return () => {
					window.clearTimeout(timer);
				};
			}, [pathDraft, previewDraftLevel]);
			const crumbSource = child ?? parent;
			const typedPrefix = crumbSource === null || pathDraft === null ? null : readDraft(crumbSource, pathDraft, scanned.current).tail;
			const crumbs = crumbSource === null ? [] : displayCrumbs(crumbSource, labels.home);
			const crumbTail = crumbs.at(-1)?.path;
			/** 目录切换期间标记：列在加载时把正文变淡，而不是整块留白。 */
			const loadingBusy = loading && parent !== null;
			(0, react.useEffect)(() => {
				const trail = crumbTrailRef.current;
				if (trail !== null) trail.scrollLeft = trail.scrollWidth;
			}, [crumbTail]);
			const childPath = child?.path;
			(0, react.useEffect)(() => {
				const row = millerRowRef.current;
				if (row !== null && childPath !== void 0) row.scrollLeft = row.scrollWidth;
			}, [childPath]);
			(0, react.useEffect)(() => {
				if (refocusPathInput.current) {
					refocusPathInput.current = false;
					if (document.activeElement === document.body) pathInputRef.current?.focus();
				}
				if (pathDraft !== null) return;
				if (refocusPick.current) {
					refocusPick.current = false;
					refocusEditZone.current = false;
					const host = millerRowRef.current;
					if (host === null) return;
					const row = host.querySelector("button[aria-current=\"true\"]");
					if (row === null) return;
					row.focus();
					return;
				}
				if (refocusEditZone.current) {
					refocusEditZone.current = false;
					if (document.activeElement !== document.body) return;
					editZoneRef.current?.focus();
				}
			});
			const targetPath = selected?.path ?? parent?.path ?? null;
			const openTarget = (0, react.useCallback)(() => {
				if (targetPath === null) return;
				onOpen(targetPath);
			}, [onOpen, targetPath]);
			const targetName = selected?.name ?? (parent === null ? "" : displayCrumbs(parent, labels.home).at(-1)?.name ?? parent.path);
			const confirmCreate = (0, react.useCallback)(() => {
				if (targetPath === null || folderDraft === null || creatingFolder || create === void 0) return;
				const name = folderDraft;
				if (name.trim() === "") return;
				setCreatingFolder(true);
				setCreateError(null);
				const generation = openGeneration.current;
				create.directory(targetPath, name).then((createdPath) => {
					if (generation !== openGeneration.current) return;
					setCreatingFolder(false);
					setFolderDraft(null);
					const { seq, scan } = launchListing(targetPath);
					setLoading(true);
					setError(null);
					scan.then((level) => {
						if (seq !== requestSeq.current) return;
						setParent(level);
						setLoading(false);
						select({
							name,
							path: createdPath,
							hidden: false
						});
					}, (reason) => {
						if (seq !== requestSeq.current) return;
						setLoading(false);
						setError(failureText(reason));
					});
				}, (reason) => {
					if (generation !== openGeneration.current) return;
					setCreatingFolder(false);
					setCreateError(failureText(reason));
				});
			}, [
				create,
				creatingFolder,
				folderDraft,
				launchListing,
				select,
				targetPath
			]);
			const dismissFlow = (0, react.useCallback)(() => {
				if (folderDraft === null && !busy) onClose();
			}, [
				busy,
				folderDraft,
				onClose
			]);
			const twoPane = selected !== null;
			const parentInert = Boolean(busy) || folderDraft !== null;
			const draftPending = pathDraft !== null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
				open,
				onClose: dismissFlow,
				title: labels.title,
				className: pickerClass.dialog,
				headless: true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: PICKER_CSS }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: pickerClass.editorScope,
						onKeyDown: (event) => {
							if (event.key !== "Escape" || pathDraft === null) return;
							event.stopPropagation();
							refocusEditZone.current = document.activeElement === pathInputRef.current;
							cancelPathEdit();
						},
						onBlur: (event) => {
							if (pathDraft === null) return;
							if (!document.hasFocus()) return;
							const card = event.currentTarget.closest("[role=\"dialog\"]");
							if (card === null) return;
							if (card.contains(event.relatedTarget)) return;
							refocusEditZone.current = false;
							cancelPathEdit();
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: pickerClass.header,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
									className: pickerClass.title,
									children: labels.title
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: pickerClass.crumbBar,
									children: [pathDraft === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: pickerClass.crumbTrail,
										role: "navigation",
										ref: crumbTrailRef,
										children: crumbs.map((crumb, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: pickerClass.crumbSeat,
											children: [index > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutlineRegular, {
												size: 12,
												className: pickerClass.crumbChevron
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: pickerClass.crumb,
												disabled: parentInert,
												onClick: () => {
													navigate(crumb.path);
												},
												children: crumb.name
											})]
										}, crumb.path))
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: pickerClass.crumbEditZone,
										"aria-label": labels.editPath,
										title: labels.editPath,
										disabled: parentInert,
										ref: editZoneRef,
										onClick: () => {
											supersede();
											setLoading(false);
											previewSuspended.current = false;
											if (parent === null) {
												setPathDraft("");
												return;
											}
											const base = selected?.path ?? parent.path;
											const sep = separatorOf(parent);
											setPathDraft(base.endsWith(sep) ? base : base + sep);
										},
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconEditOutlineRegular, {
											size: 14,
											className: pickerClass.crumbEditGlyph
										})
									})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										className: pickerClass.pathInput,
										value: pathDraft,
										"aria-label": labels.editPath,
										autoFocus: true,
										ref: pathInputRef,
										disabled: parentInert,
										onChange: (event) => {
											supersede();
											setLoading(false);
											previewSuspended.current = false;
											setPathDraft(event.target.value);
										},
										...compositionGuard,
										onKeyDown: (event) => {
											if (event.key === "Enter" && !composingRef.current) {
												event.preventDefault();
												if (pathDraft.trim() !== "") {
													refocusEditZone.current = true;
													previewSuspended.current = true;
													navigate(pathDraft);
												}
											}
										}
									}), loading && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconLoadingOutlineRegular, {
										size: 14,
										className: pickerClass.spinner,
										"aria-hidden": true
									})]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: pickerClass.content,
								"data-busy": loadingBusy ? "" : void 0,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: pickerClass.millerRow,
										ref: millerRowRef,
										children: [
											parent !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LevelColumn, {
												entries: parent.entries,
												selectedPath: selected?.path ?? null,
												busy: parentInert,
												onPick: select,
												showHidden,
												filterPrefix: child === null ? typedPrefix : null,
												pathEditing: draftPending
											}),
											twoPane && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: pickerClass.divider }),
											twoPane && child !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LevelColumn, {
												entries: child.entries,
												selectedPath: null,
												busy: parentInert,
												onPick: advance,
												showHidden,
												filterPrefix: typedPrefix,
												pathEditing: draftPending
											})
										]
									}),
									loading && slowScan && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: pickerClass.status + " " + pickerClass.loadingFloat,
										role: "status",
										children: labels.loading
									}),
									(parent?.truncated === true || child?.truncated === true) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: pickerClass.status,
										role: "status",
										children: labels.truncated
									}),
									error !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: pickerClass.error,
										role: "alert",
										children: error
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: pickerClass.footerBar,
								children: [
									create === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
										variant: "outline",
										size: "sm",
										icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconPlusOutlineRegular, { size: 14 }),
										disabled: parent === null || loading || parentInert || draftPending,
										onClick: () => {
											setFolderDraft("");
											setCreateError(null);
										},
										children: create.labels.newFolder
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: showHidden ? pickerClass.toggle + " " + pickerClass.toggleActive : pickerClass.toggle,
										"aria-pressed": showHidden,
										disabled: parentInert,
										onMouseDown: draftPending ? (event) => {
											event.preventDefault();
										} : void 0,
										onClick: () => {
											setShowHidden((previous) => !previous);
										},
										children: [labels.showHidden, showHidden && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutlineRegular, { size: 14 })]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: pickerClass.footerGap }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
										variant: "outline",
										className: pickerClass.footerAction,
										disabled: parentInert,
										onClick: onClose,
										children: labels.cancel
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
										variant: "primary",
										className: pickerClass.footerAction,
										disabled: targetPath === null || loading || parentInert || draftPending,
										onClick: openTarget,
										children: labels.open
									})
								]
							})
						]
					}),
					create === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: folderDraft !== null,
						onClose: () => {
							if (!creatingFolder) setFolderDraft(null);
						},
						title: create.labels.newFolder,
						className: pickerClass.createDialog,
						headless: true,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: pickerClass.createBody,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: pickerClass.createTitle,
									children: create.labels.newFolder
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: pickerClass.createIn,
									children: create.labels.createIn(targetName)
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: pickerClass.createInput,
									value: folderDraft ?? "",
									"aria-label": create.labels.folderName,
									placeholder: create.labels.untitledFolder,
									"data-modal-autofocus": true,
									disabled: creatingFolder,
									onChange: (event) => {
										setFolderDraft(event.target.value);
									},
									...compositionGuard,
									onKeyDown: (event) => {
										if (event.key === "Enter" && !composingRef.current) {
											event.preventDefault();
											confirmCreate();
										}
										if (event.key === "Escape") {
											event.stopPropagation();
											if (!creatingFolder) setFolderDraft(null);
										}
									}
								}),
								createError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: pickerClass.error,
									role: "alert",
									children: createError
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: pickerClass.createActions,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
										variant: "outline",
										disabled: creatingFolder,
										onClick: () => {
											setFolderDraft(null);
										},
										children: labels.cancel
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
										variant: "primary",
										disabled: creatingFolder || folderDraft === null || folderDraft.trim() === "",
										onClick: confirmCreate,
										children: create.labels.create
									})]
								})
							]
						})
					})
				]
			});
		}
		//#endregion
		//#region src/client/directory-picker/index.tsx
		/** 对话框文案的 locale 命名空间（与侧栏文案分开放，互不干扰）。 */
		const PICKER_NS = "dsh-best-workspace.directory-picker";
		const zh$1 = {
			"browser.title": "选择工作区目录",
			"browser.home": "主目录",
			"browser.newFolder": "新建文件夹",
			"browser.folderName": "文件夹名称",
			"browser.createIn": "在“{name}”中新建文件夹",
			"browser.untitledFolder": "未命名文件夹",
			"browser.create": "创建",
			"browser.cancel": "取消",
			"browser.open": "打开",
			"browser.editPath": "编辑路径",
			"browser.loading": "加载中…",
			"browser.truncated": "文件夹过多，仅显示开头部分。",
			"browser.showHidden": "显示隐藏文件"
		};
		const en$1 = {
			"browser.title": "Select Workspace Directory",
			"browser.home": "Home",
			"browser.newFolder": "New folder",
			"browser.folderName": "Folder name",
			"browser.createIn": "New folder in \"{name}\"",
			"browser.untitledFolder": "Untitled folder",
			"browser.create": "Create",
			"browser.cancel": "Cancel",
			"browser.open": "Open",
			"browser.editPath": "Edit path",
			"browser.loading": "Loading…",
			"browser.truncated": "Too many folders to list; only the beginning is shown.",
			"browser.showHidden": "Show hidden files"
		};
		/** 三处 directoryFlow 空洞。 */
		const DIRECTORY_FLOW_HOLES = [
			"sidebar.workspaces.directoryFlow",
			"conversation.hero.workspace.directoryFlow",
			"workspace.picker.directoryFlow"
		];
		/**
		* 列目录所依赖的远端端点。browse 后端（cordis.patch.yml 里挂的
		* directory-picker-browse-backend）为 owner 提供 list / createDirectory；
		* 其他客户端（非 owner）要靠访问策略放行，此时按钮隐藏而不是弹一个空对话框。
		*/
		const LIST_ACTION = "directoryPicker/list";
		/**
		* 读取宿主服务的“安全通道”。
		*
		* cordis 的 ctx 代理只放行在该插件 fiber 的 inject 里声明过的名字：读未声明的
		* 服务会抛 `cannot get property "…" without inject`，异常若冒出插件 apply，
		* 整个客户端条目就激活失败（插件页提示「本页面的插件未能完成同步」）。
		* uiWorkspace / remoteAccess 不属于本插件 fiber 的 inject，所以一律经
		* reflect.get 读取并兜底：拿不到返回 undefined，调用方自己降级。
		*/
		function readService(ctx, name) {
			try {
				const reflected = ctx.reflect?.get?.(name);
				if (reflected !== void 0) return reflected;
			} catch {}
			try {
				return ctx[name];
			} catch {
				return;
			}
		}
		/**
		* 空白路径等同于「没有给路径」。
		*
		* 宿主的 browse 后端把缺省参数解释成主目录，但显式传 '' 走的是另一条分支：
		* 它只接受绝对路径，于是回 cannot list "": not a fully qualified path。
		*/
		function blankPath(path) {
			return typeof path !== "string" || path.trim() === "";
		}
		/** 三处空洞共用的出口组件：只把 owner props 与宿主服务转交给对话框。 */
		function createDirectoryFlowOutlet(ctx) {
			const directory = { listDirectory: (path, signal) => {
				const uiWorkspace = readService(ctx, "uiWorkspace");
				if (typeof uiWorkspace?.listDirectory !== "function") return Promise.reject(/* @__PURE__ */ new Error("目录浏览服务尚未就绪。"));
				return uiWorkspace.listDirectory(blankPath(path) ? void 0 : path, signal);
			} };
			const createDirectory = (path, name) => {
				const uiWorkspace = readService(ctx, "uiWorkspace");
				if (typeof uiWorkspace?.createDirectory !== "function") return Promise.reject(/* @__PURE__ */ new Error("目录创建服务尚未就绪。"));
				if (blankPath(path)) return Promise.reject(/* @__PURE__ */ new Error("没有选中的目录。"));
				return uiWorkspace.createDirectory(path, name);
			};
			return function DirectoryFlowOutlet(props) {
				const t = readService(ctx, "locale")?.bind?.("dsh-best-workspace.directory-picker") ?? ((key) => key);
				const labels = {
					title: t("browser.title"),
					home: t("browser.home"),
					loading: t("browser.loading"),
					truncated: t("browser.truncated"),
					showHidden: t("browser.showHidden"),
					editPath: t("browser.editPath"),
					newFolder: t("browser.newFolder"),
					folderName: t("browser.folderName"),
					untitledFolder: t("browser.untitledFolder"),
					createIn: (name) => t("browser.createIn").replace("{name}", name),
					create: t("browser.create"),
					cancel: t("browser.cancel"),
					open: t("browser.open")
				};
				const create = {
					directory: createDirectory,
					labels: {
						newFolder: labels.newFolder,
						folderName: labels.folderName,
						untitledFolder: labels.untitledFolder,
						createIn: labels.createIn,
						create: labels.create
					}
				};
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DirectoryBrowser, {
					open: props.open,
					busy: props.busy,
					directory,
					create,
					labels,
					onOpen: (path) => props.onPicked(path),
					onClose: () => props.onCancel()
				});
			};
		}
		/**
		* 注册目录选择器。
		*
		* 侧栏那份通过 legacy-app 的 registerWorkspaceDirectoryFlow 生效：它监听
		* sidebar.workspaces.directoryFlow，把条目转发到本插件自绘的
		* sidebar.codex.directoryFlow 单槽里渲染 —— 这里注册的正是它要转发的对象。
		*
		* 两种退化都只影响本功能，不影响侧栏本身：
		*   - 某个空洞在当前宿主版本里不存在：inject 回调不会执行，自然跳过；
		*   - 宿主没有 remoteAccess 服务：直接注册，不做授权跟随。
		*/
		function registerDirectoryPicker(ctx) {
			const locale = ctx.locale;
			ctx.effect(() => locale.register(PICKER_NS, {
				zh: zh$1,
				en: en$1
			}), "dsh-best-workspace: directory picker copy");
			const Outlet = createDirectoryFlowOutlet(ctx);
			const slots = ctx.slots;
			const remoteAccess = readService(ctx, "remoteAccess");
			for (const hole of DIRECTORY_FLOW_HOLES) try {
				ctx.effect(() => slots.inject(hole, () => {
					const register = () => slots.register({ name: hole }, Outlet);
					if (typeof remoteAccess?.whenAccess !== "function") return register();
					return remoteAccess.whenAccess(LIST_ACTION, register);
				}), "dsh-best-workspace: directory picker " + hole);
			} catch (error) {
				ctx.logger?.warn?.("dsh-best-workspace: 目录选择器空洞不可用 " + hole, error);
			}
		}
		//#endregion
		//#region src/client/sidebar/legacy-app.ts
		var UnknownSessionError = class extends Error {
			constructor() {
				super("unknown session");
				this.name = "UnknownSessionError";
			}
		};
		/** 旧宿主读 list.current；alpha.2 主视图改由 retainedBy.mainView 标记。 */
		function currentSessionId(state) {
			if (state === void 0) return void 0;
			if (typeof state.current === "string" && state.current !== "") return state.current;
			const byId = state.byId ?? {};
			const ids = Array.isArray(state.ids) && state.ids.length > 0 ? state.ids : Object.keys(byId);
			const pick = (id, row) => {
				if (row === void 0 || (row.retainedBy?.mainView ?? 0) <= 0) return void 0;
				const explicit = row.id?.trim();
				return explicit !== void 0 && explicit !== "" ? explicit : id;
			};
			for (const id of ids) {
				const found = pick(id, byId[id]);
				if (found !== void 0) return found;
			}
			for (const id of Object.keys(byId)) {
				if (ids.includes(id)) continue;
				const found = pick(id, byId[id]);
				if (found !== void 0) return found;
			}
		}
		/** 官方树在全局面板打开时取消会话选中。 */
		function visibleSelectedSessionId(state, panelActive = false) {
			return panelActive ? void 0 : currentSessionId(state);
		}
		function sessionRowUnread(localUnread, status, selected = false) {
			return localUnread || status?.completionUnread === true && !selected;
		}
		function sessionRunningFlags(byId, status) {
			const ids = new Set(Object.keys(byId));
			if (status !== void 0) for (const id of status.keys()) ids.add(id);
			const next = {};
			for (const id of ids) next[id] = sessionIsRunning(byId[id], status?.get(id));
			return next;
		}
		function hostAccess(ctx) {
			return ctx;
		}
		/** 有 reflect 时只 probe，不能硬读未注入服务，否则 Cordis 会挡住插件激活。 */
		function probeService(ctx, name) {
			if (ctx === void 0) return void 0;
			const access = hostAccess(ctx);
			const reflectGet = access.reflect?.get;
			const hasReflect = typeof reflectGet === "function";
			if (hasReflect) try {
				const found = reflectGet.call(access.reflect, name);
				if (found !== void 0) return found;
			} catch {}
			if (typeof access.get === "function") try {
				const found = access.get(name);
				if (found !== void 0) return found;
			} catch {
				return;
			}
			if (hasReflect) return void 0;
			try {
				return access[name];
			} catch {
				return;
			}
		}
		function isSessionArchived(ctx, id) {
			if (id === "") return false;
			const access = hostAccess(ctx);
			let store;
			try {
				store = probeService(access, "workspaces") ?? access.workspaces;
			} catch {
				return false;
			}
			return store?.list?.getSnapshot?.()?.archivedSessionIds?.includes(id) ?? false;
		}
		function openHostSession(ctx, id) {
			if (id === "") return false;
			if (isSessionArchived(ctx, id)) return false;
			const access = hostAccess(ctx);
			const uiWorkspace = probeService(access, "uiWorkspace");
			if (typeof uiWorkspace?.openSession === "function") try {
				uiWorkspace.openSession(id);
				return true;
			} catch {
				return false;
			}
			if (typeof access.sessions?.retain === "function") return false;
			if (typeof access.sessions?.open === "function") try {
				access.sessions.open(id);
				return true;
			} catch {
				return false;
			}
			return false;
		}
		async function withSessionBinding(sessions, sessionId, operation) {
			const host = sessions === void 0 ? void 0 : hostAccess({ sessions }).sessions;
			if (host === void 0) throw new UnknownSessionError();
			if (typeof host.using === "function") return host.using(sessionId, { source: "controllerOperation" }, async (reference) => {
				if (reference.ready !== void 0) await reference.ready;
				if (reference.binding === void 0) throw new UnknownSessionError();
				return operation(reference.binding);
			});
			const existing = host.binding?.(sessionId);
			if (existing !== void 0) return operation(existing);
			if (typeof host.retain !== "function") throw new UnknownSessionError();
			const reference = host.retain(sessionId, { source: "controllerOperation" });
			try {
				if (reference.ready !== void 0) await reference.ready;
				if (reference.binding === void 0) throw new UnknownSessionError();
				return await operation(reference.binding);
			} finally {
				reference.release?.();
			}
		}
		async function renameHostSession(ctx, sessionId, title) {
			await withSessionBinding(hostAccess(ctx).sessions, sessionId, async (binding) => {
				if (typeof binding.session?.rename !== "function") throw new UnknownSessionError();
				const result = await binding.session.rename(title);
				if (result.ok === false) throw result.error ?? /* @__PURE__ */ new Error("rename failed");
			});
		}
		async function forkHostSession(ctx, sessionId) {
			const access = hostAccess(ctx);
			const uiWorkspace = probeService(access, "uiWorkspace");
			if (typeof uiWorkspace?.forkSession === "function") {
				await uiWorkspace.forkSession(sessionId);
				return;
			}
			const childId = await access.sessions?.fork?.({
				sessionId,
				increaseTitle: true
			});
			if (typeof childId === "string" && childId !== "") openHostSession(access, childId);
		}
		async function archiveHostSession(ctx, sessionId) {
			const access = hostAccess(ctx);
			const uiWorkspace = probeService(access, "uiWorkspace");
			if (typeof uiWorkspace?.archiveSession === "function") {
				await uiWorkspace.archiveSession(sessionId);
				return;
			}
			await access.workspaces?.archiveSession?.(sessionId);
		}
		/**
		* 宿主置顶/取消置顶（对齐原生 PinSessionRowButton）。
		* uiWorkspace.pinSession 同时回写宿主 pinnedSessionIds 与置顶排序，
		* 插件从宿主 workspaces 快照读同一份集合，不维护本地副本。
		*/
		async function pinHostSession(ctx, sessionId) {
			const access = hostAccess(ctx);
			const uiWorkspace = probeService(access, "uiWorkspace");
			if (typeof uiWorkspace?.pinSession === "function") {
				await uiWorkspace.pinSession(sessionId);
				return;
			}
			await access.workspaces?.pinSession?.(sessionId);
		}
		async function unpinHostSession(ctx, sessionId) {
			const access = hostAccess(ctx);
			const uiWorkspace = probeService(access, "uiWorkspace");
			if (typeof uiWorkspace?.unpinSession === "function") {
				await uiWorkspace.unpinSession(sessionId);
				return;
			}
			await access.workspaces?.unpinSession?.(sessionId);
		}
		function mergePendingInteractions(legacy, status) {
			const next = new Map(legacy);
			for (const [id, row] of status) if (row?.pendingInteraction !== void 0) next.set(id, row.pendingInteraction);
			return next;
		}
		function sessionIsRunning(session, status) {
			if (status?.running !== void 0) return status.running === true;
			return session?.running === true;
		}
		function openConversation(host, layout, id) {
			const opened = openHostSession(host, id);
			if (opened) selectGlobalPanel(layout, null);
			return opened;
		}
		/** 统一检测旧宿主是否提供面板切换能力，保留宿主方法的 this。 */
		function selectGlobalPanel(layout, id) {
			if ("selectPanel" in layout && typeof layout.selectPanel === "function") layout.selectPanel(id);
		}
		function hasBindings(value) {
			const state = value.hooks?.workspaceShortcuts;
			return typeof state?.getSnapshot === "function" && typeof state.subscribe === "function" && typeof value.closeAddWorkspace === "function" && typeof value.setDirectoryBusy === "function" && typeof value.createWorkspace === "function";
		}
		/** Read the official, shadowed registration's public injected face; keep its command IDs and key bindings. */
		function createWorkspaceShortcutSource(slots) {
			let entry;
			let bindings;
			let lastSearch = 0;
			let snapshot = {
				searchRequest: 0,
				addRequested: false
			};
			const listeners = /* @__PURE__ */ new Set();
			let offState = () => {};
			const publish = () => {
				const state = bindings?.hooks.workspaceShortcuts.getSnapshot();
				const searchRequest = snapshot.searchRequest + (state !== void 0 && state.searchRequest !== lastSearch ? 1 : 0);
				lastSearch = state?.searchRequest ?? 0;
				const addRequested = state?.addRequested ?? false;
				if (snapshot.bindings === bindings && snapshot.searchRequest === searchRequest && snapshot.addRequested === addRequested) return;
				snapshot = {
					searchRequest,
					addRequested,
					bindings
				};
				for (const listener of listeners) listener();
			};
			const reconcile = () => {
				const next = slots.entries("sidebar.workspaces").find((row) => row.locale === "workspace");
				if (next === entry) return;
				offState();
				entry = next;
				const injected = next?.inject?.();
				bindings = injected && hasBindings(injected) ? injected : void 0;
				lastSearch = bindings?.hooks.workspaceShortcuts.getSnapshot().searchRequest ?? 0;
				offState = bindings?.hooks.workspaceShortcuts.subscribe(publish) ?? (() => {});
				publish();
			};
			reconcile();
			const offSlots = slots.subscribe("sidebar.workspaces", reconcile);
			return {
				getSnapshot: () => snapshot,
				subscribe: (listener) => {
					listeners.add(listener);
					return () => {
						listeners.delete(listener);
					};
				},
				dispose: () => {
					offSlots();
					offState();
					listeners.clear();
				}
			};
		}
		const WORKSPACE_DIRECTORY_FLOW = "sidebar.codex.directoryFlow";
		/** Give the selected host picker an outlet owned by our sidebar, including while collapsed.
		* Directory pickers have no children; preserve their injected face, locale and store.
		* The registry has erased the original component's types, so only this forwarding boundary
		* uses the erased registration signature. No host implementation or private state is imported.
		*/
		function registerWorkspaceDirectoryFlow(ctx) {
			ctx.slots.inject(WORKSPACE_DIRECTORY_FLOW, () => {
				let entry;
				let offEntry = () => {};
				const register = ctx.slots.register.bind(ctx.slots);
				const reconcile = () => {
					const next = ctx.slots.entriesOfSlot("sidebar.workspaces.directoryFlow")[0];
					if (next === entry) return;
					offEntry();
					offEntry = () => {};
					entry = next;
					if (!next || Object.keys(next.children ?? {}).length > 0) return;
					offEntry = register({
						name: WORKSPACE_DIRECTORY_FLOW,
						inject: next.inject,
						store: next.store,
						locale: next.locale
					}, next.component);
				};
				reconcile();
				const off = ctx.slots.subscribe("sidebar.workspaces.directoryFlow", reconcile);
				return () => {
					off();
					offEntry();
				};
			});
		}
		const WORKSPACE_EXPANSION_STORAGE_KEY = "dsh-best-workspace.workspace-expansion.v1";
		const MAX_EXPANSION_ENTRIES = 500;
		const MAX_EXPANSION_KEY_LENGTH = 512;
		function browserStorage() {
			if (typeof window === "undefined") return void 0;
			try {
				return window.localStorage;
			} catch {
				return;
			}
		}
		function parseTreeExpansionState(value) {
			if (value === null || typeof value !== "object" || Array.isArray(value)) return {};
			const entries = Object.entries(value).filter(([key, expanded]) => key.length > 0 && key.length <= MAX_EXPANSION_KEY_LENGTH && typeof expanded === "boolean").slice(0, MAX_EXPANSION_ENTRIES);
			return Object.fromEntries(entries);
		}
		function readTreeExpansionState(storage, key) {
			if (storage === void 0) return {};
			try {
				const current = storage.getItem(key);
				if (current !== null && current !== void 0) return parseTreeExpansionState(JSON.parse(current));
				const legacyKey = key.replace(/^dsh-best-workspace\./, "dsh-codex-ui.");
				if (legacyKey === key) return {};
				const legacy = storage.getItem(legacyKey);
				if (legacy === null || legacy === void 0) return {};
				storage.setItem(key, legacy);
				return parseTreeExpansionState(JSON.parse(legacy));
			} catch {
				return {};
			}
		}
		function writeTreeExpansionState(storage, key, state) {
			if (storage === void 0) return;
			try {
				storage.setItem(key, JSON.stringify(parseTreeExpansionState(state)));
			} catch {}
		}
		/**
		* 优先使用 0.1.7 的 Medium 导出名，0.1.5 只有旧尺寸名时回退。
		* 必须动态读取，不能写成静态属性访问，否则旧宿主一加载客户端就会拿到 undefined。
		*/
		function resolveHostIcon(icons, modern, legacy) {
			const icon = icons[modern] ?? icons[legacy];
			if (!icon) throw new Error(`宿主缺少图标 ${modern}`);
			return icon;
		}
		function hostIcon(modern, legacy) {
			return resolveHostIcon(_deepseek_ai_dsh_client_ui_primitives, modern, legacy);
		}
		hostIcon("IconArchiveOutlineMedium", "IconArchiveOutline20");
		const IconBranchOutlineMedium = hostIcon("IconBranchOutlineMedium", "IconBranchOutline16");
		hostIcon("IconChevronDownOutlineMedium", "IconChevronDownOutline14");
		hostIcon("IconCopyOutlineMedium", "IconCopyOutline16");
		const IconEditOutlineMedium = hostIcon("IconEditOutlineMedium", "IconEditOutline16");
		const IconEllipsisOutlineMedium = hostIcon("IconEllipsisOutlineMedium", "IconEllipsisOutline16");
		const IconFolderCloseMedium = hostIcon("IconFolderCloseMedium", "IconFolderClose16");
		const IconFolderOpenMedium = hostIcon("IconFolderOpenMedium", "IconFolderOpen16");
		const IconFolderOpenOutlineMedium = hostIcon("IconFolderOpenOutlineMedium", "IconFolderOpenOutline16");
		const IconLinkOutlineMedium = hostIcon("IconLinkOutlineMedium", "IconLinkOutline16");
		const IconProjectAddOutlineMedium = hostIcon("IconProjectAddOutlineMedium", "IconProjectAddOutline16");
		const IconSettingsOutlineMedium = hostIcon("IconSettingsOutlineMedium", "IconSettingsOutline16");
		const IconTrashOutlineMedium = hostIcon("IconTrashOutlineMedium", "IconTrashOutline16");
		const IconArchiveOutlineRegular = hostIcon("IconArchiveOutlineRegular", "IconArchiveOutline20");
		const IconBranchOutlineRegular = hostIcon("IconBranchOutlineRegular", "IconBranchOutline16");
		const IconCopyOutlineRegular = hostIcon("IconCopyOutlineRegular", "IconCopyOutline16");
		const IconEditOutlineRegular = hostIcon("IconEditOutlineRegular", "IconEditOutline16");
		const IconFolderCloseRegular = hostIcon("IconFolderCloseRegular", "IconFolderClose16");
		const IconFolderOpenOutlineRegular = hostIcon("IconFolderOpenOutlineRegular", "IconFolderOpenOutline16");
		/** 「在应用中打开」这一项与图标回退都用参照实现的上升箭头（IconRightUpOutlineRegular）。 */
		const IconRightUpOutlineRegular = hostIcon("IconRightUpOutlineRegular", "IconRightUpOutline16");
		const IconMailReadOutlineRegular = hostIcon("IconMailReadOutlineRegular", "IconMailReadOutline16");
		const IconMailUnreadOutlineRegular = hostIcon("IconMailUnreadOutlineRegular", "IconMailUnreadOutline16");
		const IconPinFillRegular = hostIcon("IconPinFillRegular", "IconPinFill16");
		const IconPinOutlineRegular = hostIcon("IconPinOutlineRegular", "IconPinOutline16");
		const IconTrashOutlineRegular = hostIcon("IconTrashOutlineRegular", "IconTrashOutline16");
		/** DSH 会话头不能写 origin=im，频道会话只靠 id 前缀。 */
		function isChannelSession(id) {
			return id.startsWith("im:");
		}
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const mergeClasses = (...classes) => classes.filter((className, index, array) => {
			return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
		}).join(" ").trim();
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const toPascalCase = (string) => {
			const camelCase = toCamelCase(string);
			return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
		};
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var defaultAttributes = {
			xmlns: "http://www.w3.org/2000/svg",
			width: 24,
			height: 24,
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 2,
			strokeLinecap: "round",
			strokeLinejoin: "round"
		};
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const hasA11yProp = (props) => {
			for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
			return false;
		};
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const LucideContext = (0, react.createContext)({});
		const useLucideContext = () => (0, react.useContext)(LucideContext);
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const Icon = (0, react.forwardRef)(({ color, size, strokeWidth, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => {
			const { size: contextSize = 24, strokeWidth: contextStrokeWidth = 2, absoluteStrokeWidth: contextAbsoluteStrokeWidth = false, color: contextColor = "currentColor", className: contextClass = "" } = useLucideContext() ?? {};
			const calculatedStrokeWidth = absoluteStrokeWidth ?? contextAbsoluteStrokeWidth ? Number(strokeWidth ?? contextStrokeWidth) * 24 / Number(size ?? contextSize) : strokeWidth ?? contextStrokeWidth;
			return (0, react.createElement)("svg", {
				ref,
				...defaultAttributes,
				width: size ?? contextSize ?? defaultAttributes.width,
				height: size ?? contextSize ?? defaultAttributes.height,
				stroke: color ?? contextColor,
				strokeWidth: calculatedStrokeWidth,
				className: mergeClasses("lucide", contextClass, className),
				...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
				...rest
			}, [...iconNode.map(([tag, attrs]) => (0, react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]);
		});
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const createLucideIcon = (iconName, iconNode) => {
			const Component = (0, react.forwardRef)(({ className, ...props }, ref) => (0, react.createElement)(Icon, {
				ref,
				iconNode,
				className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
				...props
			}));
			Component.displayName = toPascalCase(iconName);
			return Component;
		};
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const Archive = createLucideIcon("archive", [
			["rect", {
				width: "20",
				height: "5",
				x: "2",
				y: "3",
				rx: "1",
				key: "1wp1u1"
			}],
			["path", {
				d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",
				key: "1s80jp"
			}],
			["path", {
				d: "M10 12h4",
				key: "a56b0p"
			}]
		]);
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		createLucideIcon("eye-off", [
			["path", {
				d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
				key: "ct8e1f"
			}],
			["path", {
				d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
				key: "151rxh"
			}],
			["path", {
				d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
				key: "13bj9a"
			}],
			["path", {
				d: "m2 2 20 20",
				key: "1ooewy"
			}]
		]);
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		createLucideIcon("eye", [["path", {
			d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
			key: "1nclc0"
		}], ["circle", {
			cx: "12",
			cy: "12",
			r: "3",
			key: "1v7zrd"
		}]]);
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const MessageCircle = createLucideIcon("message-circle", [["path", {
			d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
			key: "1sd12s"
		}]]);
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const Pin = createLucideIcon("pin", [["path", {
			d: "M12 17v5",
			key: "bb1du9"
		}], ["path", {
			d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
			key: "1nkz8b"
		}]]);
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const Plus = createLucideIcon("plus", [["path", {
			d: "M5 12h14",
			key: "1ays0h"
		}], ["path", {
			d: "M12 5v14",
			key: "s699le"
		}]]);
		/**
		* @license lucide-react v1.39.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		const SquarePen = createLucideIcon("square-pen", [["path", {
			d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",
			key: "1m0v6g"
		}], ["path", {
			d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
			key: "ohrbg2"
		}]]);
		/** 会话行只展示标题第一行，避免换行把胶囊撑高。 */
		function sessionTitleLine(title) {
			return title.split(/\r?\n/)[0] ?? title;
		}
		/** 标题比可视槽多出来的像素；1px 内当作测量误差。 */
		function titleOverflowPx(scrollWidth, clientWidth) {
			const extra = Math.ceil(scrollWidth - clientWidth);
			return extra > 1 ? extra : 0;
		}
		const PX_PER_SECOND = 42;
		/** 按溢出长度估算单程时长，长标题更慢，避免一闪而过。 */
		function titleScrollDurationMs(overflowPx) {
			if (overflowPx <= 0) return 0;
			return Math.min(8e3, Math.max(1600, Math.round(overflowPx / PX_PER_SECOND * 1e3)));
		}
		function PinIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Pin, {
				"aria-hidden": "true",
				size: 16,
				strokeWidth: 1.5
			});
		}
		function QuickArchiveIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Archive, {
				"aria-hidden": "true",
				size: 16,
				strokeWidth: 1.5
			});
		}
		/** 会话行悬停轨里的置顶按钮（对齐原生 PinSessionRowButton）。 */
		function SessionPinAction({ pinned, label, disabled, onToggle }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: `dcu-wb-more${pinned ? " dcu-wb-pinned-action" : ""}`,
				disabled: disabled === true || void 0,
				"aria-pressed": pinned === true,
				"aria-label": label,
				title: label,
				onClick: (event) => {
					event.stopPropagation();
					onToggle();
				},
				children: pinned === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPinFillRegular, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPinOutlineRegular, {})
			});
		}
		/**
		* 会话「更多」菜单：顺序与图标对齐原生 context-menu
		* （置顶 → 重命名 → 标为未读 → 分叉 → 复制 → 打开 → 删除 → 归档在末尾）。
		*/
		function sessionMenuItems(t, options) {
			const items = [
				{
					id: "pin",
					label: t(options.pinned === true ? "sessions.unpin" : "sessions.pin"),
					icon: options.pinned === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPinFillRegular, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPinOutlineRegular, {})
				},
				{
					id: "rename",
					label: t("sessions.rename"),
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconEditOutlineRegular, {})
				},
				{
					id: "unread",
					label: t(options.unread ? "sessions.markRead" : "sessions.markUnread"),
					icon: options.unread ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconMailReadOutlineRegular, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconMailUnreadOutlineRegular, {})
				},
				{
					id: "fork",
					label: t("sessions.fork"),
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconBranchOutlineRegular, {})
				}
			];
			if (options.moveTargets !== void 0) items.push({
				id: "moveWorkspace",
				label: t("sessions.moveWorkspace"),
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderCloseRegular, {}),
				disabled: options.moveTargets.length === 0,
				submenu: options.moveTargets.map((target) => ({
					id: target.id,
					label: target.label,
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderCloseRegular, {})
				}))
			});
			items.push({
				type: "separator",
				id: "copy-separator"
			}, {
				id: "copyId",
				label: t("sessions.copyId"),
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconLinkOutlineMedium, {})
			}, {
				id: "copyTitle",
				label: t("sessions.copyTitle"),
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCopyOutlineRegular, {})
			});
			if (options.includePath === true) items.push({
				id: "openPath",
				label: t("sessions.openPath"),
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderOpenOutlineRegular, {}),
				disabled: options.path === void 0
			}, {
				id: "copyPath",
				label: t("sessions.copyPath"),
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCopyOutlineRegular, {}),
				disabled: options.path === void 0
			});
			if (options.canDelete !== false) items.push({
				type: "separator",
				id: "delete-separator"
			}, {
				id: "delete",
				label: t("sessions.delete"),
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconTrashOutlineRegular, {}),
				danger: true
			});
			items.push({
				type: "separator",
				id: "archive-separator"
			}, {
				id: "archive",
				label: t("sessions.archive"),
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconArchiveOutlineRegular, {})
			});
			return items;
		}
		/** 把右键落点收成 Menu 的锚点矩形，让列表贴着指针打开。 */
		function pointerMenuRect(x, y) {
			return new DOMRect(x, y, 0, 0);
		}
		function pendingLabel(kind, t) {
			switch (kind) {
				case "approval": return t("sessions.waitingApproval");
				case "plan-review": return t("sessions.planReview");
				case "question": return t("sessions.waitingAnswer");
			}
		}
		function SessionState({ pendingInteraction, unread, running, t }) {
			if (pendingInteraction !== void 0) {
				const label = pendingLabel(pendingInteraction, t);
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dcu-wb-pending",
					"data-state": "warning",
					"data-pending-kind": pendingInteraction,
					"aria-label": label,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dcu-wb-pending-dot",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dcu-wb-pending-label",
						children: label
					})]
				});
			}
			if (unread) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: "dcu-wb-unread",
				"aria-label": t("sessions.unread")
			});
			if (running) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: "dcu-wb-running",
				"aria-hidden": "true"
			});
			return null;
		}
		function SessionTime({ time }) {
			if (time === void 0 || time === "") return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: "dcu-wb-session-time",
				children: time
			});
		}
		function SessionRowTitle({ title }) {
			const text = sessionTitleLine(title);
			const wrapRef = (0, react.useRef)(null);
			const textRef = (0, react.useRef)(null);
			const [shift, setShift] = (0, react.useState)(0);
			(0, react.useLayoutEffect)(() => {
				const wrap = wrapRef.current;
				const inner = textRef.current;
				if (wrap === null || inner === null) return;
				const measure = () => {
					setShift(titleOverflowPx(inner.scrollWidth, wrap.clientWidth));
				};
				measure();
				let cancelled = false;
				const fonts = typeof document === "undefined" ? void 0 : document.fonts;
				if (fonts !== void 0) fonts.ready.then(() => {
					if (!cancelled) measure();
				});
				if (typeof ResizeObserver === "undefined") return () => {
					cancelled = true;
				};
				const observer = new ResizeObserver(measure);
				observer.observe(wrap);
				return () => {
					cancelled = true;
					observer.disconnect();
				};
			}, [text]);
			const style = shift > 0 ? {
				"--dcu-title-shift": `${shift}px`,
				"--dcu-title-duration": `${titleScrollDurationMs(shift)}ms`
			} : void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				ref: wrapRef,
				className: "dcu-wb-session-title",
				"data-overflow": shift > 0 || void 0,
				style,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					ref: textRef,
					className: "dcu-wb-session-title-text",
					children: text
				})
			});
		}
		const SessionRow = (0, react.memo)(function SessionRow({ id, title, selected, menuOpen, unread, running, pendingInteraction, t, menuItems, onOpen, onMenuChange, onSelectAction, onArchive, onHover, onLeave, onContextMenu, menuPoint, subtitle, flat, draggable, dropActive, onDragStart, onDragEnd, onDragOver, onDrop, time, pinned, onPin }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				"data-dcu-session": id,
				className: `dcu-wb-session${selected ? " dcu-wb-selected" : ""}${menuOpen ? " dcu-wb-menu-open" : ""}${dropActive === true ? " dcu-wb-drop" : ""}${flat === true ? " dcu-wb-session-flat" : ""}`,
				role: "treeitem",
				"aria-selected": selected,
				draggable,
				onDragStart,
				onDragEnd,
				onDragOver,
				onDrop,
				onClick: onOpen,
				onContextMenu,
				onMouseEnter: onHover,
				onMouseLeave: onLeave,
				children: [
					subtitle !== void 0 && subtitle !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "dcu-wb-session-copy",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionRowTitle, { title }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dcu-wb-session-sub",
							children: subtitle
						})]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionRowTitle, { title }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionState, {
						pendingInteraction,
						unread,
						running,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionTime, { time }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dcu-wb-quick-actions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dcu-wb-more",
							"aria-label": t("sessions.archive"),
							onClick: (event) => {
								event.stopPropagation();
								onArchive();
							},
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuickArchiveIcon, {})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionPinAction, {
							pinned: pinned === true,
							label: t(pinned === true ? "sessions.unpin" : "sessions.pin"),
							onToggle: () => {
								onPin?.();
							}
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dcu-wb-actions",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
							open: menuOpen,
							onClose: () => {
								onMenuChange(false);
							},
							items: menuItems,
							onSelect: onSelectAction,
							portal: true,
							getAnchorRect: menuPoint === void 0 ? void 0 : () => pointerMenuRect(menuPoint.x, menuPoint.y),
							anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dcu-wb-more dcu-wb-context-anchor",
								"aria-label": t("sessions.actions", { name: title }),
								onClick: (event) => {
									event.stopPropagation();
									onMenuChange(!menuOpen);
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconEllipsisOutlineMedium, { size: 16 })
							})
						})
					})
				]
			});
		});
		const EMPTY_PENDING_INTERACTIONS = /* @__PURE__ */ new Map();
		const EMPTY_SESSION_STATUS = /* @__PURE__ */ new Map();
		function useEmptySessionPendingInteraction(selector) {
			return selector(EMPTY_PENDING_INTERACTIONS);
		}
		function useEmptySessionStatus(selector) {
			return selector(EMPTY_SESSION_STATUS);
		}
		function useHostSessionStatus(useSessionStatus) {
			return (useSessionStatus ?? useEmptySessionStatus)((state) => state);
		}
		/** 旧宿主订阅 pending Store；alpha.2 改走 useSessionStatus。两路都要订阅，避免条件 Hook。 */
		function useHostPendingInteractions(useSessionPendingInteraction, useSessionStatus) {
			return mergePendingInteractions((useSessionPendingInteraction ?? useEmptySessionPendingInteraction)((state) => state), (useSessionStatus ?? useEmptySessionStatus)((state) => state));
		}
		function visiblePendingKind(kind) {
			switch (kind) {
				case "approval":
				case "plan-review":
				case "question": return kind;
				default: return;
			}
		}
		/** 旧版 SessionSummary 的兼容读取；alpha.5 已将该状态迁移到独立 Store。 */
		function legacyPendingInteraction(summary) {
			if (typeof summary !== "object" || summary === null || !("pendingInteraction" in summary)) return void 0;
			return summary.pendingInteraction;
		}
		function pendingInteractionForSession(sessionId, pendingInteractions, summaryKind) {
			return visiblePendingKind(summaryKind) ?? visiblePendingKind(pendingInteractions.get(sessionId)?.kind);
		}
		const CODEX_UI_API_BASE = "/api/dsh-best-workspace";
		const CODEX_UI_API_ENDPOINTS = Object.freeze({
			connectors: `${CODEX_UI_API_BASE}/connectors`,
			dependencies: `${CODEX_UI_API_BASE}/dependencies`,
			openInExplorer: `${CODEX_UI_API_BASE}/open-in-explorer`,
			preferences: `${CODEX_UI_API_BASE}/preferences`,
			sessionMove: `${CODEX_UI_API_BASE}/session-move`
		});
		var BusinessRequestError = class extends Error {
			status;
			constructor(status) {
				super(`业务请求失败：HTTP ${status}`);
				this.status = status;
				this.name = "BusinessRequestError";
			}
		};
		function businessRequestErrorKey(error) {
			if (!(error instanceof BusinessRequestError)) return void 0;
			if (error.status === 401) return "errors.unauthorized";
			if (error.status === 403) return "errors.forbidden";
			if (error.status === 503) return "errors.serviceUnavailable";
		}
		const WORKSPACE_GROUP_ERROR_MESSAGES = {
			"group-invalid": "分组信息无效。",
			"workspace-invalid": "项目标识无效。",
			"group-missing": "目标分组不存在。",
			"order-anchor-missing": "排序锚点不存在。"
		};
		/** 以稳定错误码承载分组业务失败，诊断文案不参与界面控制逻辑。 */
		var WorkspaceGroupError = class extends Error {
			code;
			name = "WorkspaceGroupError";
			constructor(code, message = WORKSPACE_GROUP_ERROR_MESSAGES[code]) {
				super(message);
				this.code = code;
			}
		};
		/** 校验结构和归属；存储兼容模式保留旧 locale 下合法的大小写变体名称。 */
		function parseGroups(value, preserveCaseVariants) {
			if (!Array.isArray(value) || value.length > 100) return void 0;
			const groupIds = /* @__PURE__ */ new Set();
			const groupTitles = /* @__PURE__ */ new Set();
			const workspaceIds = /* @__PURE__ */ new Set();
			const groups = [];
			for (const valueGroup of value) {
				if (valueGroup === null || typeof valueGroup !== "object") return void 0;
				const group = valueGroup;
				const id = typeof group.id === "string" ? group.id.trim() : "";
				const title = typeof group.title === "string" ? group.title.trim() : "";
				if (id === "" || id.length > 128 || title === "" || title.length > 80) return void 0;
				const titleKey = preserveCaseVariants ? title : title.toLowerCase();
				if (groupIds.has(id) || groupTitles.has(titleKey)) return void 0;
				if (!Array.isArray(group.workspaceIds) || group.workspaceIds.length > 1e3) return void 0;
				const normalizedIds = [...new Set(group.workspaceIds)];
				if (!normalizedIds.every((workspaceId) => typeof workspaceId === "string" && workspaceId.trim() !== "" && workspaceId.length <= 256)) return void 0;
				if (normalizedIds.some((workspaceId) => workspaceIds.has(workspaceId))) return void 0;
				groupIds.add(id);
				groupTitles.add(titleKey);
				normalizedIds.forEach((workspaceId) => workspaceIds.add(workspaceId));
				groups.push({
					id,
					title,
					workspaceIds: normalizedIds
				});
			}
			return groups;
		}
		/** 旧数据可往返保存且不改名；新名称的大小写判重由创建、重命名操作执行。 */
		function parseStoredWorkspaceGroups(value) {
			return parseGroups(value, true);
		}
		/** 新建空分组；项目只有被显式移动后才会进入其中。 */
		function createWorkspaceGroup(groups, group) {
			if (groups.some((existing) => existing.title.toLowerCase() === group.title.trim().toLowerCase())) throw new WorkspaceGroupError("group-invalid");
			const next = parseStoredWorkspaceGroups([...groups, {
				...group,
				workspaceIds: []
			}]);
			if (next === void 0) throw new WorkspaceGroupError("group-invalid");
			return next;
		}
		/** 仅更改名称，保留分组标识、成员及其顺序。 */
		function renameWorkspaceGroup(groups, groupId, title) {
			if (!groups.some((group) => group.id === groupId)) throw new WorkspaceGroupError("group-missing");
			const normalizedTitle = title.trim();
			if (normalizedTitle === "" || normalizedTitle.length > 80 || groups.some((group) => group.id !== groupId && group.title.toLowerCase() === normalizedTitle.toLowerCase())) throw new WorkspaceGroupError("group-invalid");
			return groups.map((group) => group.id === groupId ? {
				...group,
				title: normalizedTitle
			} : group);
		}
		/** 将项目放入指定分组；未传分组时退回未分组区。 */
		function assignWorkspaceToGroup(groups, workspaceId, groupId) {
			if (workspaceId.trim() === "" || workspaceId.length > 256) throw new WorkspaceGroupError("workspace-invalid");
			if (groupId !== void 0 && !groups.some((group) => group.id === groupId)) throw new WorkspaceGroupError("group-missing");
			return groups.map((group) => ({
				...group,
				workspaceIds: group.id === groupId ? [...group.workspaceIds.filter((id) => id !== workspaceId), workspaceId] : group.workspaceIds.filter((id) => id !== workspaceId)
			}));
		}
		/** 将项目插入目标分组的指定位置，同时从原分组移除。 */
		function placeWorkspaceInGroup(groups, workspaceId, groupId, beforeId) {
			if (workspaceId.trim() === "" || workspaceId.length > 256) throw new WorkspaceGroupError("workspace-invalid");
			const target = groups.find((group) => group.id === groupId);
			if (target === void 0) throw new WorkspaceGroupError("group-missing");
			const targetIds = target.workspaceIds.filter((id) => id !== workspaceId);
			const index = beforeId === void 0 ? targetIds.length : targetIds.indexOf(beforeId);
			if (index < 0) throw new WorkspaceGroupError("order-anchor-missing");
			targetIds.splice(index, 0, workspaceId);
			return groups.map((group) => ({
				...group,
				workspaceIds: group.id === groupId ? targetIds : group.workspaceIds.filter((id) => id !== workspaceId)
			}));
		}
		/** 在同一分组内移动项目；省略锚点时放到分组末尾。 */
		function moveWorkspaceGroupMember(groups, workspaceId, groupId, beforeId) {
			const target = groups.find((group) => group.id === groupId);
			if (target === void 0) throw new WorkspaceGroupError("group-missing");
			if (!target.workspaceIds.includes(workspaceId)) return groups.map((group) => ({
				...group,
				workspaceIds: [...group.workspaceIds]
			}));
			const remaining = target.workspaceIds.filter((id) => id !== workspaceId);
			const index = beforeId === void 0 ? remaining.length : remaining.indexOf(beforeId);
			if (index < 0) throw new WorkspaceGroupError("order-anchor-missing");
			const workspaceIds = [...remaining];
			workspaceIds.splice(index, 0, workspaceId);
			return groups.map((group) => group.id === groupId ? {
				...group,
				workspaceIds
			} : {
				...group,
				workspaceIds: [...group.workspaceIds]
			});
		}
		/** 调整自定义分组顺序；省略锚点时移动到所有自定义分组末尾。 */
		function moveWorkspaceGroup(groups, groupId, beforeGroupId) {
			const moved = groups.find((group) => group.id === groupId);
			if (moved === void 0) throw new WorkspaceGroupError("group-missing");
			if (beforeGroupId === groupId) return groups.map((group) => ({
				...group,
				workspaceIds: [...group.workspaceIds]
			}));
			const remaining = groups.filter((group) => group.id !== groupId);
			const index = beforeGroupId === void 0 ? remaining.length : remaining.findIndex((group) => group.id === beforeGroupId);
			if (index < 0) throw new WorkspaceGroupError("order-anchor-missing");
			remaining.splice(index, 0, moved);
			return remaining.map((group) => ({
				...group,
				workspaceIds: [...group.workspaceIds]
			}));
		}
		/** 删除分组时仅解除归属，不影响工作区本身。 */
		function deleteWorkspaceGroup(groups, groupId) {
			return groups.filter((group) => group.id !== groupId).map((group) => ({
				...group,
				workspaceIds: [...group.workspaceIds]
			}));
		}
		/** 工作区清单变化后清理失效归属，但保留空分组供用户继续使用。 */
		function pruneWorkspaceGroups(groups, validIds) {
			if (validIds.length === 0) return groups.map((group) => ({
				...group,
				workspaceIds: [...group.workspaceIds]
			}));
			const valid = new Set(validIds);
			return groups.map((group) => ({
				...group,
				workspaceIds: group.workspaceIds.filter((id) => valid.has(id))
			}));
		}
		function groupedWorkspaceIds(groups) {
			return groups.flatMap((group) => group.workspaceIds);
		}
		/** 浏览器本地持久化键；用于工作区偏好的首帧恢复与 Host 故障兜底。 */
		const PINNED_WORKSPACES_STORAGE_KEY = "dsh-best-workspace.pinned-workspace-ids";
		const WORKSPACE_GROUPS_STORAGE_KEY = "dsh-best-workspace.workspace-groups.v1";
		const WORKSPACE_PREFERENCES_ENDPOINT = CODEX_UI_API_ENDPOINTS.preferences;
		/** 清理无效或重复的工作区标识。 */
		function normalizePinnedWorkspaceIds(ids) {
			return [...new Set(ids.filter((id) => id.trim() !== ""))];
		}
		/** 仅在宿主完整基线就绪后清理已经不存在的工作区，避免加载中的临时列表抹掉持久化置顶。 */
		function prunePinnedWorkspaceIds(ids, validIds) {
			if (validIds.length === 0) return [...ids];
			const valid = new Set(validIds);
			const next = ids.filter((id) => valid.has(id));
			return next.length === ids.length ? [...ids] : next;
		}
		/** Host 数据优先；旧 Host 或待同步分组使用本地缓存，读取期间的用户操作始终优先。 */
		function resolveWorkspacePreferencesHydration(local, host, dirty, localWorkspaceGroupsPendingHostSync = false) {
			if (dirty !== void 0) return {
				pinnedWorkspaceIds: normalizePinnedWorkspaceIds(dirty.pinnedWorkspaceIds),
				workspaceGroups: dirty.workspaceGroups,
				writeHost: true
			};
			if (host.exists) {
				const preserveLocalGroups = host.workspaceGroupsSupported === false || localWorkspaceGroupsPendingHostSync;
				return {
					pinnedWorkspaceIds: normalizePinnedWorkspaceIds(host.pinnedWorkspaceIds),
					workspaceGroups: preserveLocalGroups ? local.workspaceGroups : host.workspaceGroups,
					writeHost: localWorkspaceGroupsPendingHostSync && host.workspaceGroupsSupported !== false
				};
			}
			const pinnedWorkspaceIds = normalizePinnedWorkspaceIds(local.pinnedWorkspaceIds);
			return {
				pinnedWorkspaceIds,
				workspaceGroups: local.workspaceGroups,
				writeHost: pinnedWorkspaceIds.length > 0 || local.workspaceGroups.length > 0
			};
		}
		async function readHostWorkspacePreferences(fetcher = fetch) {
			const response = await fetcher(WORKSPACE_PREFERENCES_ENDPOINT, {
				method: "GET",
				cache: "no-store",
				signal: AbortSignal.timeout(5e3)
			});
			if (!response.ok) throw new BusinessRequestError(response.status);
			const payload = await response.json();
			if (payload === null || typeof payload !== "object") throw new Error("置顶偏好响应格式无效。");
			const record = payload;
			const workspaceGroupsSupported = Object.prototype.hasOwnProperty.call(record, "workspaceGroups");
			const workspaceGroups = workspaceGroupsSupported ? parseStoredWorkspaceGroups(record.workspaceGroups) : [];
			if (typeof record.exists !== "boolean" || !Array.isArray(record.pinnedWorkspaceIds) || !record.pinnedWorkspaceIds.every((id) => typeof id === "string") || workspaceGroups === void 0) throw new Error("置顶偏好响应格式无效。");
			return {
				exists: record.exists,
				pinnedWorkspaceIds: normalizePinnedWorkspaceIds(record.pinnedWorkspaceIds),
				workspaceGroups,
				workspaceGroupsSupported
			};
		}
		async function writeHostWorkspacePreferences(pinnedWorkspaceIds, workspaceGroups, fetcher = fetch) {
			const groups = parseStoredWorkspaceGroups([...workspaceGroups]);
			if (groups === void 0) throw new Error("工作区分组数据无效。");
			const response = await fetcher(WORKSPACE_PREFERENCES_ENDPOINT, {
				method: "PUT",
				cache: "no-store",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					pinnedWorkspaceIds: normalizePinnedWorkspaceIds(pinnedWorkspaceIds),
					workspaceGroups: groups
				}),
				signal: AbortSignal.timeout(5e3)
			});
			if (!response.ok) throw new BusinessRequestError(response.status);
		}
		/** 兼容旧调用方；新代码应同时写入分组。 */
		async function readHostPinnedWorkspaceIds(fetcher = fetch) {
			return readHostWorkspacePreferences(fetcher);
		}
		/** 在置顶列表中切换一个工作区。 */
		/** 把工作区插入置顶列表的指定位置；省略锚点时追加到末尾。 */
		function insertPinnedWorkspace(ids, id, beforeId) {
			const next = ids.filter((item) => item !== id);
			if (beforeId === void 0) return [...next, id];
			if (beforeId === id) return ids.includes(id) ? [...ids] : [...next, id];
			const index = next.indexOf(beforeId);
			next.splice(index < 0 ? next.length : index, 0, id);
			return next;
		}
		function togglePinnedWorkspace(ids, workspaceId) {
			return ids.includes(workspaceId) ? ids.filter((id) => id !== workspaceId) : [...ids, workspaceId];
		}
		/**
		* 读 localStorage：优先新键，缺失时读旧键（codex-ui 时代）并迁入新键。
		* 旧键保留不删，降级回旧版本时仍可用。
		*/
		function readMigratedItem(storage, key) {
			if (storage === void 0) return null;
			const current = storage.getItem(key);
			if (current !== null && current !== void 0) return current;
			const legacyKey = key.replace(/^dsh-best-workspace\./, "dsh-codex-ui.");
			if (legacyKey === key) return null;
			try {
				const legacy = storage.getItem(legacyKey);
				if (legacy === null || legacy === void 0) return null;
				storage.setItem(key, legacy);
				return legacy;
			} catch {
				return null;
			}
		}
		/** 从浏览器本地存储读取置顶工作区；损坏数据按空列表处理。 */
		function readPinnedWorkspaceIds(storage) {
			if (storage === void 0) return [];
			try {
				const value = JSON.parse(readMigratedItem(storage, PINNED_WORKSPACES_STORAGE_KEY) ?? "[]");
				return Array.isArray(value) && value.every((id) => typeof id === "string") ? normalizePinnedWorkspaceIds(value) : [];
			} catch {
				return [];
			}
		}
		/** 保存置顶工作区；存储不可用时不影响导航。 */
		function savePinnedWorkspaceIds(storage, ids) {
			if (storage === void 0) return;
			try {
				const normalized = normalizePinnedWorkspaceIds(ids);
				if (normalized.length === 0 && (storage.getItem(PINNED_WORKSPACES_STORAGE_KEY) ?? "") !== "") return;
				storage.setItem(PINNED_WORKSPACES_STORAGE_KEY, JSON.stringify(normalized));
			} catch {}
		}
		/** 分组缓存用于首帧恢复和 Host 暂时不可用时兜底，并记录尚未完成的 Host 迁移。 */
		function readWorkspaceGroupsCache(storage) {
			if (storage === void 0) return {
				workspaceGroups: [],
				pendingHostSync: false
			};
			try {
				const value = JSON.parse(readMigratedItem(storage, WORKSPACE_GROUPS_STORAGE_KEY) ?? "{\"version\":1,\"workspaceGroups\":[],\"pendingHostSync\":false}");
				if (value === null || typeof value !== "object") return {
					workspaceGroups: [],
					pendingHostSync: false
				};
				const record = value;
				const workspaceGroups = record.version === 1 ? parseStoredWorkspaceGroups(record.workspaceGroups) : void 0;
				if (workspaceGroups === void 0 || typeof record.pendingHostSync !== "boolean") return {
					workspaceGroups: [],
					pendingHostSync: false
				};
				return {
					workspaceGroups,
					pendingHostSync: record.pendingHostSync
				};
			} catch {
				return {
					workspaceGroups: [],
					pendingHostSync: false
				};
			}
		}
		function saveWorkspaceGroupsCache(storage, groups, pendingHostSync) {
			if (storage === void 0) return;
			const workspaceGroups = parseStoredWorkspaceGroups([...groups]);
			if (workspaceGroups === void 0) return;
			if (workspaceGroups.length > 0 && workspaceGroups.every((group) => group.workspaceIds.length === 0) && (storage.getItem(WORKSPACE_GROUPS_STORAGE_KEY) ?? "").includes("\"workspaceIds\":[\"")) return;
			try {
				storage.setItem(WORKSPACE_GROUPS_STORAGE_KEY, JSON.stringify({
					version: 1,
					workspaceGroups,
					pendingHostSync
				}));
			} catch {}
		}
		const SESSION_UNREAD_STORAGE_KEY = "dsh.session-unread.v1";
		function normalizeSessionIds(ids) {
			return [...new Set(ids.filter((id) => id.trim() !== ""))];
		}
		function toggleSessionId(ids, sessionId) {
			return ids.includes(sessionId) ? ids.filter((id) => id !== sessionId) : [sessionId, ...ids.filter((id) => id !== sessionId)];
		}
		/** 返回本次刷新中结束、且不在当前会话中的后台会话。 */
		function completedBackgroundSessionIds(previous, current, currentSessionId) {
			return Object.entries(current).flatMap(([id, running]) => previous[id] === true && running !== true && id !== currentSessionId ? [id] : []);
		}
		function readSessionIds(storage, key) {
			if (storage === void 0) return [];
			try {
				const value = JSON.parse(storage.getItem(key) ?? "{\"version\":1,\"ids\":[]}");
				if (value === null || typeof value !== "object") return [];
				const ids = value.ids;
				return Array.isArray(ids) && ids.every((id) => typeof id === "string") ? normalizeSessionIds(ids) : [];
			} catch {
				return [];
			}
		}
		function writeSessionIds(storage, key, ids) {
			if (storage === void 0) return;
			try {
				storage.setItem(key, JSON.stringify({
					version: 1,
					ids: normalizeSessionIds(ids)
				}));
			} catch {}
		}
		/** 把悬停卡片限制在视口内，避免贴边裁切。 */
		function clampHoverCardPosition(left, top, width, height, viewportWidth, viewportHeight) {
			const pad = 8;
			return {
				left: Math.min(Math.max(left, pad), Math.max(pad, viewportWidth - width - pad)),
				top: Math.min(Math.max(top, pad), Math.max(pad, viewportHeight - height - pad))
			};
		}
		/** 从行元素算出卡片出现在右侧的初始坐标。 */
		function hoverCardAnchor(rect) {
			return {
				left: rect.right + 8,
				top: rect.top
			};
		}
		const HOUR = 3600;
		const DAY = HOUR * 24;
		const WEEK = DAY * 7;
		const MONTH = DAY * 30;
		const YEAR = DAY * 365;
		function formatRelativeTime(updatedAt, t, now, justNow) {
			const seconds = Math.max(0, Math.floor((now - updatedAt) / 1e3));
			if (seconds < 60) return t(justNow);
			if (seconds < HOUR) return t("time.minutes", { count: Math.floor(seconds / 60) });
			if (seconds < DAY) return t("time.hours", { count: Math.floor(seconds / HOUR) });
			if (seconds < WEEK) return t("time.days", { count: Math.floor(seconds / DAY) });
			if (seconds < MONTH) return t("time.weeks", { count: Math.floor(seconds / WEEK) });
			if (seconds < YEAR) return t("time.months", { count: Math.floor(seconds / MONTH) });
			return t("time.years", { count: Math.floor(seconds / YEAR) });
		}
		/** 悬停卡片右上角。分档与 ChatGPT `$wa` 一致；英文刚刚用 Just now。 */
		function formatHoverTime(updatedAt, t, now = Date.now()) {
			return formatRelativeTime(updatedAt, t, now, "time.justNow");
		}
		/** 会话行右侧。分档相同；英文刚刚用 now，避免挤占标题。 */
		function formatCompactTime(updatedAt, t, now = Date.now()) {
			return formatRelativeTime(updatedAt, t, now, "time.justNowShort");
		}
		const SHARED_NOW_INTERVAL_MS = 6e4;
		/** 对齐到下一个整档，避免「刚刚」在整分钟边界之后还多停将近一轮。 */
		function msUntilNextNowTick(now, intervalMs = SHARED_NOW_INTERVAL_MS) {
			const remainder = now % intervalMs;
			return remainder === 0 ? intervalMs : intervalMs - remainder;
		}
		const listeners = /* @__PURE__ */ new Set();
		let sharedNow = Date.now();
		let timeoutId = 0;
		let intervalId = 0;
		let cancelled = true;
		function publish(now) {
			sharedNow = now;
			for (const listener of listeners) listener();
		}
		function startClock() {
			cancelled = false;
			timeoutId = window.setTimeout(() => {
				if (cancelled) return;
				publish(Date.now());
				intervalId = window.setInterval(() => {
					publish(Date.now());
				}, SHARED_NOW_INTERVAL_MS);
				if (cancelled) {
					window.clearInterval(intervalId);
					intervalId = 0;
				}
			}, msUntilNextNowTick(Date.now()));
		}
		function stopClock() {
			cancelled = true;
			window.clearTimeout(timeoutId);
			window.clearInterval(intervalId);
			timeoutId = 0;
			intervalId = 0;
		}
		function subscribe(listener) {
			if (listeners.size === 0) {
				sharedNow = Date.now();
				startClock();
			}
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
				if (listeners.size === 0) stopClock();
			};
		}
		function getSnapshot() {
			return sharedNow;
		}
		/** 模块级当前时刻。几棵树挂着都只走一套定时器，每分钟刷新一次。 */
		function useSharedNow() {
			return (0, react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
		}
		const HEADER_PROJECT_TIP_EVENT = "dcu-header-project-tip";
		const HEADER_SESSION_MENU_EVENT = "dcu-header-session-menu";
		const HOVER_TIP_SHOW_DELAY_MS = 1e3;
		const WORKSPACE_HOVER_CARD_ESTIMATED_HEIGHT = 152;
		const HoverDispatchContext = (0, react.createContext)({
			showTip: () => {},
			hideTip: () => {},
			dismissTip: () => {},
			keepTip: () => {},
			isShowing: () => false
		});
		const HoverValueContext = (0, react.createContext)(void 0);
		/** 悬停状态放在独立 Provider 里，读 tip 的卡片会更新，树组件只拿稳定的 dispatch。 */
		function HoverShell({ blocked = false, children }) {
			const [hoverTip, setHoverTip] = (0, react.useState)();
			const hideTipTimer = (0, react.useRef)();
			const showTipTimer = (0, react.useRef)();
			const pendingTip = (0, react.useRef)();
			const blockedRef = (0, react.useRef)(blocked);
			blockedRef.current = blocked;
			const tipRef = (0, react.useRef)(hoverTip);
			tipRef.current = hoverTip;
			const place = (tip) => ({
				...tip,
				...clampHoverCardPosition(tip.left, tip.top, tip.kind === "workspace" ? 316 : 248, tip.kind === "workspace" ? WORKSPACE_HOVER_CARD_ESTIMATED_HEIGHT : 148, window.innerWidth, window.innerHeight)
			});
			const dispatch = (0, react.useMemo)(() => ({
				showTip: (tip, options) => {
					if (blockedRef.current) return;
					if (hideTipTimer.current !== void 0) {
						window.clearTimeout(hideTipTimer.current);
						hideTipTimer.current = void 0;
					}
					pendingTip.current = tip;
					if (options?.immediate === true || tipRef.current !== void 0) {
						if (showTipTimer.current !== void 0) {
							window.clearTimeout(showTipTimer.current);
							showTipTimer.current = void 0;
						}
						setHoverTip(place(tip));
						return;
					}
					if (showTipTimer.current !== void 0) window.clearTimeout(showTipTimer.current);
					showTipTimer.current = window.setTimeout(() => {
						showTipTimer.current = void 0;
						const next = pendingTip.current;
						if (blockedRef.current || next === void 0) return;
						setHoverTip(place(next));
					}, HOVER_TIP_SHOW_DELAY_MS);
				},
				hideTip: () => {
					pendingTip.current = void 0;
					if (showTipTimer.current !== void 0) {
						window.clearTimeout(showTipTimer.current);
						showTipTimer.current = void 0;
					}
					if (hideTipTimer.current !== void 0) window.clearTimeout(hideTipTimer.current);
					hideTipTimer.current = window.setTimeout(() => {
						setHoverTip(void 0);
					}, 120);
				},
				dismissTip: () => {
					pendingTip.current = void 0;
					if (showTipTimer.current !== void 0) {
						window.clearTimeout(showTipTimer.current);
						showTipTimer.current = void 0;
					}
					if (hideTipTimer.current !== void 0) {
						window.clearTimeout(hideTipTimer.current);
						hideTipTimer.current = void 0;
					}
					setHoverTip(void 0);
				},
				keepTip: () => {
					if (hideTipTimer.current !== void 0) {
						window.clearTimeout(hideTipTimer.current);
						hideTipTimer.current = void 0;
					}
				},
				isShowing: (kind, id) => tipRef.current?.kind === kind && tipRef.current.id === id
			}), []);
			(0, react.useEffect)(() => () => {
				if (hideTipTimer.current !== void 0) window.clearTimeout(hideTipTimer.current);
				if (showTipTimer.current !== void 0) window.clearTimeout(showTipTimer.current);
			}, []);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HoverDispatchContext.Provider, {
				value: dispatch,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HoverValueContext.Provider, {
					value: hoverTip,
					children
				})
			});
		}
		function useHoverDispatch() {
			return (0, react.useContext)(HoverDispatchContext);
		}
		function useHoverValue() {
			return (0, react.useContext)(HoverValueContext);
		}
		/** 只订阅悬停值，避免工作区树随鼠标移动整树重绘。 */
		function WorkspaceHoverCard({ t, onEditWorkspace, onToggleWorkspacePin }) {
			const hoverTip = useHoverValue();
			const { keepTip, hideTip, dismissTip } = useHoverDispatch();
			(0, react.useEffect)(() => {
				if (hoverTip === void 0) return;
				const onPointerDown = (event) => {
					const target = event.target;
					if (!(target instanceof Element)) return;
					if (target.closest(".dcu-wb-tip") !== null || target.closest("[data-dcu-title-folder]") !== null || target.closest(".dcu-wb-project-head") !== null) return;
					dismissTip();
				};
				window.addEventListener("pointerdown", onPointerDown, true);
				return () => {
					window.removeEventListener("pointerdown", onPointerDown, true);
				};
			}, [hoverTip, dismissTip]);
			if (hoverTip === void 0) return null;
			const workspace = hoverTip.kind === "workspace";
			const workspaceId = workspace ? hoverTip.id : void 0;
			const taskSummary = hoverTip.unreadCount !== void 0 && hoverTip.unreadCount > 0 ? t("workspace.taskSummary", {
				count: hoverTip.count ?? 0,
				unreadCount: hoverTip.unreadCount
			}) : t("workspace.taskCount", { count: hoverTip.count ?? 0 });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `dcu-wb-tip${workspace ? " dcu-wb-tip-workspace" : ""}`,
				style: {
					left: hoverTip.left,
					top: hoverTip.top
				},
				onMouseEnter: keepTip,
				onMouseLeave: hideTip,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dcu-wb-tip-title",
						children: [
							workspace && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dcu-wb-folder",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderCloseMedium, { size: 16 })
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dcu-wb-tip-title-main",
								children: hoverTip.title
							}),
							workspaceId !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dcu-wb-tip-pin",
								"aria-label": t(hoverTip.pinned === true ? "workspace.unpin" : "workspace.pin"),
								onClick: () => {
									onToggleWorkspacePin(workspaceId);
									dismissTip();
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PinIcon, {})
							}) : hoverTip.time !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dcu-wb-tip-time",
								children: hoverTip.time
							})
						]
					}),
					workspace && hoverTip.count !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dcu-wb-tip-meta",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MessageCircle, {
							"aria-hidden": "true",
							size: 16,
							strokeWidth: 1.5
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: taskSummary })]
					}),
					workspace && hoverTip.path !== void 0 && hoverTip.path !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dcu-wb-tip-row dcu-wb-tip-path",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dcu-wb-folder",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderCloseMedium, { size: 16 })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dcu-wb-tip-path-copy",
							children: hoverTip.path
						})]
					}),
					!workspace && hoverTip.project !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dcu-wb-tip-row",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dcu-wb-folder",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderCloseMedium, { size: 16 })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: hoverTip.project })]
					}),
					!workspace && hoverTip.branch !== void 0 && hoverTip.branch !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dcu-wb-tip-row",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dcu-wb-folder",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconBranchOutlineMedium, { size: 16 })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: hoverTip.branch })]
					}),
					workspaceId !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: "dcu-wb-tip-sep" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "dcu-wb-tip-edit",
						onClick: () => {
							onEditWorkspace(workspaceId, hoverTip.title);
							dismissTip();
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSettingsOutlineMedium, { size: 16 }), t("workspace.edit")]
					})] })
				]
			});
		}
		const AUTOMATION_SESSION_PREFIX = "dsh-automation-session-";
		function isScheduleSession(id, _title) {
			return id.startsWith(AUTOMATION_SESSION_PREFIX);
		}
		/** 任务树只保留普通会话，频道和定时会话各走自己的页签。 */
		function isTaskSession(session) {
			if (session.origin === "subagent" || session.origin === "im" || session.blank === true) return false;
			if (isChannelSession(session.id)) return false;
			return !isScheduleSession(session.id, session.displayTitle ?? session.title ?? "");
		}
		/**
		* 对齐本机 Codex 26.915.4065.0 的项目会话列表。
		* 未展开时显示 5 条；展开后每次再加 10 条。按钮文案保持「展开显示」，全部露出后消失。
		* 当前会话落在窗口外时追加到末尾。
		*/
		function projectSessionWindow(ids, state, forcedId) {
			const page = state.page < 1 ? 1 : state.page;
			const limit = state.expanded ? 5 + 10 * page : 5;
			const head = ids.slice(0, limit);
			const visible = forcedId !== void 0 && ids.includes(forcedId) && !head.includes(forcedId) ? [...head, forcedId] : head;
			return {
				ids: visible,
				showMore: visible.length < ids.length
			};
		}
		/**
		* 折叠项目文件夹时清掉「展开显示」。
		* 安装包 i$n：文件夹从展开变为折叠时，对 `project:${id}` 调用 sE(..., false)。
		*/
		function collapseProjectSessionWindow() {
			return {
				expanded: false,
				page: 1
			};
		}
		/** 第一次展开把页码设为 1（可见 15 条），之后每点一次页码加 1。 */
		function nextProjectSessionWindow(state) {
			const current = state ?? {
				expanded: false,
				page: 1
			};
			if (!current.expanded) return {
				expanded: true,
				page: 1
			};
			return {
				expanded: true,
				page: current.page + 1
			};
		}
		/**
		* 会话行蓝线的落点：只在被悬停的那一行下方，且仅当它后面那条会话被折起或不存在。
		* 下一行仍可见时交给它自己的 before 线，避免两条平行蓝线。
		*/
		function sessionDropAfterRowId(drop, renderedIds) {
			const hoveredId = drop?.hoveredId;
			if (hoveredId === void 0 || !renderedIds.includes(hoveredId)) return void 0;
			const beforeId = drop?.beforeId;
			if (beforeId !== void 0 && renderedIds.includes(beforeId)) return void 0;
			return hoveredId;
		}
		/** 过滤不应出现在工作区树中的会话。 */
		function visibleSessionIds(ids, byId, archivedIds) {
			const archived = new Set(archivedIds);
			return ids.filter((id) => {
				const session = byId[id];
				return session !== void 0 && !archived.has(id) && isTaskSession({
					...session,
					id: session.id || id
				});
			});
		}
		/** 没有归属任何项目的普通会话，放到「最近」。 */
		function ungroupedSessionIds(ids, byId, assignedIds, archivedIds) {
			const assigned = new Set(assignedIds);
			return visibleSessionIds(ids, byId, archivedIds).filter((id) => !assigned.has(id));
		}
		/** 将一个项目或会话移到指定项之前；省略锚点时追加到末尾。 */
		function moveBefore(ids, id, beforeId) {
			if (!ids.includes(id) || beforeId === id) return [...ids];
			const next = ids.filter((item) => item !== id);
			const index = beforeId === void 0 ? next.length : next.indexOf(beforeId);
			next.splice(index < 0 ? next.length : index, 0, id);
			return next;
		}
		/**
		* 复刻 Codex 的排序落点：先从当前列表移除被拖项，再把落点表示成“插到谁之前”。
		* null 表示悬停自身或最终顺序不变，此时不显示蓝线，也不执行排序。
		*/
		function reorderDropBeforeId(ids, draggedId, hoveredId, after) {
			if (draggedId === hoveredId || !ids.includes(hoveredId)) return null;
			const remaining = ids.filter((id) => id !== draggedId);
			const hoveredIndex = remaining.indexOf(hoveredId);
			if (hoveredIndex < 0) return null;
			const beforeId = after ? remaining[hoveredIndex + 1] : hoveredId;
			if (!ids.includes(draggedId)) return beforeId;
			return moveBefore(ids, draggedId, beforeId).every((id, index) => id === ids[index]) ? null : beforeId;
		}
		/**
		* 置顶标题区与首项目的上半区都表示“插到第一项之前”，因此必须共用同一条指示线。
		* 非空列表把指示线贴到首项目顶部；空列表才使用独立的起始占位线。
		*/
		function pinnedHeaderDropIndicator(ids) {
			const workspaceId = ids[0];
			return workspaceId === void 0 ? { kind: "empty" } : {
				kind: "workspace",
				workspaceId
			};
		}
		/**
		* 空置顶没有项目行可自行计算落点，松手时 dragleave 又常把 relatedTarget 置空并清掉蓝线。
		* 只要这次 drop 发生在置顶区，空列表也必须把项目置顶。
		*/
		function resolvePinnedSectionDrop(draggedWorkspace, target, pinnedEmpty) {
			if (draggedWorkspace === void 0) return void 0;
			if (target?.zone === "pinned") return {
				id: draggedWorkspace,
				beforeId: target.beforeId
			};
			return pinnedEmpty ? { id: draggedWorkspace } : void 0;
		}
		/** 按指定 id 顺序取出对应项；未出现在 ids 中的项丢弃。 */
		function orderByIds(items, ids, idOf) {
			const byId = new Map(items.map((item) => [idOf(item), item]));
			return ids.flatMap((id) => {
				const item = byId.get(id);
				return item === void 0 ? [] : [item];
			});
		}
		/** 展开移动目标的全部父级，保证页面重载并选中会话后该行仍然可见。 */
		function expandedForSessionMove(current, target) {
			const next = { ...current };
			if (target.pinned) {
				next["section:pinned"] = true;
				next[`pin:${target.workspaceId}`] = true;
				return next;
			}
			next["section:projects"] = true;
			next[target.workspaceId] = true;
			if (target.groupId !== void 0) next[`workspace-group:${target.groupId}`] = true;
			else if (target.hasGroups) next["workspace-group:ungrouped"] = true;
			return next;
		}
		function workspaceIdForSession(workspaces, sessionId) {
			return workspaces.find((workspace) => workspace.sessionIds.some((id) => String(id) === sessionId))?.workspaceId;
		}
		/** 打开或闭合只跟展开状态走；当前会话所在项目额外使用当前色。 */
		function projectFolderPresentation(isExpanded, containsCurrent) {
			return {
				open: isExpanded,
				current: containsCurrent
			};
		}
		/** 当前会话变化时展开所属项目或「最近」；会话尚未进入树则保持原展开状态。 */
		function expandedForCurrentSession(current, sessionId, tree) {
			if (sessionId === void 0 || sessionId === "") return { ...current };
			const workspaceId = workspaceIdForSession(tree.workspaces, sessionId);
			if (workspaceId !== void 0) return expandedForSessionMove(current, {
				workspaceId: String(workspaceId),
				pinned: tree.pinnedWorkspaceIds.includes(String(workspaceId)),
				groupId: tree.groups.find((group) => group.workspaceIds.includes(String(workspaceId)))?.id,
				hasGroups: tree.groups.length > 0
			});
			if (tree.recentIds.includes(sessionId)) return {
				...current,
				"section:recent": true
			};
			return { ...current };
		}
		/** 仅提供真正改变归属的目标；未分组目标固定排在自定义分组之后。 */
		function workspaceGroupMoveTargets(groups, workspaceId) {
			const currentGroupId = groups.find((group) => group.workspaceIds.includes(workspaceId))?.id;
			const targets = groups.filter((group) => group.id !== currentGroupId).map((group) => ({
				groupId: group.id,
				title: group.title
			}));
			if (currentGroupId !== void 0) targets.push({
				groupId: void 0,
				title: void 0
			});
			return targets;
		}
		const SESSION_DRAG_TYPE = "application/x-dcu-session";
		const WORKSPACE_DRAG_TYPE = "application/x-dcu-workspace";
		const WORKSPACE_GROUP_DRAG_TYPE = "application/x-dcu-workspace-group";
		const SESSION_DRAG_PREFIX = "dcu-session:";
		const WORKSPACE_DRAG_PREFIX = "dcu-workspace:";
		const WORKSPACE_GROUP_DRAG_PREFIX = "dcu-workspace-group:";
		function textPayload(data) {
			try {
				return data?.getData("text/plain") ?? "";
			} catch {
				return "";
			}
		}
		/** 写入会话拖拽载荷；drop 时以这个为准，不依赖尚未刷新的 React 状态。 */
		function writeSessionDrag(data, sessionId, title) {
			data.effectAllowed = "move";
			data.setData("text/plain", `${SESSION_DRAG_PREFIX}${sessionId}`);
			data.setData(SESSION_DRAG_TYPE, sessionId);
		}
		function writeWorkspaceDrag(data, workspaceId, title) {
			data.effectAllowed = "move";
			data.setData("text/plain", `${WORKSPACE_DRAG_PREFIX}${workspaceId}`);
			data.setData(WORKSPACE_DRAG_TYPE, workspaceId);
		}
		function writeWorkspaceGroupDrag(data, groupId, title) {
			data.effectAllowed = "move";
			data.setData("text/plain", `${WORKSPACE_GROUP_DRAG_PREFIX}${groupId}`);
			data.setData(WORKSPACE_GROUP_DRAG_TYPE, groupId);
		}
		function readSessionDrag(data, fallback) {
			try {
				const typed = data?.getData(SESSION_DRAG_TYPE);
				if (typed !== void 0 && typed.trim() !== "") return typed;
			} catch {}
			const text = textPayload(data);
			if (text.startsWith(SESSION_DRAG_PREFIX)) return text.slice(12);
			return fallback !== void 0 && fallback.trim() !== "" ? fallback : void 0;
		}
		function sessionDropAction(sourceWorkspaceId, targetWorkspaceId) {
			return sourceWorkspaceId !== void 0 && sourceWorkspaceId === targetWorkspaceId ? "reorder" : "move";
		}
		function readWorkspaceGroupDrag(data, fallback) {
			if (readSessionDrag(data) !== void 0) return void 0;
			try {
				const typed = data?.getData(WORKSPACE_GROUP_DRAG_TYPE);
				if (typed !== void 0 && typed.trim() !== "") return typed;
			} catch {}
			const text = textPayload(data);
			if (text.startsWith(WORKSPACE_GROUP_DRAG_PREFIX)) return text.slice(20);
			return fallback !== void 0 && fallback.trim() !== "" ? fallback : void 0;
		}
		/** 会话拖拽优先；有会话载荷时不得再把父项目置顶。 */
		function readWorkspaceDrag(data, fallback) {
			if (readSessionDrag(data) !== void 0) return void 0;
			if (readWorkspaceGroupDrag(data) !== void 0) return void 0;
			try {
				const typed = data?.getData(WORKSPACE_DRAG_TYPE);
				if (typed !== void 0 && typed.trim() !== "") return typed;
			} catch {}
			const text = textPayload(data);
			if (text.startsWith(WORKSPACE_DRAG_PREFIX)) return text.slice(14);
			return fallback !== void 0 && fallback.trim() !== "" ? fallback : void 0;
		}
		function hasStartSession(value) {
			return value !== null && typeof value === "object" && "startSession" in value && typeof value.startSession === "function";
		}
		/** 旧版提供聚合字段；alpha.5 起由工作区和会话两个 Store 分别报告基线阶段。 */
		function workspaceBaselinesReady(workspaces, sessions) {
			if ("baselinesReady" in workspaces) return workspaces.baselinesReady === true;
			return "phase" in workspaces && workspaces.phase === "ready" && "phase" in sessions && sessions.phase === "ready";
		}
		const WORKSPACE_GROUP_ERROR_KEYS = {
			"group-invalid": "errors.groupInvalid",
			"workspace-invalid": "errors.workspaceInvalid",
			"group-missing": "errors.groupMissing",
			"order-anchor-missing": "errors.orderAnchorMissing"
		};
		const HOST_ACTION_DEFAULT_KEYS = {
			rename: "sessions.renameFailed",
			delete: "sessions.deleteFailed",
			archive: "sessions.archiveFailed",
			fork: "sessions.forkFailed"
		};
		const HOST_ACTION_ERROR_KEYS = {
			rename: {
				"session/not-found": "sessions.unknown",
				"session/title-invalid": "sessions.renameInvalid"
			},
			delete: { "session/not-found": "sessions.unknown" },
			archive: { "session/not-found": "sessions.unknown" },
			fork: {
				"session/not-found": "sessions.unknown",
				"session/fork-unavailable": "sessions.forkUnavailable"
			}
		};
		/** 仅显式构造的本地化错误允许原样进入界面。 */
		var UserFacingError = class extends Error {};
		/** 保留 Host 结构化失败及操作语境，界面只消费受控映射。 */
		var HostActionError = class extends Error {
			action;
			reason;
			name = "HostActionError";
			constructor(action, reason) {
				super(`Host ${action} 操作失败`);
				this.action = action;
				this.reason = reason;
			}
		};
		function objectRecord(value) {
			return value !== null && typeof value === "object" ? value : void 0;
		}
		/** DSH 明确要求跨 bundle 按结构标记识别 RemoteFailure，不能使用 instanceof。 */
		function remoteFailureCode(value) {
			const seen = /* @__PURE__ */ new Set();
			let current = value;
			while (true) {
				const record = objectRecord(current);
				if (record === void 0 || seen.has(record)) return void 0;
				seen.add(record);
				if (record.isDSHRemoteError === true && typeof record.code === "string") return record.code;
				current = record.rpcError;
			}
		}
		function diagnosticMessage(value) {
			if (value instanceof Error) return value.message;
			const record = objectRecord(value);
			return typeof record?.message === "string" ? record.message : void 0;
		}
		function hostActionErrorKey(error) {
			const code = remoteFailureCode(error.reason);
			if (code !== void 0) {
				const key = HOST_ACTION_ERROR_KEYS[error.action][code];
				if (key !== void 0) return key;
			}
			if (error.action === "delete" && diagnosticMessage(error.reason)?.includes("UNKNOWN_SESSION") === true) return "sessions.unknown";
			return HOST_ACTION_DEFAULT_KEYS[error.action];
		}
		/** 将业务错误映射为当前语言，未知底层错误统一脱敏。 */
		function userErrorText(error, t) {
			const requestKey = businessRequestErrorKey(error);
			if (requestKey !== void 0) return t(requestKey);
			if (error instanceof UserFacingError) return error.message;
			if (error instanceof WorkspaceGroupError) return t(WORKSPACE_GROUP_ERROR_KEYS[error.code]);
			if (error instanceof HostActionError) return t(hostActionErrorKey(error));
			return t("errors.generic");
		}
		const MOVE_ACTION_PREFIX = "move-session:";
		function parseMoveSessionActionId(actionId) {
			if (!actionId.startsWith(MOVE_ACTION_PREFIX)) return void 0;
			try {
				const workspaceId = decodeURIComponent(actionId.slice(13));
				return workspaceId === "" ? void 0 : workspaceId;
			} catch {
				return;
			}
		}
		/** 按项目顺序归档会话；失败后停止，交由调用方显示并允许用户重试。 */
		async function archiveWorkspaceSessions(sessionIds, archiveSession) {
			for (const sessionId of new Set(sessionIds)) await archiveSession(sessionId);
		}
		const ROWS = ".dcu-wb-section-head,.dcu-wb-collection-head,.dcu-wb-project-head,.dcu-wb-session,.dcu-wb-nochat,.dcu-wb-empty";
		const TARGETS = ".dcu-wb-drop,.dcu-wb-group-order-drop";
		function measureWorkspaceDropIndicator(root, onTargets) {
			const measured = Array.from(root.querySelectorAll(TARGETS)).filter((node) => node.closest("[data-open=false]") === null).map((target) => ({
				target,
				rect: measureTarget(root, target)
			})).filter((item) => item.rect !== void 0);
			const unique = measured.filter((item, index) => !measured.slice(0, index).some((previous) => previous.rect.top === item.rect.top && previous.rect.left === item.rect.left && previous.rect.width === item.rect.width));
			onTargets?.(unique.map((item) => item.target));
			return unique[0]?.rect;
		}
		function measureTarget(root, target) {
			const section = target.closest(".dcu-wb-section") ?? root;
			const rows = Array.from(section.querySelectorAll(ROWS)).filter((node) => node.closest("[data-open=false]") === null).map((node) => ({
				node,
				rect: node.getBoundingClientRect()
			})).filter((row) => row.rect.height > 0 && row.rect.width > 0);
			const owned = rows.filter((row) => row.node === target || target.contains(row.node));
			const after = target.classList.contains("dcu-wb-drop-after");
			let upper;
			let lower;
			let anchor = target.getBoundingClientRect();
			if (owned.length > 0) {
				const edge = after ? owned[owned.length - 1] : owned[0];
				const index = rows.indexOf(edge);
				anchor = edge.rect;
				upper = after ? edge.rect.bottom : rows[index - 1]?.rect.bottom;
				lower = after ? rows[index + 1]?.rect.top : edge.rect.top;
			} else if (target.matches(".dcu-wb-pin-start,.dcu-wb-pin-end")) {
				if (anchor.width <= 0 || anchor.height <= 0) return void 0;
				const itemRows = rows.filter((row) => !row.node.matches(".dcu-wb-section-head,.dcu-wb-empty,.dcu-wb-nochat"));
				if (target.matches(".dcu-wb-pin-end") && itemRows.length > 0) {
					const last = itemRows[itemRows.length - 1];
					anchor = last.rect;
					upper = last.rect.bottom;
					lower = rows.find((row) => row.rect.top >= last.rect.bottom - .5)?.rect.top;
				} else if (target.matches(".dcu-wb-pin-start") && itemRows.length > 0) {
					const first = itemRows[0];
					anchor = first.rect;
					lower = first.rect.top;
					upper = rows.filter((row) => row.rect.bottom <= first.rect.top + .5).at(-1)?.rect.bottom;
				} else {
					upper = rows.filter((row) => row.rect.bottom <= anchor.top).at(-1)?.rect.bottom;
					lower = rows.find((row) => row.rect.top >= anchor.bottom)?.rect.top;
					if (lower === void 0) lower = anchor.bottom;
					if (upper === void 0) upper = anchor.top;
				}
			} else return void 0;
			const center = upper === void 0 ? lower - 4 : lower === void 0 ? upper + 4 : (upper + lower) / 2;
			const box = root.getBoundingClientRect();
			return {
				top: center - box.top - root.clientTop + root.scrollTop - 4,
				left: anchor.left - box.left - root.clientLeft + root.scrollLeft + 4,
				width: Math.max(0, anchor.width - 12)
			};
		}
		/** 仅拖拽期间刷新，滚动、折叠动画和尺寸变化都使用当前帧的布局；结束时完整清理。 */
		function mountWorkspaceDropIndicator(root) {
			const line = root.ownerDocument.createElement("div");
			line.className = "dcu-wb-drop-indicator";
			line.setAttribute("aria-hidden", "true");
			root.append(line);
			root.dataset.dropIndicator = "measured";
			const view = root.ownerDocument.defaultView;
			let frame = 0;
			let previous = "";
			let previousConflict = [];
			const update = () => {
				const rect = measureWorkspaceDropIndicator(root, (targets) => {
					const conflict = targets.length > 1 ? targets : [];
					if (conflict.length > 1 && (conflict.length !== previousConflict.length || conflict.some((target, index) => target !== previousConflict[index]))) console.warn("dsh-best-workspace 拖拽存在多个有效落点，请检查跨区状态清理。", { count: conflict.length });
					previousConflict = conflict;
				});
				const next = rect === void 0 ? "" : `${rect.top},${rect.left},${rect.width}`;
				line.hidden = rect === void 0;
				if (rect !== void 0 && next !== previous) {
					line.style.top = `${rect.top}px`;
					line.style.left = `${rect.left}px`;
					line.style.width = `${rect.width}px`;
				}
				previous = next;
				frame = view.requestAnimationFrame(update);
			};
			update();
			return () => {
				view.cancelAnimationFrame(frame);
				line.remove();
				delete root.dataset.dropIndicator;
			};
		}
		const DISCLOSURE_EXIT_MS = 180;
		function NewSessionIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SquarePen, {
				"aria-hidden": "true",
				size: 16,
				strokeWidth: 1.5
			});
		}
		function CreateGroupIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconProjectAddOutlineMedium, { size: 16 });
		}
		function AddWorkspaceIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Plus, {
				"aria-hidden": "true",
				size: 16,
				strokeWidth: 1.5
			});
		}
		/** 使用独立节点生成稳定的拖拽预览，避免浏览器把目标高亮和操作按钮截入默认快照。 */
		function setDragPreview(dataTransfer, title, icon) {
			const preview = document.createElement("div");
			preview.className = "dcu-wb-drag-ghost";
			if (icon !== void 0 && icon !== null) {
				const previewIcon = icon.cloneNode(true);
				previewIcon.className = "dcu-wb-drag-ghost-icon";
				previewIcon.setAttribute("aria-hidden", "true");
				preview.appendChild(previewIcon);
			}
			const previewTitle = document.createElement("span");
			previewTitle.className = "dcu-wb-drag-ghost-title";
			previewTitle.textContent = sessionTitleLine(title);
			preview.appendChild(previewTitle);
			document.body.appendChild(preview);
			preview.offsetWidth;
			dataTransfer.setDragImage(preview, 16, 15);
			window.requestAnimationFrame(() => {
				preview.remove();
			});
		}
		function animateDisclosure(body, wasOpen, open) {
			if (wasOpen === open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return void 0;
			const height = `${body.scrollHeight}px`;
			const from = wasOpen ? {
				height,
				opacity: 1,
				transform: "translateY(0)"
			} : {
				height: "0px",
				opacity: 0,
				transform: "translateY(-2px)"
			};
			const to = open ? {
				height,
				opacity: 1,
				transform: "translateY(0)"
			} : {
				height: "0px",
				opacity: 0,
				transform: "translateY(-2px)"
			};
			return body.animate([from, to], {
				duration: DISCLOSURE_EXIT_MS,
				easing: "cubic-bezier(.16, 1, .3, 1)",
				fill: "none"
			});
		}
		/** 所有可折叠层级使用同一套原生高度动画，兼容宿主内核对 auto 高度过渡的差异。 */
		function DisclosureBody({ className, children, open }) {
			const bodyRef = (0, react.useRef)(null);
			const previousOpen = (0, react.useRef)(open);
			(0, react.useLayoutEffect)(() => {
				const body = bodyRef.current;
				if (body === null) return;
				body.inert = !open;
				const animation = animateDisclosure(body, previousOpen.current, open);
				previousOpen.current = open;
				return () => {
					animation?.cancel();
				};
			}, [open]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: bodyRef,
				className,
				"data-open": open,
				"aria-hidden": !open,
				children
			});
		}
		/** 顶层分区使用已有结构，通过统一监听器复用与项目、分组一致的原生动画。 */
		function useSectionDisclosureMotion(rootRef) {
			const previousOpen = (0, react.useRef)(/* @__PURE__ */ new WeakMap());
			(0, react.useLayoutEffect)(() => {
				const bodies = rootRef.current?.querySelectorAll(".dcu-wb-section-body") ?? [];
				for (const body of bodies) {
					const open = body.dataset.open === "true";
					const previous = previousOpen.current.get(body);
					previousOpen.current.set(body, open);
					body.inert = !open;
					if (previous !== void 0) animateDisclosure(body, previous, open);
				}
			});
		}
		function sameWorkspaceDropTarget(left, right) {
			if (left === void 0 || right === void 0) return left === right;
			if (left.zone !== right.zone) return false;
			if (left.zone === "group" && right.zone === "group") return left.groupId === right.groupId && left.beforeId === right.beforeId && left.ontoGroup === right.ontoGroup && left.crossGroup === right.crossGroup;
			if (left.zone === "ungrouped" && right.zone === "ungrouped") return left.beforeId === right.beforeId && left.ontoSection === right.ontoSection && left.crossGroup === right.crossGroup;
			return "beforeId" in left && "beforeId" in right && left.beforeId === right.beforeId;
		}
		function sameWorkspaceGroups(left, right) {
			return left.length === right.length && left.every((group, index) => group.id === right[index]?.id && group.title === right[index]?.title && sameIds(group.workspaceIds, right[index]?.workspaceIds ?? []));
		}
		function newWorkspaceGroupId() {
			if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return `group-${crypto.randomUUID()}`;
			return `group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
		}
		function workspaceGroupMoveActionId(groupId) {
			return `moveWorkspaceToGroup:${groupId ?? ""}`;
		}
		const stylesheet$4 = `
.dcu-wb{--dcu-wb-inset:8px;display:flex;flex:1;min-height:0;flex-direction:column;padding:4px var(--dcu-wb-inset) 8px;color:var(--dcu-sidebar-primary)}
.dcu-wb *{box-sizing:border-box}
.dcu-wb-tree{flex:1;min-height:0;overflow-x:hidden;overflow-y:auto;padding-bottom:16px;scrollbar-gutter:auto;scrollbar-width:none;user-select:none;-webkit-user-select:none}
.dcu-wb-tree::-webkit-scrollbar{display:none}
.dcu-wb-section+.dcu-wb-section{margin-top:12px}
.dcu-wb-section-head{position:relative;display:flex;align-items:center;min-height:24px;padding:0;border-radius:6px}.dcu-wb-section-head:hover .dcu-wb-actions{display:flex}.dcu-wb-section-label{position:relative;display:flex;align-items:center;gap:4px;flex:1;min-width:0;min-height:24px;border:0;padding:2px 4px 2px 12px;background:transparent;color:var(--dcu-sidebar-tertiary);font:13px/20px var(--dsw-font-family);font-weight:400;letter-spacing:0;text-align:left;cursor:pointer}.dcu-wb-section-caret{display:grid;place-items:center;flex:none;width:12px;height:12px;color:currentColor;opacity:0;transform:rotate(0deg);transform-origin:50% 50%;transition:opacity 120ms ease,transform 160ms ease}.dcu-wb-section-head .dcu-wb-section-caret{position:absolute;left:0;top:6px}.dcu-wb-section-caret svg{display:block}.dcu-wb-section-head:hover .dcu-wb-section-caret,.dcu-wb-section-label:focus-visible .dcu-wb-section-caret{opacity:.78}.dcu-wb-section-label[aria-expanded=true] .dcu-wb-section-caret{transform:rotate(90deg)}.dcu-wb-section-body{display:block}.dcu-wb-section-body[data-open=false]{display:none}.dcu-wb-section-body>div{min-height:0}.dcu-wb-section-body[data-open=true]>div{animation:dcu-wb-section-in 140ms cubic-bezier(.16,1,.3,1)}@keyframes dcu-wb-section-in{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.dcu-wb-section-caret{transition:none}.dcu-wb-section-body[data-open=true]>div{animation:none}}
.dcu-wb-project{position:relative;min-width:0}
/* 「在应用中打开」子菜单里的应用图标：14px 方形、不拉伸，与菜单文字基线对齐。 */
.dcu-wb-app-icon{display:block;width:14px;height:14px;object-fit:contain;border-radius:3px}
.dcu-wb-collection-head .dcu-wb-more{opacity:0;pointer-events:none}
.dcu-wb-collection-head:hover .dcu-wb-more,.dcu-wb-collection-head:focus-within .dcu-wb-more,.dcu-wb-collection-head .dcu-wb-more[aria-expanded=true]{opacity:1;pointer-events:auto}
@media (pointer:coarse){.dcu-wb-collection-head .dcu-wb-more{opacity:1;pointer-events:auto}}
.dcu-wb-collection-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dcu-wb-collection-actions{flex-shrink:0;width:20px}
.dcu-wb-collections{display:grid;min-width:0;gap:4px}.dcu-wb-collection,.dcu-wb-ungrouped{position:relative;min-width:0;overflow:visible}.dcu-wb-collection-head{display:flex;align-items:center;min-height:28px;padding:0 4px;border-radius:6px;transition:background 120ms ease}.dcu-wb-collection-head:hover,.dcu-wb-collection-head:focus-within,.dcu-wb-collection-head.dcu-wb-group-drop{background:var(--dcu-sidebar-hover)}.dcu-wb-collection-head.dcu-wb-group-drop{outline:1px solid var(--dsw-alias-state-business-primary)}.dcu-wb-collection-head[draggable=true],.dcu-wb-collection-head[draggable=true] .dcu-wb-collection-label{cursor:grab}.dcu-wb-collection-head[draggable=true]:active,.dcu-wb-collection-head[draggable=true]:active .dcu-wb-collection-label{cursor:grabbing}.dcu-wb-collection-label{display:flex;align-items:center;gap:5px;min-width:0;flex:1;border:0;padding:4px;background:transparent;color:var(--dcu-sidebar-primary);font:13px/20px var(--dsw-font-family);text-align:left;cursor:pointer}.dcu-wb-collection-label .dcu-wb-section-caret{position:static;order:-1;opacity:.78}.dcu-wb-collection-label[aria-expanded=true] .dcu-wb-section-caret{transform:rotate(90deg)}.dcu-wb-collection-count{margin-left:auto;color:var(--dcu-sidebar-secondary);font-variant-numeric:tabular-nums}.dcu-wb-collection-body{position:relative;min-width:0;padding-left:12px}.dcu-wb-collection-body::before{content:"";position:absolute;left:31px;top:0;bottom:8px;width:1px;background:var(--dcu-sidebar-border)}.dcu-wb-group-member{position:relative}.dcu-wb-group-member.dcu-wb-drop::before,.dcu-wb-collection.dcu-wb-group-order-drop::before,.dcu-wb-ungrouped.dcu-wb-group-order-drop::before{content:"";position:absolute;z-index:2;left:7px;right:8px;top:-8px;height:8px;pointer-events:none;background:radial-gradient(circle at 4px 50%,transparent 1.75px,var(--dsw-alias-state-business-primary) 2px 3.75px,transparent 4px),linear-gradient(var(--dsw-alias-state-business-primary),var(--dsw-alias-state-business-primary)) 10px 50%/calc(100% - 10px) 2px no-repeat}.dcu-wb-group-member.dcu-wb-drop-after::before{top:auto;bottom:-8px}.dcu-wb-collection-body .dcu-wb-project-head{padding-left:12px}
.dcu-wb-collection.dcu-wb-workspace-move-drop,.dcu-wb-ungrouped.dcu-wb-workspace-move-drop{border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 9%,transparent);outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:-2px}
.dcu-wb-project-head,.dcu-wb-session{position:relative;display:flex;align-items:center;gap:6px;width:100%;min-width:0;border-radius:10px;padding:0 8px;color:var(--dcu-sidebar-primary);cursor:pointer}
.dcu-wb-collection-body::before{left:calc(4px + 4px + 6px)}
.dcu-wb-project-head{height:30px;background:transparent;font:inherit;text-align:left}
.dcu-wb-project-head:hover,.dcu-wb-project-head.dcu-wb-menu-open,.dcu-wb-session:hover,.dcu-wb-session.dcu-wb-selected,.dcu-wb-session.dcu-wb-menu-open{background:var(--dcu-sidebar-hover)}.dcu-wb-project.dcu-wb-session-drop>.dcu-wb-project-head{border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 9%,transparent);outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:-2px}.dcu-wb-project.dcu-wb-session-move-drop{border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 9%,transparent);outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:-2px}.dcu-wb-project.dcu-wb-session-move-drop>.dcu-wb-project-head{background:transparent;outline:0}.dcu-wb-project-body>.dcu-wb-session:first-child,.dcu-wb-project-body>.dcu-wb-nochat:first-child{margin-top:4px}.dcu-wb-session+.dcu-wb-session{margin-top:2px}
.dcu-wb-project-head[draggable=true],.dcu-wb-session[draggable=true]{cursor:grab}
.dcu-wb-project-head[draggable=true]:active,.dcu-wb-session[draggable=true]:active{cursor:grabbing}
.dcu-wb-section,.dcu-wb-section:focus,.dcu-wb-section:focus-visible,.dcu-wb-project-head:focus,.dcu-wb-session:focus{outline:0}.dcu-wb-pinned-list{position:relative}.dcu-wb-pin-end,.dcu-wb-pin-start{position:absolute;left:0;right:0;height:8px;z-index:2;pointer-events:none}.dcu-wb-pin-end.dcu-wb-drop,.dcu-wb-pin-start.dcu-wb-drop{pointer-events:auto}.dcu-wb-pin-start{top:0}.dcu-wb-pin-end{bottom:-8px}.dcu-wb-project.dcu-wb-drop::before,.dcu-wb-session.dcu-wb-drop::before,.dcu-wb-pin-end.dcu-wb-drop::before,.dcu-wb-pin-start.dcu-wb-drop::before{content:"";position:absolute;z-index:2;left:7px;right:8px;top:-8px;height:8px;pointer-events:none;background:radial-gradient(circle at 4px 50%,transparent 1.75px,var(--dsw-alias-state-business-primary) 2px 3.75px,transparent 4px),linear-gradient(var(--dsw-alias-state-business-primary),var(--dsw-alias-state-business-primary)) 10px 50%/calc(100% - 10px) 2px no-repeat}.dcu-wb-pin-start.dcu-wb-drop::before{top:0}.dcu-wb-pinned-list>.dcu-wb-project:first-child.dcu-wb-drop::before{top:-4px}.dcu-wb-project.dcu-wb-drop-after::before,.dcu-wb-session.dcu-wb-drop-after::before{top:auto;bottom:-8px}.dcu-wb-dragging{opacity:.28}.dcu-wb-drag-ghost{position:fixed;top:8px;left:-9999px;z-index:10040;display:flex;align-items:center;gap:8px;max-width:220px;height:30px;padding:0 10px;border:1px solid var(--dcu-sidebar-border);border-radius:8px;background:var(--dcu-sidebar-hover);box-shadow:0 4px 12px color-mix(in srgb,CanvasText 18%,transparent);color:var(--dcu-sidebar-primary);font:14px/20px var(--dsw-font-family);white-space:nowrap;pointer-events:none}.dcu-wb-drag-ghost-icon{display:grid;place-items:center;flex:none;width:16px;height:16px;color:var(--dcu-sidebar-icon)}.dcu-wb-drag-ghost-icon svg{display:block;width:16px;height:16px}.dcu-wb-drag-ghost-title{min-width:0;overflow:hidden;text-overflow:ellipsis}
.dcu-wb-folder{display:grid;place-items:center;flex:none;width:16px;height:20px;color:var(--dcu-sidebar-icon)}.dcu-wb-folder.dcu-wb-folder-current{color:var(--dsw-alias-state-business-primary)}.dcu-wb-brand{display:block;width:16px;height:16px}
.dcu-wb-project-title,.dcu-wb-session-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;line-height:20px}
.dcu-wb-project-title{flex:1;font-weight:400;color:var(--dcu-sidebar-primary)}
.dcu-wb-session{position:relative;min-width:0;min-height:30px;gap:0;overflow:hidden;padding-left:30px;padding-right:22px}
.dcu-wb-session-title{flex:1;margin-left:0}.dcu-wb-session-title-text{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@media (prefers-reduced-motion:no-preference){.dcu-wb-session:hover .dcu-wb-session-title[data-overflow] .dcu-wb-session-title-text,.dcu-wb-session.dcu-wb-menu-open .dcu-wb-session-title[data-overflow] .dcu-wb-session-title-text{display:inline-block;width:max-content;max-width:none;overflow:visible;text-overflow:clip;animation:dcu-wb-title-scroll var(--dcu-title-duration,2.4s) linear 320ms infinite alternate}}@keyframes dcu-wb-title-scroll{0%,18%{transform:translateX(0)}82%,100%{transform:translateX(calc(-1 * var(--dcu-title-shift,0px)))}}.dcu-wb-session-time{position:absolute;right:8px;top:50%;transform:translateY(-50%);color:var(--dcu-sidebar-tertiary);font-size:12px;line-height:18px;font-weight:400;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.dcu-wb-session:has(.dcu-wb-session-time){padding-right:64px}.dcu-wb-session:has(.dcu-wb-unread) .dcu-wb-session-time{right:22px}.dcu-wb-session:has(.dcu-wb-unread):has(.dcu-wb-session-time){padding-right:78px}.dcu-wb-session-copy{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center}.dcu-wb-session-sub{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dcu-sidebar-tertiary);font-size:12px;line-height:16px}.dcu-wb-session-flat,.dcu-wb-session-top{padding-left:8px}.dcu-wb-session-flat:has(.dcu-wb-running),.dcu-wb-session-top:has(.dcu-wb-running){padding-left:30px}
.dcu-wb-actions{display:none;align-items:center;gap:8px;flex:none}
/* 会话行：「更多」直接排在悬停轨内，与归档、置顶共用 top:50% 基线。 */
/* 悬停轨内是并列按钮而非列表项，统一用轨道的 2px 间距。 */
.dcu-wb-session .dcu-wb-quick-actions{gap:2px}
.dcu-wb-quick-actions{position:absolute;right:8px;top:50%;display:flex;align-items:center;gap:2px;opacity:0;pointer-events:none;transform:translateY(-50%);background:var(--dcu-sidebar-hover);border-radius:6px}
.dcu-wb-project-head:hover .dcu-wb-actions,.dcu-wb-project-head.dcu-wb-menu-open .dcu-wb-actions,.dcu-wb-session.dcu-wb-menu-open .dcu-wb-actions{display:flex}
.dcu-wb-session:hover .dcu-wb-quick-actions,.dcu-wb-session.dcu-wb-menu-open .dcu-wb-quick-actions{opacity:1;pointer-events:auto}
.dcu-wb-more:disabled{opacity:.4;cursor:default}
.dcu-wb-more.dcu-wb-pinned-action{color:var(--dsw-alias-state-business-primary)}.dcu-wb-session:hover .dcu-wb-pending,.dcu-wb-session.dcu-wb-menu-open .dcu-wb-pending,.dcu-wb-session:hover .dcu-wb-unread,.dcu-wb-session.dcu-wb-menu-open .dcu-wb-unread,.dcu-wb-session:hover .dcu-wb-session-time,.dcu-wb-session.dcu-wb-menu-open .dcu-wb-session-time{visibility:hidden}.dcu-wb-session:has(.dcu-wb-pending) .dcu-wb-session-time{display:none}
.dcu-wb-more{display:grid;place-items:center;width:20px;height:20px;border:0;border-radius:4px;padding:0;background:transparent;color:var(--dcu-sidebar-tertiary);cursor:pointer}
.dcu-wb-more:hover{color:var(--dcu-sidebar-primary)}
.dcu-wb-context-anchor{opacity:0;pointer-events:none}
.dcu-wb-tip{position:fixed;z-index:10050;min-width:220px;max-width:280px;padding:10px 12px;border:1px solid var(--dcu-sidebar-border);border-radius:12px;background:var(--dcu-tip-bg,#fff);box-shadow:var(--dcu-tip-shadow,0 8px 28px rgba(31,39,36,.16));color:var(--dcu-sidebar-primary);animation:dcu-tip-in 180ms cubic-bezier(.16,1,.3,1)}.dcu-wb-tip-workspace{width:316px;min-width:0;max-width:calc(100vw - 16px);padding:10px 8px 8px}@keyframes dcu-tip-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.dcu-wb-tip{animation:none}}.dcu-wb-tip-title{display:flex;align-items:center;gap:6px;min-width:0;min-height:20px;font-size:14px;line-height:20px;font-weight:500}.dcu-wb-tip-title-main{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dcu-wb-tip-time{flex:none;margin-left:auto;color:var(--dcu-sidebar-tertiary);font-size:12px;line-height:18px;font-weight:400}.dcu-wb-tip-pin{display:grid;place-items:center;flex:none;width:20px;height:20px;border:0;border-radius:4px;padding:0;background:transparent;color:var(--dcu-sidebar-tertiary);cursor:pointer}.dcu-wb-tip-pin:hover{background:var(--dcu-sidebar-hover);color:var(--dcu-sidebar-primary)}.dcu-wb-tip-meta,.dcu-wb-tip-row{display:flex;align-items:center;gap:6px;min-width:0;margin-top:4px;color:var(--dcu-sidebar-secondary);font-size:14px;line-height:20px}.dcu-wb-tip-meta svg,.dcu-wb-tip-row svg{flex:none}.dcu-wb-tip-row>span:not(.dcu-wb-folder){min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dcu-wb-tip-path{align-items:flex-start;margin-top:8px}.dcu-wb-tip-path-copy{min-width:0;overflow-wrap:anywhere;white-space:normal}.dcu-wb-tip-sep{height:1px;margin:8px 0 4px;background:var(--dcu-sidebar-border)}.dcu-wb-tip-edit{display:flex;align-items:center;gap:6px;width:100%;min-height:24px;border:0;padding:2px 0;background:transparent;color:var(--dcu-sidebar-primary);font:14px/20px var(--dsw-font-family);text-align:left;cursor:pointer}.dcu-wb-tip-edit svg{flex:none;color:var(--dcu-sidebar-secondary)}
.dcu-wb-session:has(.dcu-wb-pending){padding-right:112px}.dcu-wb-unread{position:absolute;right:13px;top:50%;width:7px;height:7px;margin:-3.5px 0 0;border-radius:50%;background:var(--dsw-alias-state-business-primary)}
.dcu-wb-pending{position:absolute;right:10px;top:50%;display:flex;align-items:center;gap:4px;max-width:88px;margin:0;transform:translateY(-50%);color:var(--dsw-alias-state-warn-label,#b45309);font-size:11px;line-height:16px;white-space:nowrap}.dcu-wb-pending-dot{flex:none;width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-state-warn-primary,#f59e0b)}.dcu-wb-pending-label{min-width:0;overflow:hidden;text-overflow:ellipsis}
.dcu-wb-empty{padding:14px 8px;color:var(--dcu-sidebar-tertiary);font-size:13px}
.dcu-wb-error{margin:4px 0;padding:6px 8px;border-radius:6px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 12%,transparent);color:var(--dsw-alias-state-error-primary);font-size:12px}
.dcu-wb-rail{display:none}
.dcu-wb-rename-actions{display:flex;justify-content:flex-end;gap:8px}
.dcu-wb-delete-button{color:var(--dsw-alias-state-error-primary)!important}
.dcu-wb-delete-copy{margin:0;color:var(--dcu-sidebar-secondary);font-size:13px;line-height:20px}
.dcu-wb-move-target{display:flex;min-width:0;align-items:center;gap:8px;margin-top:4px;color:var(--dcu-sidebar-primary);font:14px/20px var(--dsw-font-family)}.dcu-wb-move-target svg{flex:none;color:var(--dcu-sidebar-secondary)}.dcu-wb-move-target-copy{min-width:0}.dcu-wb-move-project,.dcu-wb-move-path{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dcu-wb-move-path{color:var(--dcu-sidebar-tertiary);font-size:12px}
.dcu-wb-rename-input{box-sizing:border-box;width:100%;height:36px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:7px 10px;outline:0;background:var(--dsw-alias-background-secondary);color:var(--dsw-alias-label-primary);font:14px/20px var(--dsw-font-family);caret-color:var(--dsw-alias-state-business-primary);transition:border-color 120ms ease,box-shadow 120ms ease}
.dcu-wb-rename-input:hover{border-color:color-mix(in srgb,var(--dsw-alias-label-primary) 32%,var(--dsw-alias-border-l2))}
.dcu-wb-rename-input:focus{border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 1px color-mix(in srgb,var(--dsw-alias-state-business-primary) 28%,transparent)}
`;
		const runningStyles = `.dcu-wb-running{position:absolute;left:8px;top:50%;display:grid;place-items:center;flex:none;width:16px;height:20px;margin-top:-10px;border:0;background:transparent}.dcu-wb-running::after{content:"";box-sizing:border-box;width:12px;height:12px;border:2px solid color-mix(in srgb,var(--dcu-sidebar-secondary) 25%,transparent);border-top-color:var(--dcu-sidebar-secondary);border-radius:50%;animation:dcu-wb-spin .8s linear infinite}@keyframes dcu-wb-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.dcu-wb-running::after{animation:none}}`;
		const typographyStyles = `.dcu-wb{--dcu-wb-disclosure-duration:180ms;--dcu-wb-disclosure-ease:cubic-bezier(.16,1,.3,1);font:14px/20px var(--dsw-font-family)}.dcu-wb-section-label{color:var(--dcu-sidebar-secondary);font:13px/20px var(--dsw-font-family);font-weight:400;letter-spacing:0;padding-left:0}.dcu-wb-section-caret{transition:opacity var(--dcu-wb-disclosure-duration) var(--dcu-wb-disclosure-ease),transform var(--dcu-wb-disclosure-duration) var(--dcu-wb-disclosure-ease)}.dcu-wb-section-head .dcu-wb-section-caret{position:static;left:auto;top:auto;opacity:.78}.dcu-wb-section-body,.dcu-wb-project-body,.dcu-wb-collection-body{display:block;min-height:0;height:auto;overflow:clip;opacity:1;transform:none;visibility:visible}.dcu-wb-section-body[data-open=false],.dcu-wb-project-body[data-open=false],.dcu-wb-collection-body[data-open=false]{display:block;height:0;opacity:0;transform:translateY(-2px);pointer-events:none}.dcu-wb-section-body[data-open=true]:has(.dcu-wb-drop),.dcu-wb-project-body[data-open=true]:has(.dcu-wb-drop),.dcu-wb-collection-body[data-open=true]:has(.dcu-wb-drop){overflow:visible}.dcu-wb-section-body[data-open=true]>div{animation:none}@media (prefers-reduced-motion:reduce){.dcu-wb-section-caret{transition:none}}.dcu-wb-project-title{font-size:14px;line-height:20px;font-weight:400;color:var(--dcu-sidebar-primary)}.dcu-wb-session-title{font-size:14px;line-height:20px;font-weight:400;color:var(--dcu-sidebar-secondary)}.dcu-wb-session.dcu-wb-selected .dcu-wb-session-title,.dcu-wb-session:hover .dcu-wb-session-title{color:var(--dcu-sidebar-primary)}.dcu-wb-empty{color:var(--dcu-sidebar-tertiary);font-size:13px;line-height:18px}.dcu-wb-search{display:flex;align-items:center;gap:2px;flex:1;min-width:0}.dcu-wb-search-input{flex:1;min-width:0;height:26px;border:.5px solid var(--dsw-alias-border-l4);border-radius:6px;padding:0 6px;background:transparent;color:var(--dcu-sidebar-primary);font:13px/20px var(--dsw-font-family);outline:none;appearance:none;-webkit-appearance:none}.dcu-wb-search-input::placeholder{color:var(--dcu-sidebar-tertiary)}.dcu-wb-search-input:focus{border-color:var(--dsw-alias-state-business-primary)}.dcu-wb-search-input::-webkit-search-cancel-button{display:none}.dcu-wb-search-toggle{display:grid;place-items:center;flex:none;width:24px;height:24px;border:0;border-radius:4px;padding:0;background:transparent;color:var(--dcu-sidebar-tertiary);cursor:pointer}.dcu-wb-search-toggle:hover{background:var(--dcu-sidebar-hover);color:var(--dcu-sidebar-primary)}.dcu-wb-section-head.dcu-wb-searching .dcu-wb-section-label,.dcu-wb-section-head.dcu-wb-searching .dcu-wb-actions{display:none}`;
		const collectionLayoutStyles = `
.dcu-wb-tree{position:relative}
.dcu-wb-tree[data-drop-indicator=measured] .dcu-wb-drop::before,.dcu-wb-tree[data-drop-indicator=measured] .dcu-wb-group-order-drop::before{display:none}
.dcu-wb-drop-indicator{position:absolute;z-index:3;height:8px;pointer-events:none;color:var(--dsw-alias-state-business-primary)}
.dcu-wb-drop-indicator::before{content:"";position:absolute;left:6px;right:0;top:3px;height:2px;border-radius:999px;background:currentColor}
.dcu-wb-drop-indicator::after{content:"";position:absolute;box-sizing:border-box;left:0;top:0;width:8px;height:8px;border:2px solid currentColor;border-radius:50%}
.dcu-wb-project-body:has(>.dcu-wb-session)::after{content:"";display:block;height:4px;pointer-events:none}
.dcu-wb-section-body[data-open=true]:has(.dcu-wb-group-order-drop),.dcu-wb-section-body[data-open=true]:has(.dcu-wb-pin-end),.dcu-wb-section-body[data-open=true]:has(.dcu-wb-pin-start){overflow:visible}
.dcu-wb-collection-body{padding-left:0}
.dcu-wb-collection-body>.dcu-wb-group-member:first-child{padding-top:4px}
.dcu-wb-collection-body .dcu-wb-project-head{padding-left:8px}
.dcu-wb-collection-body>.dcu-wb-empty{padding:8px 8px 8px 26px}
.dcu-wb-collection-body>.dcu-wb-empty,.dcu-wb-nochat{font-size:13px;line-height:18px;color:var(--dcu-sidebar-tertiary)}
.dcu-wb-nochat{padding:1px 8px 5px 30px}
.dcu-wb-session-more{display:flex;gap:4px;padding:2px 8px 2px 30px}
.dcu-wb-session-more button{height:28px;border:0;border-radius:8px;padding:0 8px;background:transparent;color:var(--dcu-sidebar-tertiary);font:13px/20px var(--dsw-font-family);cursor:pointer}
.dcu-wb-session-more button:hover{color:var(--dcu-sidebar-secondary)}
.dcu-wb-collection:has(+.dcu-wb-collection)>.dcu-wb-collection-body>.dcu-wb-empty,.dcu-wb-collection:has(+.dcu-wb-ungrouped)>.dcu-wb-collection-body>.dcu-wb-empty{padding-top:14px;padding-bottom:2px}
.dcu-wb-collection-body::before,.dcu-wb-group-member::after{display:none}
.dcu-wb-collections{gap:12px}
.dcu-wb-collections:has(>.dcu-wb-project){gap:0}
.dcu-wb-collection-head{min-height:32px}
.dcu-wb-collection-head:hover{background:var(--dcu-sidebar-hover)}
.dcu-wb-collection-head.dcu-wb-group-drop{background:var(--dcu-sidebar-hover)}
.dcu-wb-collection-head{background:color-mix(in srgb,var(--dcu-sidebar-hover) 55%,transparent)}
.dcu-wb-collection-label{gap:4px;min-height:32px;font-size:14px;font-weight:600}
.dcu-wb-collection-label .dcu-wb-section-caret{width:14px;height:14px;opacity:1;color:var(--dcu-sidebar-primary)}
.dcu-wb-collection-label .dcu-wb-section-caret svg{width:14px;height:14px}
.dcu-wb-collection-label .dcu-wb-section-caret svg path{stroke-width:2}
.dcu-wb-collection-count{flex:none;font-size:12px;font-weight:400;padding-left:8px}
.dcu-wb-ungrouped .dcu-wb-collection-label{color:var(--dcu-sidebar-secondary)}
.dcu-wb-collection-head:focus-within,.dcu-wb-collection-head:has(.dcu-wb-more[aria-expanded=true]){background:var(--dcu-sidebar-hover)}
.dcu-wb-workspace-move-drop>.dcu-wb-collection-head{background:transparent}
.dcu-wb-collection-label:focus-visible,.dcu-wb-project-head:focus-visible,.dcu-wb-session:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:-2px;border-radius:6px}
@media (pointer:coarse){.dcu-wb-collection-head,.dcu-wb-collection-label{min-height:36px}.dcu-wb-collection-actions{width:28px}.dcu-wb-collection-actions .dcu-wb-more{width:28px;height:28px}}
`;
		function storage$1() {
			return browserStorage();
		}
		function sameIds(left, right) {
			return left.length === right.length && left.every((id, index) => id === right[index]);
		}
		function optionalText(value, key) {
			if (!(key in value)) return void 0;
			const next = value[key];
			return typeof next === "string" && next !== "" ? next : void 0;
		}
		/** 插件自有的工作区树：复刻原生层级和拖拽行为，并在每个会话菜单中增加管理操作。 */
		const noSubscription = () => () => {};
		const noBindings = () => void 0;
		const emptyShortcutRows = [];
		const noShortcuts$1 = () => emptyShortcutRows;
		function CodexWorkspaceBrowser(props) {
			const snapshot = (0, react.useSyncExternalStore)(props.workspaceShortcuts?.subscribe ?? noSubscription, props.workspaceShortcuts?.getSnapshot ?? noBindings);
			const catalog = snapshot?.bindings?.hooks.shortcuts;
			const shortcuts = (0, react.useSyncExternalStore)(catalog?.subscribe ?? noSubscription, catalog?.getSnapshot ?? noShortcuts$1);
			const requestAddWorkspace = props.workspaceShortcuts ? snapshot?.bindings?.requestAddWorkspace : props.requestAddWorkspace;
			const addWorkspaceShortcutAria = shortcuts.find((row) => row.id === "workspace.add")?.aria ?? props.addWorkspaceShortcutAria;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HoverShell, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CodexWorkspaceTree, {
				...props,
				requestAddWorkspace,
				addWorkspaceShortcutAria
			}) });
		}
		function CodexWorkspaceTree({ wide, searchSignal = 0, useSessions, useSessionPendingInteraction, useSessionStatus, useWorkspaces, t, archiveSession, pinSession, unpinSession, deleteSession, deleteWorkspace, forkSession, insertSessionBefore, insertWorkspaceBefore, moveSession, openPath, openSession, renameSession, renameWorkspace, startSession, canDeleteSession, panelActive = false, requestAddWorkspace, addWorkspaceShortcutAria, openInApp, openInAppT }) {
			const sessions = useSessions((state) => state);
			const now = useSharedNow();
			const pendingInteractions = useHostPendingInteractions(useSessionPendingInteraction, useSessionStatus);
			const sessionStatus = useHostSessionStatus(useSessionStatus);
			const selectedId = visibleSelectedSessionId(sessions, panelActive);
			const workspaces = useWorkspaces((state) => state);
			/** 宿主维护的置顶会话集合（与原生行同一份数据）。 */
			const pinnedSessionIds = (0, react.useMemo)(() => new Set(workspaces.pinnedSessionIds ?? []), [workspaces.pinnedSessionIds]);
			const baselinesReady = workspaceBaselinesReady(workspaces, sessions);
			const [expanded, setExpanded] = (0, react.useState)(() => readTreeExpansionState(storage$1(), WORKSPACE_EXPANSION_STORAGE_KEY));
			const [sessionWindows, setSessionWindows] = (0, react.useState)({});
			const [searchExpanded, setSearchExpanded] = (0, react.useState)(false);
			/** 「在应用中打开」：探测到的应用目录与一次打开的进行态（并发点击忽略）。 */
			const [openInAppApps, setOpenInAppApps] = (0, react.useState)(() => openInApp?.apps() ?? []);
			const [openInAppBusy, setOpenInAppBusy] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (openInApp === void 0) return;
				let live = true;
				openInApp.refresh().then(() => {
					if (live) setOpenInAppApps(openInApp.apps());
				});
				return () => {
					live = false;
				};
			}, []);
			const [searchQuery, setSearchQuery] = (0, react.useState)("");
			const searchInputRef = (0, react.useRef)();
			const closeSearch = () => {
				setSearchExpanded(false);
				setSearchQuery("");
			};
			(0, react.useEffect)(() => {
				if (!searchExpanded) return;
				const input = searchInputRef.current;
				if (input !== void 0 && input !== null) {
					input.focus();
					input.select?.();
				}
			}, [searchExpanded]);
			(0, react.useEffect)(() => {
				if (searchSignal === 0) return;
				setSearchExpanded(true);
			}, [searchSignal]);
			const revealMoreSessions = (workspaceId) => {
				setSessionWindows((current) => ({
					...current,
					[workspaceId]: nextProjectSessionWindow(current[workspaceId])
				}));
			};
			const [pinnedWorkspaceIds, setPinnedWorkspaceIdsState] = (0, react.useState)(() => readPinnedWorkspaceIds(storage$1()));
			const initialWorkspaceGroups = (0, react.useMemo)(() => readWorkspaceGroupsCache(storage$1()), []);
			const [workspaceGroups, setWorkspaceGroupsState] = (0, react.useState)(() => initialWorkspaceGroups.workspaceGroups);
			const pinnedWorkspaceIdsRef = (0, react.useRef)(pinnedWorkspaceIds);
			pinnedWorkspaceIdsRef.current = pinnedWorkspaceIds;
			const workspaceGroupsRef = (0, react.useRef)(workspaceGroups);
			workspaceGroupsRef.current = workspaceGroups;
			const workspaceGroupsPendingHostSyncRef = (0, react.useRef)(initialWorkspaceGroups.pendingHostSync);
			const pinnedHostSupportsWorkspaceGroupsRef = (0, react.useRef)(false);
			const pinnedHostHydratedRef = (0, react.useRef)(false);
			const pinnedHostDirtyRef = (0, react.useRef)(false);
			const pinnedHostSkipWriteRef = (0, react.useRef)();
			/** 用户显式清空（取消最后一个置顶/移除最后一个分组成员）的时间戳；只有它能放行空写入。 */
			const userClearAtRef = (0, react.useRef)(0);
			const pinnedHostWriteRef = (0, react.useRef)(Promise.resolve());
			const [preferencesFailure, setPreferencesFailure] = (0, react.useState)();
			const workspaceBaselineRef = (0, react.useRef)({
				ready: false,
				validIds: []
			});
			workspaceBaselineRef.current = {
				ready: baselinesReady,
				validIds: workspaces.items.map((workspace) => String(workspace.workspaceId))
			};
			/**
			* 只回写「用户真正改过」的差异。
			* 侧栏组件可能被其他插件包裹（如 @michengai/dsh-im-connect 的频道/任务 tab 切换）
			* 而整体卸载重挂载：此时 refs 全部重置，hydrate 尚未完成就地写入会把空数组推给宿主，
			* 清空用户的置顶与分组。因此卸载期间的状态一律视为未就绪，丢弃。
			*/
			const queuePinnedHostWrite = (ids, groups, options) => {
				if (options?.userDriven !== true) return;
				const snapshot = {
					pinnedWorkspaceIds: [...ids],
					workspaceGroups: groups.map((group) => ({
						...group,
						workspaceIds: [...group.workspaceIds]
					}))
				};
				const pending = pinnedHostWriteRef.current.then(async () => {
					if (snapshot.pinnedWorkspaceIds.length === 0 && snapshot.workspaceGroups.every((group) => group.workspaceIds.length === 0)) {
						let stored;
						try {
							stored = await readHostWorkspacePreferences();
						} catch {
							return;
						}
						const storedEmpty = stored.pinnedWorkspaceIds.length === 0 && stored.workspaceGroups.every((group) => group.workspaceIds.length === 0);
						const userInitiated = Date.now() - userClearAtRef.current < 5e3;
						if (!storedEmpty && !userInitiated) {
							console.warn("[dsh-best-workspace] 已阻止一次空配置回写（疑似重挂载误操作）", {
								storedPins: stored.pinnedWorkspaceIds.length,
								storedGroups: stored.workspaceGroups.map((group) => group.title + ":" + group.workspaceIds.length)
							});
							return;
						}
					}
					await writeHostWorkspacePreferences(snapshot.pinnedWorkspaceIds, snapshot.workspaceGroups);
					setPreferencesFailure(void 0);
					if (!pinnedHostSupportsWorkspaceGroupsRef.current) return;
					if (!sameIds(pinnedWorkspaceIdsRef.current, snapshot.pinnedWorkspaceIds) || !sameWorkspaceGroups(workspaceGroupsRef.current, snapshot.workspaceGroups)) return;
					workspaceGroupsPendingHostSyncRef.current = false;
					saveWorkspaceGroupsCache(storage$1(), snapshot.workspaceGroups, false);
				});
				pinnedHostWriteRef.current = pending.catch((reason) => {
					setPreferencesFailure(reason);
				});
			};
			const setPinnedWorkspaceIds = (update) => {
				userClearAtRef.current = Date.now();
				pinnedHostDirtyRef.current = true;
				const current = pinnedWorkspaceIdsRef.current;
				const next = typeof update === "function" ? update(current) : update;
				pinnedWorkspaceIdsRef.current = next;
				setPinnedWorkspaceIdsState(next);
			};
			const setWorkspaceGroups = (update) => {
				userClearAtRef.current = Date.now();
				const current = workspaceGroupsRef.current;
				const next = typeof update === "function" ? update(current) : update;
				pinnedHostDirtyRef.current = true;
				workspaceGroupsPendingHostSyncRef.current = true;
				workspaceGroupsRef.current = next;
				setWorkspaceGroupsState(next);
			};
			const [unreadSessionIds, setUnreadSessionIds] = (0, react.useState)(() => readSessionIds(storage$1(), SESSION_UNREAD_STORAGE_KEY));
			const rowUnread = (id) => sessionRowUnread(unreadSessionIds.includes(id), sessionStatus.get(id), selectedId === id);
			const rowRunning = (id, session) => sessionIsRunning(session ?? sessions.byId[id], sessionStatus.get(id));
			const previousSessionRunningRef = (0, react.useRef)();
			const [menu, setMenu] = (0, react.useState)();
			const [renameTarget, setRenameTarget] = (0, react.useState)();
			const [deleteTarget, setDeleteTarget] = (0, react.useState)();
			const [archiveWorkspaceTarget, setArchiveWorkspaceTarget] = (0, react.useState)();
			const [sessionMoveTarget, setSessionMoveTarget] = (0, react.useState)();
			const { showTip: publishTip, hideTip, dismissTip, isShowing } = useHoverDispatch();
			const showTip = (tip, options) => {
				if (menu !== void 0) return;
				publishTip(tip, options);
			};
			const [renameDraft, setRenameDraft] = (0, react.useState)("");
			const [busy, setBusy] = (0, react.useState)();
			const busyRef = (0, react.useRef)();
			const [error, setError] = (0, react.useState)();
			const [workspaceDragId, setWorkspaceDragId] = (0, react.useState)();
			const [workspaceDropTarget, setWorkspaceDropTargetState] = (0, react.useState)();
			const [workspaceGroupDragId, setWorkspaceGroupDragId] = (0, react.useState)();
			const [workspaceGroupDropTarget, setWorkspaceGroupDropTargetState] = (0, react.useState)();
			const setWorkspaceGroupDropTarget = (target) => {
				setWorkspaceGroupDropTargetState((current) => {
					if (current === void 0 || target === void 0) return current === target ? current : target;
					return current.beforeId === target.beforeId ? current : target;
				});
			};
			const workspaceDropTargetRef = (0, react.useRef)();
			const setWorkspaceDropTarget = (target) => {
				if (sameWorkspaceDropTarget(workspaceDropTargetRef.current, target)) return;
				workspaceDropTargetRef.current = target;
				setWorkspaceDropTargetState(target);
			};
			const [headerMenu, setHeaderMenu] = (0, react.useState)();
			const headerMenuRef = (0, react.useRef)();
			headerMenuRef.current = headerMenu;
			const headerMenuPointerAt = (0, react.useRef)(0);
			const [sessionDrag, setSessionDrag] = (0, react.useState)();
			const [sessionDropTarget, setSessionDropTarget] = (0, react.useState)();
			const [createGroupOpen, setCreateGroupOpen] = (0, react.useState)(false);
			const [groupTitleDraft, setGroupTitleDraft] = (0, react.useState)("");
			const [deleteGroupId, setDeleteGroupId] = (0, react.useState)();
			const [groupMenuId, setGroupMenuId] = (0, react.useState)();
			const [renameGroupId, setRenameGroupId] = (0, react.useState)();
			const [renameGroupDraft, setRenameGroupDraft] = (0, react.useState)("");
			const [renameGroupError, setRenameGroupError] = (0, react.useState)();
			const groupActionTriggerRef = (0, react.useRef)();
			const projectsSectionButtonRef = (0, react.useRef)(null);
			const lastRevealedSessionIdRef = (0, react.useRef)();
			const pendingRevealScrollRef = (0, react.useRef)(false);
			(0, react.useEffect)(() => {
				writeTreeExpansionState(storage$1(), WORKSPACE_EXPANSION_STORAGE_KEY, expanded);
			}, [expanded]);
			(0, react.useEffect)(() => {
				if (!pinnedHostDirtyRef.current) return;
				savePinnedWorkspaceIds(storage$1(), pinnedWorkspaceIds);
				saveWorkspaceGroupsCache(storage$1(), workspaceGroups, workspaceGroupsPendingHostSyncRef.current);
				if (!pinnedHostHydratedRef.current) return;
				const skippedHydration = pinnedHostSkipWriteRef.current;
				pinnedHostSkipWriteRef.current = void 0;
				if (skippedHydration !== void 0 && sameIds(skippedHydration.pinnedWorkspaceIds, pinnedWorkspaceIds) && sameWorkspaceGroups(skippedHydration.workspaceGroups, workspaceGroups)) return;
				queuePinnedHostWrite(pinnedWorkspaceIds, workspaceGroups, { userDriven: true });
			}, [pinnedWorkspaceIds, workspaceGroups]);
			(0, react.useEffect)(() => {
				let alive = true;
				const local = {
					pinnedWorkspaceIds: [...pinnedWorkspaceIdsRef.current],
					workspaceGroups: workspaceGroupsRef.current
				};
				readHostPinnedWorkspaceIds().then((host) => {
					if (!alive) return;
					const dirty = pinnedHostDirtyRef.current ? {
						pinnedWorkspaceIds: pinnedWorkspaceIdsRef.current,
						workspaceGroups: workspaceGroupsRef.current
					} : void 0;
					const hydration = resolveWorkspacePreferencesHydration(local, host, dirty, workspaceGroupsPendingHostSyncRef.current);
					const baseline = workspaceBaselineRef.current;
					const ids = baseline.ready ? prunePinnedWorkspaceIds(hydration.pinnedWorkspaceIds, baseline.validIds) : hydration.pinnedWorkspaceIds;
					const groups = baseline.ready ? pruneWorkspaceGroups(hydration.workspaceGroups, baseline.validIds) : hydration.workspaceGroups;
					const writeHost = hydration.writeHost || !sameIds(ids, hydration.pinnedWorkspaceIds) || !sameWorkspaceGroups(groups, hydration.workspaceGroups);
					pinnedHostSupportsWorkspaceGroupsRef.current = host.workspaceGroupsSupported !== false;
					workspaceGroupsPendingHostSyncRef.current = workspaceGroupsPendingHostSyncRef.current || host.workspaceGroupsSupported === false && groups.length > 0 || !host.exists && local.workspaceGroups.length > 0;
					pinnedHostHydratedRef.current = true;
					if (!sameIds(pinnedWorkspaceIdsRef.current, ids) || !sameWorkspaceGroups(workspaceGroupsRef.current, groups)) {
						pinnedHostSkipWriteRef.current = {
							pinnedWorkspaceIds: [...ids],
							workspaceGroups: groups
						};
						pinnedWorkspaceIdsRef.current = ids;
						workspaceGroupsRef.current = groups;
						setPinnedWorkspaceIdsState(ids);
						setWorkspaceGroupsState(groups);
					}
					savePinnedWorkspaceIds(storage$1(), ids);
					/**
					* 水合阶段的回写只在「宿主确实缺数据」时发生（首次迁移），
					* 且必须以空内容为前置条件——否则任何一次重挂载（如 im-connect 切 tab
					* 导致本组件卸载重建）都可能把剪枝后的空结果推给宿主。
					*/
					const hostEmpty = !host.exists || host.pinnedWorkspaceIds.length === 0 && host.workspaceGroups.length === 0;
					if (writeHost && hostEmpty && (ids.length > 0 || groups.length > 0)) queuePinnedHostWrite(ids, groups, { userDriven: true });
				}).catch((reason) => {
					if (!alive) return;
					setPreferencesFailure(reason);
					pinnedHostHydratedRef.current = true;
				});
				return () => {
					alive = false;
				};
			}, []);
			(0, react.useEffect)(() => {
				writeSessionIds(storage$1(), SESSION_UNREAD_STORAGE_KEY, unreadSessionIds);
			}, [unreadSessionIds]);
			(0, react.useEffect)(() => {
				if (!baselinesReady) return;
				const validIds = workspaces.items.map((workspace) => String(workspace.workspaceId));
				if (validIds.length === 0) return;
				const nextPinned = prunePinnedWorkspaceIds(pinnedWorkspaceIdsRef.current, validIds);
				const nextGroups = pruneWorkspaceGroups(workspaceGroupsRef.current, validIds);
				if (!sameIds(pinnedWorkspaceIdsRef.current, nextPinned)) {
					pinnedWorkspaceIdsRef.current = nextPinned;
					setPinnedWorkspaceIdsState(nextPinned);
				}
				if (!sameWorkspaceGroups(workspaceGroupsRef.current, nextGroups)) {
					workspaceGroupsRef.current = nextGroups;
					setWorkspaceGroupsState(nextGroups);
				}
			}, [baselinesReady, workspaces.items]);
			(0, react.useEffect)(() => {
				if (selectedId !== void 0) setUnreadSessionIds((ids) => ids.filter((id) => id !== selectedId));
			}, [selectedId]);
			(0, react.useEffect)(() => {
				const next = sessionRunningFlags(sessions.byId, sessionStatus);
				const previous = previousSessionRunningRef.current;
				previousSessionRunningRef.current = next;
				if (previous === void 0) return;
				const completed = completedBackgroundSessionIds(previous, next, selectedId);
				if (completed.length > 0) setUnreadSessionIds((ids) => [...completed, ...ids.filter((id) => !completed.includes(id))]);
			}, [
				selectedId,
				sessionStatus,
				sessions.byId
			]);
			const groups = (0, react.useMemo)(() => {
				const archived = workspaces.archivedSessionIds;
				const visible = (ids) => visibleSessionIds(ids, sessions.byId, archived);
				return { items: workspaces.items.map((workspace) => ({
					...workspace,
					visibleIds: visible(workspace.sessionIds)
				})) };
			}, [
				sessions.byId,
				sessions.ids,
				workspaces.archivedSessionIds,
				workspaces.items
			]);
			const searchNeedle = searchQuery.trim().toLocaleLowerCase();
			const searching = searchExpanded && searchNeedle !== "";
			const matchesNeedle = (value) => typeof value === "string" && value.toLocaleLowerCase().includes(searchNeedle);
			const searchedItems = (0, react.useMemo)(() => {
				if (!searching) return groups.items;
				return groups.items.map((workspace) => {
					const titleMatches = matchesNeedle(workspace.title);
					const visibleIds = titleMatches ? workspace.visibleIds : workspace.visibleIds.filter((id) => matchesNeedle(sessions.byId[id]?.displayTitle));
					return titleMatches || visibleIds.length > 0 ? {
						...workspace,
						visibleIds
					} : void 0;
				}).filter((workspace) => workspace !== void 0);
			}, [
				groups.items,
				searching,
				searchNeedle,
				sessions.byId
			]);
			const sourceWorkspaceIdForSession = (sessionId) => {
				if (sessionDrag?.sessionId === sessionId && sessionDrag.workspaceId !== "") return sessionDrag.workspaceId;
				const source = groups.items.find((workspace) => workspace.sessionIds.some((id) => String(id) === sessionId));
				return source === void 0 ? void 0 : String(source.workspaceId);
			};
			(0, react.useEffect)(() => {
				const onPointerDown = () => {
					if (headerMenuRef.current !== void 0) headerMenuPointerAt.current = performance.now();
				};
				window.addEventListener("pointerdown", onPointerDown, true);
				return () => {
					window.removeEventListener("pointerdown", onPointerDown, true);
				};
			}, []);
			(0, react.useEffect)(() => {
				const onProject = (event) => {
					const detail = event.detail;
					const current = selectedId;
					const workspace = groups.items.find((item) => current !== void 0 && item.visibleIds.includes(String(current)));
					if (workspace === void 0 || detail === void 0) return;
					if (detail.toggle === true && isShowing("workspace", workspace.workspaceId)) {
						dismissTip();
						return;
					}
					showTip({
						kind: "workspace",
						id: workspace.workspaceId,
						title: workspace.title,
						path: workspace.path,
						count: workspace.visibleIds.length,
						unreadCount: workspace.visibleIds.filter((id) => rowUnread(String(id))).length,
						pinned: pinnedWorkspaceIds.includes(String(workspace.workspaceId)),
						left: detail.left,
						top: detail.top
					}, { immediate: true });
				};
				const onMenu = (event) => {
					const detail = event.detail;
					const current = selectedId;
					if (current === void 0 || detail === void 0) return;
					dismissTip();
					if (performance.now() - headerMenuPointerAt.current < 500) {
						headerMenuPointerAt.current = 0;
						setHeaderMenu(void 0);
						return;
					}
					setHeaderMenu({
						id: current,
						getRect: detail.getRect
					});
				};
				window.addEventListener(HEADER_PROJECT_TIP_EVENT, onProject);
				window.addEventListener(HEADER_SESSION_MENU_EVENT, onMenu);
				return () => {
					window.removeEventListener(HEADER_PROJECT_TIP_EVENT, onProject);
					window.removeEventListener(HEADER_SESSION_MENU_EVENT, onMenu);
				};
			}, [
				groups.items,
				menu,
				pinnedWorkspaceIds,
				selectedId,
				unreadSessionIds
			]);
			const projectPinned = (id) => pinnedWorkspaceIds.includes(String(id));
			const pinnedGroups = searching ? [] : orderByIds(searchedItems, pinnedWorkspaceIds, (workspace) => String(workspace.workspaceId));
			const regularGroups = searching ? searchedItems : searchedItems.filter((workspace) => !projectPinned(workspace.workspaceId));
			const pinDragActive = workspaceDragId !== void 0;
			const pinnedGroupIds = pinnedGroups.map((workspace) => String(workspace.workspaceId));
			const regularGroupIds = regularGroups.map((workspace) => String(workspace.workspaceId));
			const groupedIds = new Set(groupedWorkspaceIds(workspaceGroups));
			const workspaceGroupIds = workspaceGroups.map((group) => group.id);
			const ungroupedGroups = regularGroups.filter((workspace) => !groupedIds.has(String(workspace.workspaceId)));
			const ungroupedGroupIds = ungroupedGroups.map((workspace) => String(workspace.workspaceId));
			const workspaceById = new Map(regularGroups.map((workspace) => [String(workspace.workspaceId), workspace]));
			const pinnedHeaderDrop = workspaceDropTarget?.zone === "pinned" && workspaceDropTarget.beforeId === pinnedGroupIds[0] ? pinnedHeaderDropIndicator(pinnedGroupIds) : void 0;
			const assignedIds = workspaces.items.flatMap((workspace) => workspace.sessionIds.map((id) => String(id)));
			const allRecentIds = ungroupedSessionIds(sessions.ids ?? Object.keys(sessions.byId), sessions.byId, assignedIds, workspaces.archivedSessionIds).sort((left, right) => (sessions.byId[right]?.updatedAt ?? 0) - (sessions.byId[left]?.updatedAt ?? 0));
			const recentIds = searching ? allRecentIds.filter((id) => matchesNeedle(sessions.byId[id]?.displayTitle)) : allRecentIds;
			const run = async (key, action) => {
				if (busyRef.current !== void 0) return;
				busyRef.current = key;
				setBusy(key);
				setError(void 0);
				try {
					await action();
					setMenu(void 0);
				} catch (reason) {
					setError(userErrorText(reason, t));
				} finally {
					busyRef.current = void 0;
					setBusy(void 0);
				}
			};
			const beginRename = (kind, id, title) => {
				setRenameTarget({
					kind,
					id,
					title
				});
				setRenameDraft(title);
				setMenu(void 0);
			};
			const submitRename = () => {
				if (renameTarget === void 0 || renameDraft.trim() === "") return;
				run("rename", async () => {
					if (renameTarget.kind === "workspace") await renameWorkspace(renameTarget.id, renameDraft.trim());
					else await renameSession(renameTarget.id, renameDraft.trim());
					setRenameTarget(void 0);
				});
			};
			const submitDelete = () => {
				if (deleteTarget === void 0) return;
				const target = deleteTarget;
				const operation = target.kind === "session" ? "delete-session" : "delete-workspace";
				run(operation, async () => {
					if (target.kind === "session") {
						await deleteSession(target.id);
						setUnreadSessionIds((ids) => ids.filter((id) => id !== target.id));
					} else {
						await deleteWorkspace(target.id);
						setPinnedWorkspaceIds((ids) => ids.filter((id) => id !== target.id));
					}
					setDeleteTarget(void 0);
				});
			};
			const submitArchiveWorkspace = () => {
				if (archiveWorkspaceTarget === void 0) return;
				const target = archiveWorkspaceTarget;
				run("archive-workspace", async () => {
					await archiveWorkspaceSessions(target.sessionIds, (sessionId) => archiveSession(sessionId));
					setUnreadSessionIds((ids) => ids.filter((id) => !target.sessionIds.includes(id)));
					setArchiveWorkspaceTarget(void 0);
				});
			};
			const copy = (value) => {
				if (value === void 0 || value === "") return;
				run("copy", async () => {
					await (0, _deepseek_ai_dsh_client_ui_primitives.writeClipboard)(value);
				});
			};
			const openPathImmediately = (path) => {
				setMenu(void 0);
				setHeaderMenu(void 0);
				run("open-path", () => openPath(path));
			};
			const toggleGroup = (key, defaultOpen = true) => {
				setExpanded((current) => ({
					...current,
					[key]: !(current[key] ?? defaultOpen)
				}));
			};
			const toggleProject = (expandKey, id) => {
				if (expanded[expandKey] ?? true) setSessionWindows((current) => ({
					...current,
					[id]: collapseProjectSessionWindow()
				}));
				toggleGroup(expandKey, true);
			};
			const submitCreateGroup = () => {
				if (groupTitleDraft.trim() === "") return;
				try {
					setWorkspaceGroups((current) => createWorkspaceGroup(current, {
						id: newWorkspaceGroupId(),
						title: groupTitleDraft
					}));
					setCreateGroupOpen(false);
					setGroupTitleDraft("");
				} catch (reason) {
					setError(userErrorText(reason, t));
				}
			};
			const closeRenameGroup = () => {
				setRenameGroupId(void 0);
				setRenameGroupDraft("");
				setRenameGroupError(void 0);
				const trigger = groupActionTriggerRef.current;
				const focusTarget = trigger?.isConnected ? trigger : projectsSectionButtonRef.current;
				groupActionTriggerRef.current = void 0;
				focusTarget?.focus();
			};
			const submitRenameGroup = () => {
				if (renameGroupId === void 0 || renameGroupDraft.trim() === "") return;
				if (workspaceGroupsRef.current.find((group) => group.id === renameGroupId)?.title === renameGroupDraft.trim()) {
					closeRenameGroup();
					return;
				}
				try {
					setWorkspaceGroups((current) => renameWorkspaceGroup(current, renameGroupId, renameGroupDraft));
					closeRenameGroup();
				} catch (reason) {
					setRenameGroupError(userErrorText(reason, t));
				}
			};
			const triggerAddWorkspace = () => {
				requestAddWorkspace?.();
			};
			const sectionOpen = (id) => expanded[`section:${id}`] ?? true;
			const toggleSection = (id) => {
				setExpanded((current) => ({
					...current,
					[`section:${id}`]: !(current[`section:${id}`] ?? true)
				}));
			};
			const workspaceGroupIdFor = (workspaceId) => workspaceGroups.find((group) => group.workspaceIds.includes(workspaceId))?.id;
			const moveWorkspaceToGroup = (workspaceId, groupId) => {
				setWorkspaceGroups((current) => assignWorkspaceToGroup(current, workspaceId, groupId));
				if (pinnedWorkspaceIdsRef.current.includes(workspaceId)) setPinnedWorkspaceIds((ids) => ids.filter((id) => id !== workspaceId));
			};
			/**
			* 「在应用中打开」：与中间面板同名项共用宿主端点与文案（见 ./open-in-app.ts）。
			* 应用目录来自宿主探测结果，路径用项目自身路径——参照项拿的是当前会话的工作目录，
			* 侧栏项目项没有会话上下文，项目路径就是它等价的工作目录。
			*/
			/**
			* 单个应用的图标：宿主抽出的真实图标（与中间面板同一个来源），加载失败或
			* 宿主没给图标时回退成上升箭头——与参照实现的 ApplicationIcon 一致。
			*/
			const OpenInAppIcon = ({ appId }) => {
				const [failed, setFailed] = (0, react.useState)(false);
				if (failed) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRightUpOutlineRegular, {});
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
					src: openInAppIconUrl(appId),
					width: 14,
					height: 14,
					alt: "",
					draggable: false,
					className: "dcu-wb-app-icon",
					onError: () => {
						setFailed(true);
					}
				});
			};
			const openInAppItems = (path) => openInApp === void 0 ? [] : buildOpenInAppMenuItem({
				path,
				apps: openInAppApps,
				label: (appId) => {
					const key = openInAppLabelKey(appId);
					return key === void 0 || openInAppT === void 0 ? appId : openInAppT(key);
				},
				t: (key) => openInAppT === void 0 ? key : openInAppT(key),
				busy: openInAppBusy
			}, () => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRightUpOutlineRegular, {}), (appId) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OpenInAppIcon, { appId }), (appId) => launchInApp(path, appId));
			/** 发起一次「在应用中打开」；并发点击忽略，失败时在侧栏顶部报错（与 openPath 同一条通道）。 */
			const launchInApp = (path, appId) => {
				if (openInApp === void 0 || path === void 0) return;
				if (openInAppBusy) return;
				setMenu(void 0);
				setOpenInAppBusy(true);
				openInApp.launch(appId, path).then((opened) => {
					setOpenInAppBusy(false);
					if (opened) return;
					const key = openInAppLabelKey(appId);
					const name = key === void 0 ? appId : openInAppT(key);
					setError(openInAppT("path.openError").replace("{app}", name));
				}, () => {
					setOpenInAppBusy(false);
					setError(openInAppT("path.openError").replace("{app}", appId));
				});
			};
			/** 项目「更多」菜单：条目与图标对齐原生 workspace context-menu。 */
			const projectMenu = (workspace) => {
				const workspaceId = String(workspace.workspaceId);
				const moveTargets = workspaceGroupMoveTargets(workspaceGroups, workspaceId).map((target) => ({
					id: workspaceGroupMoveActionId(target.groupId),
					label: target.title ?? t("workspace.removeFromGroup"),
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderCloseRegular, {})
				}));
				return [
					{
						id: "pin",
						label: t(projectPinned(workspace.workspaceId) ? "workspace.unpin" : "workspace.pin"),
						icon: projectPinned(workspace.workspaceId) ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPinFillRegular, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPinOutlineRegular, {})
					},
					{
						id: "rename",
						label: t("workspace.rename"),
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconEditOutlineRegular, {})
					},
					{
						id: "moveToGroup",
						label: t("workspace.moveToGroup"),
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderCloseRegular, {}),
						disabled: moveTargets.length === 0,
						submenu: moveTargets
					},
					{
						type: "separator",
						id: "project-copy-separator"
					},
					{
						id: "copyPath",
						label: t("workspace.copyPath"),
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCopyOutlineRegular, {}),
						disabled: workspace.path === void 0
					},
					{
						id: "openPath",
						label: t("workspace.openPath"),
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderOpenOutlineRegular, {})
					},
					...openInAppItems(workspace.path),
					{
						type: "separator",
						id: "project-archive-separator"
					},
					{
						id: "archiveWorkspace",
						label: t("workspace.archive"),
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconArchiveOutlineRegular, {}),
						disabled: workspace.visibleIds.length === 0
					},
					{
						type: "separator",
						id: "project-delete-separator"
					},
					{
						id: "delete",
						label: t("workspace.delete"),
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconTrashOutlineRegular, {}),
						danger: true
					}
				];
			};
			const handleProjectMenuAction = (workspace, id) => {
				if (busy !== void 0) return;
				const workspaceId = String(workspace.workspaceId);
				const targetGroup = workspaceGroups.find((group) => id === workspaceGroupMoveActionId(group.id));
				if (targetGroup !== void 0 || id === workspaceGroupMoveActionId()) {
					moveWorkspaceToGroup(workspaceId, targetGroup?.id);
					setMenu(void 0);
					return;
				}
				if (id === "rename") beginRename("workspace", workspace.workspaceId, workspace.title);
				if (id === "pin") {
					setPinnedWorkspaceIds((ids) => togglePinnedWorkspace(ids, workspace.workspaceId));
					setMenu(void 0);
				}
				if (id === "archiveWorkspace") {
					setArchiveWorkspaceTarget({
						id: workspaceId,
						title: workspace.title,
						sessionIds: [...workspace.visibleIds]
					});
					setError(void 0);
					setMenu(void 0);
				}
				if (id === "copyPath") {
					copy(workspace.path);
					setMenu(void 0);
				}
				if (id === "openPath") openPathImmediately(workspace.path);
				const openInAppId = parseOpenInAppActionId(id);
				if (openInAppId !== void 0) launchInApp(workspace.path, openInAppId);
				if (id === "delete") {
					setDeleteTarget({
						id: workspace.workspaceId,
						kind: "workspace",
						title: workspace.title
					});
					setError(void 0);
					setMenu(void 0);
				}
			};
			const canDelete = canDeleteSession?.() === true;
			const sessionMenu = (sessionId, path) => sessionMenuItems(t, {
				unread: rowUnread(sessionId),
				pinned: pinnedSessionIds.has(sessionId),
				path,
				includePath: true,
				moveTargets: [],
				canDelete
			});
			const requestSessionMove = (sessionId, targetWorkspaceId) => {
				const targetWorkspace = groups.items.find((workspace) => String(workspace.workspaceId) === targetWorkspaceId);
				const session = sessions.byId[sessionId];
				if (targetWorkspace === void 0 || session === void 0) {
					setError(t("sessions.moveNotFound"));
					return;
				}
				setMenu(void 0);
				setHeaderMenu(void 0);
				setError(void 0);
				setSessionMoveTarget({
					sessionId,
					sessionTitle: session.displayTitle,
					targetWorkspaceId,
					targetWorkspaceTitle: targetWorkspace.title,
					targetPath: targetWorkspace.path
				});
			};
			const runSessionMoveAction = (action, sessionId) => {
				const targetWorkspaceId = parseMoveSessionActionId(action);
				if (targetWorkspaceId === void 0) return false;
				requestSessionMove(sessionId, targetWorkspaceId);
				return true;
			};
			const submitSessionMove = () => {
				const target = sessionMoveTarget;
				if (target === void 0) return;
				run("session-move", async () => {
					const nextExpanded = expandedForSessionMove(expanded, {
						workspaceId: target.targetWorkspaceId,
						pinned: projectPinned(target.targetWorkspaceId),
						groupId: workspaceGroupIdFor(target.targetWorkspaceId),
						hasGroups: workspaceGroups.length > 0
					});
					setExpanded(nextExpanded);
					writeTreeExpansionState(storage$1(), WORKSPACE_EXPANSION_STORAGE_KEY, nextExpanded);
					await moveSession(target.sessionId, target.targetWorkspaceId);
					setSessionMoveTarget(void 0);
				});
			};
			const pinWorkspaceAt = (id, beforeId) => {
				setPinnedWorkspaceIds((ids) => insertPinnedWorkspace(ids, id, beforeId));
			};
			const renderGroup = (workspace, zone) => {
				const expandKey = zone === "pinned" ? `pin:${workspace.workspaceId}` : String(workspace.workspaceId);
				const isExpanded = expanded[expandKey] ?? true;
				const currentSessionId = selectedId;
				const folder = projectFolderPresentation(isExpanded, workspace.visibleIds.some((id) => id === currentSessionId));
				const shownIds = workspace.visibleIds;
				const menuOpen = menu?.type === "workspace" && menu.id === workspace.workspaceId;
				const menuAt = menuOpen && menu.x !== void 0 && menu.y !== void 0 ? {
					x: menu.x,
					y: menu.y
				} : void 0;
				const isPinnedHeaderDrop = zone === "pinned" && pinnedHeaderDrop?.kind === "workspace" && pinnedHeaderDrop.workspaceId === String(workspace.workspaceId);
				const workspaceId = String(workspace.workspaceId);
				const sessionWindow = projectSessionWindow(shownIds, sessionWindows[workspaceId] ?? {
					expanded: false,
					page: 1
				}, currentSessionId !== void 0 && shownIds.includes(currentSessionId) ? currentSessionId : void 0);
				const renderedIds = sessionWindow.ids;
				const dropAfterSessionId = sessionDropTarget?.workspaceId === workspaceId && sessionDropTarget.ontoProject !== true ? sessionDropAfterRowId(sessionDropTarget, renderedIds) : void 0;
				const zoneIds = zone === "pinned" ? pinnedGroupIds : regularGroupIds;
				const dropsBefore = workspaceDropTarget?.zone === zone && workspaceDropTarget.beforeId === workspaceId;
				const dropsAfterLast = zone === "projects" && workspaceDropTarget?.zone === zone && workspaceDropTarget.beforeId === void 0 && zoneIds[zoneIds.length - 1] === workspaceId;
				const projectSessionDrop = sessionDropTarget?.workspaceId === workspaceId && sessionDropTarget.ontoProject === true;
				const projectSessionMoveDrop = projectSessionDrop && sessionDropTarget.crossWorkspace === true;
				const handleProjectDragOver = (event) => {
					const draggedWorkspace = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
					if (draggedWorkspace !== void 0) {
						event.preventDefault();
						event.stopPropagation();
						event.dataTransfer.dropEffect = "move";
						const rect = event.currentTarget.getBoundingClientRect();
						const beforeId = reorderDropBeforeId(zoneIds, draggedWorkspace, workspaceId, event.clientY > rect.top + rect.height / 2);
						setSessionDropTarget(void 0);
						setWorkspaceDropTarget(beforeId === null ? void 0 : {
							zone,
							beforeId
						});
						return;
					}
					const draggedSessionId = readSessionDrag(event.dataTransfer, sessionDrag?.sessionId);
					if (draggedSessionId === void 0) return;
					event.preventDefault();
					event.stopPropagation();
					event.dataTransfer.dropEffect = "move";
					const action = sessionDropAction(sourceWorkspaceIdForSession(draggedSessionId), workspaceId);
					setWorkspaceDropTarget(void 0);
					setSessionDropTarget({
						workspaceId,
						beforeId: action === "reorder" ? shownIds[0] : void 0,
						ontoProject: true,
						crossWorkspace: action === "move"
					});
				};
				const handleProjectDrop = (event) => {
					const draggedWorkspace = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
					if (draggedWorkspace !== void 0) {
						event.preventDefault();
						event.stopPropagation();
						const rect = event.currentTarget.getBoundingClientRect();
						const beforeId = reorderDropBeforeId(zoneIds, draggedWorkspace, workspaceId, event.clientY > rect.top + rect.height / 2);
						setWorkspaceDragId(void 0);
						setWorkspaceDropTarget(void 0);
						if (beforeId === null) return;
						if (zone === "pinned") {
							pinWorkspaceAt(draggedWorkspace, beforeId);
							return;
						}
						const hostIds = groups.items.map((item) => String(item.workspaceId));
						if (moveBefore(hostIds, draggedWorkspace, beforeId).some((id, index) => id !== hostIds[index])) run("workspace-order", () => insertWorkspaceBefore(draggedWorkspace, beforeId));
						return;
					}
					const draggedSessionId = readSessionDrag(event.dataTransfer, sessionDrag?.sessionId);
					if (draggedSessionId === void 0) return;
					event.preventDefault();
					event.stopPropagation();
					const action = sessionDropAction(sourceWorkspaceIdForSession(draggedSessionId), workspaceId);
					setSessionDrag(void 0);
					setSessionDropTarget(void 0);
					setWorkspaceDropTarget(void 0);
					if (action === "move") {
						requestSessionMove(draggedSessionId, workspaceId);
						return;
					}
					run("session-order", () => insertSessionBefore(workspace.workspaceId, draggedSessionId, shownIds[0]));
				};
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: `dcu-wb-project${isPinnedHeaderDrop || dropsBefore ? " dcu-wb-drop" : ""}${dropsAfterLast ? " dcu-wb-drop dcu-wb-drop-after" : ""}${projectSessionDrop ? " dcu-wb-session-drop" : ""}${projectSessionMoveDrop ? " dcu-wb-session-move-drop" : ""}`,
					onDragOver: handleProjectDragOver,
					onDragLeave: (event) => {
						if (event.currentTarget.contains(event.relatedTarget)) return;
						setWorkspaceDropTarget(void 0);
						setSessionDropTarget(void 0);
					},
					onDrop: handleProjectDrop,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: `dcu-wb-project-head${menuOpen ? " dcu-wb-menu-open" : ""}${workspaceDragId === workspaceId ? " dcu-wb-dragging" : ""}`,
						role: "treeitem",
						"aria-expanded": isExpanded,
						tabIndex: 0,
						draggable: true,
						onDragStart: (event) => {
							event.stopPropagation();
							setSessionDrag(void 0);
							setSessionDropTarget(void 0);
							setWorkspaceGroupDragId(void 0);
							setWorkspaceGroupDropTarget(void 0);
							writeWorkspaceDrag(event.dataTransfer, workspaceId, workspace.title);
							setDragPreview(event.dataTransfer, workspace.title, event.currentTarget.querySelector(".dcu-wb-folder"));
							setWorkspaceDragId(workspaceId);
						},
						onDragEnd: () => {
							setWorkspaceDragId(void 0);
							setWorkspaceDropTarget(void 0);
							setWorkspaceGroupDropTarget(void 0);
						},
						onClick: () => {
							toggleProject(expandKey, workspaceId);
						},
						onContextMenu: (event) => {
							event.preventDefault();
							event.stopPropagation();
							dismissTip();
							setMenu({
								id: workspace.workspaceId,
								type: "workspace",
								x: event.clientX,
								y: event.clientY
							});
						},
						onMouseEnter: (event) => {
							const box = hoverCardAnchor(event.currentTarget.getBoundingClientRect());
							showTip({
								kind: "workspace",
								id: workspace.workspaceId,
								title: workspace.title,
								path: workspace.path,
								count: workspace.visibleIds.length,
								unreadCount: workspace.visibleIds.filter((id) => rowUnread(String(id))).length,
								pinned: projectPinned(workspace.workspaceId),
								left: box.left,
								top: box.top
							});
						},
						onMouseLeave: hideTip,
						onKeyDown: (event) => {
							if (event.key === "Enter" || event.key === " ") {
								event.preventDefault();
								toggleProject(expandKey, workspaceId);
							}
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `dcu-wb-folder${folder.current ? " dcu-wb-folder-current" : ""}`,
								onClick: (event) => {
									event.stopPropagation();
									const box = hoverCardAnchor(event.currentTarget.getBoundingClientRect());
									if (isShowing("workspace", workspace.workspaceId)) {
										dismissTip();
										return;
									}
									showTip({
										kind: "workspace",
										id: workspace.workspaceId,
										title: workspace.title,
										path: workspace.path,
										count: workspace.visibleIds.length,
										unreadCount: workspace.visibleIds.filter((id) => rowUnread(String(id))).length,
										pinned: projectPinned(workspace.workspaceId),
										left: box.left,
										top: box.top
									}, { immediate: true });
								},
								children: folder.open ? folder.current ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderOpenMedium, { size: 16 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderOpenOutlineMedium, { size: 16 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderCloseMedium, { size: 16 })
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dcu-wb-project-title",
								children: workspace.title
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dcu-wb-actions",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
									open: menuOpen,
									onClose: () => {
										setMenu(void 0);
									},
									items: projectMenu(workspace),
									onSelect: (id) => {
										handleProjectMenuAction(workspace, id);
									},
									portal: true,
									getAnchorRect: menuAt === void 0 ? void 0 : () => pointerMenuRect(menuAt.x, menuAt.y),
									anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "dcu-wb-more",
										"aria-label": t("workspace.actions", { name: workspace.title }),
										onClick: (event) => {
											event.stopPropagation();
											dismissTip();
											setMenu((current) => current?.id === workspace.workspaceId && current?.type === "workspace" ? void 0 : {
												id: workspace.workspaceId,
												type: "workspace"
											});
										},
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconEllipsisOutlineMedium, { size: 16 })
									})
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dcu-wb-actions",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dcu-wb-more",
									"aria-label": t("workspace.newSession"),
									onClick: (event) => {
										event.stopPropagation();
										startSession(workspace.workspaceId);
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NewSessionIcon, {})
								})
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DisclosureBody, {
						className: "dcu-wb-project-body",
						open: isExpanded,
						children: [
							shownIds.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dcu-wb-nochat",
								children: t("workspace.noChat")
							}),
							renderedIds.map((id) => {
								const session = sessions.byId[id];
								if (session === void 0) return null;
								const pendingInteraction = pendingInteractionForSession(id, pendingInteractions, legacyPendingInteraction(session));
								const path = session.cwd ?? workspace.path;
								const selected = selectedId === id;
								const sessionMenuOpen = menu?.type === "session" && menu.id === id;
								const sessionMenuAt = sessionMenuOpen && menu.x !== void 0 && menu.y !== void 0 ? {
									x: menu.x,
									y: menu.y
								} : void 0;
								const dropsBeforeSession = sessionDropTarget?.workspaceId === workspaceId && sessionDropTarget.ontoProject !== true && sessionDropTarget.beforeId === id;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									"data-dcu-session": id,
									className: `dcu-wb-session${selected ? " dcu-wb-selected" : ""}${sessionMenuOpen ? " dcu-wb-menu-open" : ""}${dropsBeforeSession ? " dcu-wb-drop" : ""}${dropAfterSessionId !== void 0 && id === dropAfterSessionId ? " dcu-wb-drop dcu-wb-drop-after" : ""}`,
									role: "treeitem",
									"aria-selected": selected,
									draggable: true,
									onDragStart: (event) => {
										event.stopPropagation();
										setWorkspaceDragId(void 0);
										setWorkspaceDropTarget(void 0);
										setWorkspaceGroupDragId(void 0);
										setWorkspaceGroupDropTarget(void 0);
										writeSessionDrag(event.dataTransfer, id, session.displayTitle);
										setDragPreview(event.dataTransfer, session.displayTitle);
										setSessionDrag({
											sessionId: id,
											workspaceId
										});
									},
									onDragEnd: () => {
										setSessionDrag(void 0);
										setSessionDropTarget(void 0);
										setWorkspaceGroupDropTarget(void 0);
									},
									onDragOver: (event) => {
										const drag = sessionDrag;
										if (drag === void 0 || drag.workspaceId !== workspaceId) return;
										event.preventDefault();
										event.stopPropagation();
										event.dataTransfer.dropEffect = "move";
										const rect = event.currentTarget.getBoundingClientRect();
										const beforeId = reorderDropBeforeId(shownIds, drag.sessionId, id, event.clientY > rect.top + rect.height / 2);
										setSessionDropTarget(beforeId === null ? void 0 : {
											workspaceId,
											beforeId,
											hoveredId: id
										});
									},
									onDragLeave: (event) => {
										if (event.currentTarget.contains(event.relatedTarget)) return;
										setSessionDropTarget(void 0);
									},
									onDrop: (event) => {
										const drag = sessionDrag;
										if (drag === void 0 || drag.workspaceId !== workspaceId) return;
										event.preventDefault();
										event.stopPropagation();
										const rect = event.currentTarget.getBoundingClientRect();
										setSessionDrag(void 0);
										setSessionDropTarget(void 0);
										const beforeId = reorderDropBeforeId(shownIds, drag.sessionId, id, event.clientY > rect.top + rect.height / 2);
										if (beforeId !== null) run("session-order", () => insertSessionBefore(workspace.workspaceId, drag.sessionId, beforeId));
									},
									onClick: () => {
										if (openSession(id) !== false) setUnreadSessionIds((ids) => ids.filter((item) => item !== id));
									},
									onContextMenu: (event) => {
										event.preventDefault();
										event.stopPropagation();
										dismissTip();
										setMenu({
											id,
											type: "session",
											x: event.clientX,
											y: event.clientY
										});
									},
									onMouseEnter: (event) => {
										const box = hoverCardAnchor(event.currentTarget.getBoundingClientRect());
										const branch = optionalText(session, "branch");
										showTip({
											kind: "session",
											id,
											title: session.displayTitle,
											project: workspace.title,
											path,
											branch,
											time: formatHoverTime(session.updatedAt, t, now),
											left: box.left,
											top: box.top
										});
									},
									onMouseLeave: hideTip,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionRowTitle, { title: session.displayTitle }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionState, {
											pendingInteraction,
											unread: rowUnread(id),
											running: rowRunning(id, session),
											t
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionTime, { time: formatCompactTime(session.updatedAt, t, now) }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dcu-wb-quick-actions",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
													open: sessionMenuOpen,
													onClose: () => {
														setMenu(void 0);
													},
													items: sessionMenu(id, path),
													onSelect: (action) => {
														if (busy !== void 0 || runSessionMoveAction(action, id)) return;
														if (action === "rename") beginRename("session", id, session.displayTitle);
														if (action === "unread") {
															setUnreadSessionIds((ids) => toggleSessionId(ids, id));
															setMenu(void 0);
														}
														if (action === "archive") run("archive", () => archiveSession(id));
														if (action === "pin") run("pin", () => pinnedSessionIds.has(id) ? unpinSession(id) : pinSession(id));
														if (action === "delete") {
															setDeleteTarget({
																id,
																kind: "session",
																title: session.displayTitle
															});
															setError(void 0);
															setMenu(void 0);
														}
														if (action === "fork") run("fork", () => forkSession(id));
														if (action === "openPath" && path !== void 0) openPathImmediately(path);
														if (action === "copyPath") copy(path);
														if (action === "copyTitle") copy(session.displayTitle);
														if (action === "copyId") copy(id);
													},
													portal: true,
													getAnchorRect: sessionMenuAt === void 0 ? void 0 : () => pointerMenuRect(sessionMenuAt.x, sessionMenuAt.y),
													anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														className: "dcu-wb-more",
														"aria-label": t("sessions.actions", { name: session.displayTitle }),
														onClick: (event) => {
															event.stopPropagation();
															setMenu((current) => current?.id === id && current?.type === "session" ? void 0 : {
																id,
																type: "session"
															});
														},
														children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconEllipsisOutlineMedium, { size: 16 })
													})
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: "dcu-wb-more",
													"aria-label": t("sessions.archive"),
													onClick: (event) => {
														event.stopPropagation();
														run("archive", () => archiveSession(id));
													},
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuickArchiveIcon, {})
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionPinAction, {
													pinned: pinnedSessionIds.has(id),
													label: t(pinnedSessionIds.has(id) ? "sessions.unpin" : "sessions.pin"),
													onToggle: () => {
														run("pin", () => pinnedSessionIds.has(id) ? unpinSession(id) : pinSession(id));
													}
												})
											]
										})
									]
								}, id);
							}),
							sessionWindow.showMore && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dcu-wb-session-more",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: (event) => {
										event.stopPropagation();
										revealMoreSessions(workspaceId);
									},
									children: t("workspace.showMore")
								})
							})
						]
					})]
				}, workspace.workspaceId);
			};
			const renderWorkspaceCollection = (group) => {
				const groupId = group.id;
				const expandKey = `workspace-group:${group.id}`;
				const isExpanded = expanded[expandKey] ?? true;
				const members = group.workspaceIds.flatMap((id) => {
					const workspace = workspaceById.get(id);
					return workspace === void 0 ? [] : [workspace];
				});
				const memberIds = members.map((workspace) => String(workspace.workspaceId));
				const groupWorkspaceMoveDrop = workspaceDropTarget?.zone === "group" && workspaceDropTarget.groupId === group.id && workspaceDropTarget.crossGroup === true;
				const groupOrderDrop = workspaceGroupDropTarget?.beforeId === groupId;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: `dcu-wb-collection${groupOrderDrop ? " dcu-wb-group-order-drop" : ""}${groupWorkspaceMoveDrop ? " dcu-wb-workspace-move-drop" : ""}`,
					onDragOver: (event) => {
						const draggedGroupId = readWorkspaceGroupDrag(event.dataTransfer, workspaceGroupDragId);
						if (draggedGroupId !== void 0) {
							event.preventDefault();
							event.stopPropagation();
							event.dataTransfer.dropEffect = "move";
							setWorkspaceDropTarget(void 0);
							const rect = event.currentTarget.querySelector(":scope > .dcu-wb-collection-head")?.getBoundingClientRect() ?? event.currentTarget.getBoundingClientRect();
							const beforeId = reorderDropBeforeId(workspaceGroupIds, draggedGroupId, groupId, event.clientY > rect.top + rect.height / 2);
							setWorkspaceGroupDropTarget(beforeId === null ? void 0 : { beforeId });
							return;
						}
						const dragged = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
						if (dragged === void 0) return;
						event.preventDefault();
						event.stopPropagation();
						event.dataTransfer.dropEffect = "move";
						setWorkspaceGroupDropTarget(void 0);
						if (workspaceGroupIdFor(dragged) === groupId) {
							const lastId = memberIds[memberIds.length - 1];
							const beforeId = lastId === void 0 ? null : reorderDropBeforeId(memberIds, dragged, lastId, true);
							setWorkspaceDropTarget(beforeId === null ? void 0 : {
								zone: "group",
								groupId,
								beforeId
							});
							return;
						}
						setWorkspaceDropTarget({
							zone: "group",
							groupId,
							ontoGroup: true,
							crossGroup: true
						});
					},
					onDragLeave: (event) => {
						if (event.currentTarget.contains(event.relatedTarget)) return;
						setWorkspaceDropTarget(void 0);
						setWorkspaceGroupDropTarget(void 0);
					},
					onDrop: (event) => {
						const draggedGroupId = readWorkspaceGroupDrag(event.dataTransfer, workspaceGroupDragId);
						if (draggedGroupId !== void 0) {
							event.preventDefault();
							event.stopPropagation();
							const rect = event.currentTarget.querySelector(":scope > .dcu-wb-collection-head")?.getBoundingClientRect() ?? event.currentTarget.getBoundingClientRect();
							const beforeId = reorderDropBeforeId(workspaceGroupIds, draggedGroupId, groupId, event.clientY > rect.top + rect.height / 2);
							setWorkspaceGroupDragId(void 0);
							setWorkspaceGroupDropTarget(void 0);
							if (beforeId !== null) setWorkspaceGroups((current) => moveWorkspaceGroup(current, draggedGroupId, beforeId));
							return;
						}
						const dragged = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
						if (dragged === void 0) return;
						event.preventDefault();
						event.stopPropagation();
						setWorkspaceDragId(void 0);
						setWorkspaceDropTarget(void 0);
						setWorkspaceGroups((current) => current.find((candidate) => candidate.workspaceIds.includes(dragged))?.id === groupId ? moveWorkspaceGroupMember(current, dragged, groupId) : assignWorkspaceToGroup(current, dragged, groupId));
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: `dcu-wb-collection-head${workspaceGroupDragId === groupId ? " dcu-wb-dragging" : ""}`,
						draggable: true,
						onDragStart: (event) => {
							event.stopPropagation();
							setSessionDrag(void 0);
							setSessionDropTarget(void 0);
							setWorkspaceDragId(void 0);
							setWorkspaceDropTarget(void 0);
							setWorkspaceGroupDropTarget(void 0);
							writeWorkspaceGroupDrag(event.dataTransfer, groupId, group.title);
							setDragPreview(event.dataTransfer, group.title);
							setWorkspaceGroupDragId(groupId);
						},
						onDragEnd: () => {
							setWorkspaceGroupDragId(void 0);
							setWorkspaceGroupDropTarget(void 0);
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "dcu-wb-collection-label",
							"aria-expanded": isExpanded,
							onClick: () => {
								toggleGroup(expandKey, true);
							},
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dcu-wb-section-caret",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 16 16",
										width: "12",
										height: "12",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
											d: "M6.25 4.25 10.25 8 6.25 11.75",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.5",
											strokeLinecap: "round",
											strokeLinejoin: "round"
										})
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dcu-wb-collection-title",
									children: group.title
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dcu-wb-collection-count",
									children: members.length
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dcu-wb-collection-actions",
							onClick: (event) => {
								event.stopPropagation();
							},
							onDragStart: (event) => {
								event.preventDefault();
								event.stopPropagation();
							},
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
								open: groupMenuId === groupId,
								onClose: () => {
									setGroupMenuId(void 0);
								},
								items: [
									{
										id: "rename",
										label: t("workspace.renameGroup"),
										icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconEditOutlineMedium, { size: 16 })
									},
									{
										type: "separator",
										id: "group-delete-separator"
									},
									{
										id: "delete",
										label: t("workspace.deleteGroupAction"),
										icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconTrashOutlineMedium, { size: 16 }),
										danger: true
									}
								],
								onSelect: (action) => {
									setGroupMenuId(void 0);
									if (action === "rename") {
										setRenameGroupId(groupId);
										setRenameGroupDraft(group.title);
										setRenameGroupError(void 0);
									}
									if (action === "delete") setDeleteGroupId(groupId);
								},
								portal: true,
								dense: true,
								anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dcu-wb-more",
									draggable: false,
									"aria-haspopup": "menu",
									"aria-expanded": groupMenuId === groupId,
									"aria-label": t("workspace.groupActions", { name: group.title }),
									title: t("workspace.groupActions", { name: group.title }),
									onClick: (event) => {
										groupActionTriggerRef.current = event.currentTarget;
										setGroupMenuId((current) => current === groupId ? void 0 : groupId);
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconEllipsisOutlineMedium, { size: 16 })
								})
							})
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DisclosureBody, {
						className: "dcu-wb-collection-body",
						open: isExpanded,
						children: [members.map((workspace) => {
							const workspaceId = String(workspace.workspaceId);
							const preciseTarget = workspaceDropTarget?.zone === "group" && workspaceDropTarget.groupId === groupId && workspaceDropTarget.ontoGroup !== true && workspaceDropTarget.crossGroup !== true;
							const orderDrop = preciseTarget && workspaceDropTarget.beforeId === workspaceId;
							const orderDropAfter = preciseTarget && workspaceDropTarget.beforeId === void 0 && memberIds[memberIds.length - 1] === workspaceId;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								"data-dcu-group-member": true,
								className: `dcu-wb-group-member${orderDrop ? " dcu-wb-drop" : ""}${orderDropAfter ? " dcu-wb-drop dcu-wb-drop-after" : ""}`,
								onDragOverCapture: (event) => {
									const dragged = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
									if (dragged === void 0) return;
									event.preventDefault();
									event.stopPropagation();
									event.dataTransfer.dropEffect = "move";
									const rect = event.currentTarget.getBoundingClientRect();
									const beforeId = reorderDropBeforeId(memberIds, dragged, workspaceId, event.clientY > rect.top + rect.height / 2);
									setWorkspaceDropTarget(beforeId === null ? void 0 : {
										zone: "group",
										groupId,
										beforeId,
										crossGroup: workspaceGroupIdFor(dragged) !== groupId
									});
								},
								onDropCapture: (event) => {
									const dragged = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
									if (dragged === void 0) return;
									event.preventDefault();
									event.stopPropagation();
									const rect = event.currentTarget.getBoundingClientRect();
									const beforeId = reorderDropBeforeId(memberIds, dragged, workspaceId, event.clientY > rect.top + rect.height / 2);
									setWorkspaceDragId(void 0);
									setWorkspaceDropTarget(void 0);
									if (beforeId === null) return;
									setWorkspaceGroups((current) => current.find((candidate) => candidate.workspaceIds.includes(dragged))?.id === groupId ? moveWorkspaceGroupMember(current, dragged, groupId, beforeId) : placeWorkspaceInGroup(current, dragged, groupId, beforeId));
								},
								children: renderGroup(workspace, "projects")
							}, workspaceId);
						}), members.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dcu-wb-empty",
							children: t("workspace.empty")
						})]
					})]
				}, group.id);
			};
			const renderUngroupedCollection = () => {
				const ungroupedExpandKey = "workspace-group:ungrouped";
				const ungroupedExpanded = expanded[ungroupedExpandKey] ?? true;
				const ungroupedWorkspaceMoveDrop = workspaceDropTarget?.zone === "ungrouped" && workspaceDropTarget.crossGroup === true;
				const groupOrderDrop = workspaceGroupDropTarget !== void 0 && workspaceGroupDropTarget.beforeId === void 0;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: `dcu-wb-ungrouped${groupOrderDrop ? " dcu-wb-group-order-drop" : ""}${ungroupedWorkspaceMoveDrop ? " dcu-wb-workspace-move-drop" : ""}`,
					onDragOver: (event) => {
						const draggedGroupId = readWorkspaceGroupDrag(event.dataTransfer, workspaceGroupDragId);
						if (draggedGroupId !== void 0) {
							event.preventDefault();
							event.stopPropagation();
							event.dataTransfer.dropEffect = "move";
							setWorkspaceDropTarget(void 0);
							const lastGroupId = workspaceGroupIds[workspaceGroupIds.length - 1];
							const beforeId = lastGroupId === void 0 ? null : reorderDropBeforeId(workspaceGroupIds, draggedGroupId, lastGroupId, true);
							setWorkspaceGroupDropTarget(beforeId === null ? void 0 : { beforeId: void 0 });
							return;
						}
						const dragged = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
						if (dragged === void 0) return;
						event.preventDefault();
						event.stopPropagation();
						event.dataTransfer.dropEffect = "move";
						setWorkspaceGroupDropTarget(void 0);
						if (workspaceGroupIdFor(dragged) === void 0) {
							const lastId = ungroupedGroupIds[ungroupedGroupIds.length - 1];
							const beforeId = lastId === void 0 ? null : reorderDropBeforeId(ungroupedGroupIds, dragged, lastId, true);
							setWorkspaceDropTarget(beforeId === null ? void 0 : {
								zone: "ungrouped",
								beforeId
							});
							return;
						}
						setWorkspaceDropTarget({
							zone: "ungrouped",
							ontoSection: true,
							crossGroup: true
						});
					},
					onDragLeave: (event) => {
						if (event.currentTarget.contains(event.relatedTarget)) return;
						setWorkspaceDropTarget(void 0);
						setWorkspaceGroupDropTarget(void 0);
					},
					onDrop: (event) => {
						const draggedGroupId = readWorkspaceGroupDrag(event.dataTransfer, workspaceGroupDragId);
						if (draggedGroupId !== void 0) {
							event.preventDefault();
							event.stopPropagation();
							const lastGroupId = workspaceGroupIds[workspaceGroupIds.length - 1];
							const beforeId = lastGroupId === void 0 ? null : reorderDropBeforeId(workspaceGroupIds, draggedGroupId, lastGroupId, true);
							setWorkspaceGroupDragId(void 0);
							setWorkspaceGroupDropTarget(void 0);
							if (beforeId !== null) setWorkspaceGroups((current) => moveWorkspaceGroup(current, draggedGroupId));
							return;
						}
						const dragged = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
						if (dragged === void 0) return;
						event.preventDefault();
						event.stopPropagation();
						setWorkspaceDragId(void 0);
						setWorkspaceDropTarget(void 0);
						setWorkspaceGroups((current) => assignWorkspaceToGroup(current, dragged));
						run("workspace-order", () => insertWorkspaceBefore(dragged));
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dcu-wb-collection-head",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "dcu-wb-collection-label",
							"aria-expanded": ungroupedExpanded,
							onClick: () => {
								toggleGroup(ungroupedExpandKey, true);
							},
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dcu-wb-section-caret",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 16 16",
										width: "12",
										height: "12",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
											d: "M6.25 4.25 10.25 8 6.25 11.75",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.5",
											strokeLinecap: "round",
											strokeLinejoin: "round"
										})
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("workspace.ungrouped") }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dcu-wb-collection-count",
									children: ungroupedGroups.length
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dcu-wb-collection-actions",
							"aria-hidden": "true"
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DisclosureBody, {
						className: "dcu-wb-collection-body",
						open: ungroupedExpanded,
						children: ungroupedGroups.map((workspace) => {
							const workspaceId = String(workspace.workspaceId);
							const preciseTarget = workspaceDropTarget?.zone === "ungrouped" && workspaceDropTarget.ontoSection !== true && workspaceDropTarget.crossGroup !== true;
							const orderDrop = preciseTarget && workspaceDropTarget.beforeId === workspaceId;
							const orderDropAfter = preciseTarget && workspaceDropTarget.beforeId === void 0 && ungroupedGroupIds[ungroupedGroupIds.length - 1] === workspaceId;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								"data-dcu-ungrouped-member": true,
								className: `dcu-wb-group-member dcu-wb-ungrouped-member${orderDrop ? " dcu-wb-drop" : ""}${orderDropAfter ? " dcu-wb-drop dcu-wb-drop-after" : ""}`,
								onDragOverCapture: (event) => {
									const dragged = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
									if (dragged === void 0) return;
									event.preventDefault();
									event.stopPropagation();
									event.dataTransfer.dropEffect = "move";
									const rect = event.currentTarget.getBoundingClientRect();
									const beforeId = reorderDropBeforeId(ungroupedGroupIds, dragged, workspaceId, event.clientY > rect.top + rect.height / 2);
									setWorkspaceDropTarget(beforeId === null ? void 0 : {
										zone: "ungrouped",
										beforeId,
										crossGroup: workspaceGroupIdFor(dragged) !== void 0
									});
								},
								onDropCapture: (event) => {
									const dragged = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
									if (dragged === void 0) return;
									event.preventDefault();
									event.stopPropagation();
									const rect = event.currentTarget.getBoundingClientRect();
									const beforeId = reorderDropBeforeId(ungroupedGroupIds, dragged, workspaceId, event.clientY > rect.top + rect.height / 2);
									setWorkspaceDragId(void 0);
									setWorkspaceDropTarget(void 0);
									if (beforeId === null) return;
									if (groupedIds.has(dragged)) setWorkspaceGroups((current) => assignWorkspaceToGroup(current, dragged));
									run("workspace-order", () => insertWorkspaceBefore(dragged, beforeId));
								},
								children: renderGroup(workspace, "projects")
							}, workspaceId);
						})
					})]
				});
			};
			const treeRef = (0, react.useRef)(null);
			useSectionDisclosureMotion(treeRef);
			const sorting = workspaceDragId !== void 0 || workspaceGroupDragId !== void 0 || sessionDrag !== void 0;
			(0, react.useLayoutEffect)(() => {
				if (!wide || !sorting || treeRef.current === null) return;
				return mountWorkspaceDropIndicator(treeRef.current);
			}, [wide, sorting]);
			(0, react.useEffect)(() => {
				const current = selectedId;
				if (current === void 0 || lastRevealedSessionIdRef.current === current) return;
				const tree = {
					workspaces: workspaces.items.map((item) => ({
						workspaceId: String(item.workspaceId),
						sessionIds: item.sessionIds.map((id) => String(id))
					})),
					pinnedWorkspaceIds,
					groups: workspaceGroups.map((group) => ({
						id: group.id,
						workspaceIds: group.workspaceIds
					})),
					recentIds
				};
				if (!(tree.workspaces.some((item) => item.sessionIds.includes(current)) || tree.recentIds.includes(current))) return;
				lastRevealedSessionIdRef.current = current;
				pendingRevealScrollRef.current = true;
				setExpanded((currentExpanded) => expandedForCurrentSession(currentExpanded, current, tree));
			}, [
				pinnedWorkspaceIds,
				recentIds,
				selectedId,
				workspaceGroups,
				workspaces.items
			]);
			(0, react.useLayoutEffect)(() => {
				if (!pendingRevealScrollRef.current) return;
				pendingRevealScrollRef.current = false;
				treeRef.current?.querySelector(".dcu-wb-session.dcu-wb-selected")?.scrollIntoView?.({ block: "nearest" });
			}, [expanded]);
			if (!wide) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "dcu-wb dcu-wb-rail",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: stylesheet$4 })
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "dcu-wb",
				"aria-label": t("workspace.label"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("style", { children: [
						stylesheet$4,
						runningStyles,
						typographyStyles,
						collectionLayoutStyles
					] }),
					preferencesFailure !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dcu-wb-error",
						role: "status",
						children: [t("workspace.preferencesLocalOnly"), businessRequestErrorKey(preferencesFailure) !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [" ", userErrorText(preferencesFailure, t)] })]
					}),
					error !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dcu-wb-error",
						role: "alert",
						children: t("sessions.failed", { message: error })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						ref: treeRef,
						className: "dcu-wb-tree",
						role: "tree",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: "dcu-wb-section",
								style: searching ? { display: "none" } : void 0,
								"aria-label": t("workspace.pinned"),
								onDragOver: (event) => {
									if (!pinDragActive) return;
									event.preventDefault();
									event.dataTransfer.dropEffect = "move";
									if (pinnedGroups.length === 0 || event.target === event.currentTarget || event.target instanceof Element && event.target.closest(".dcu-wb-section-head") !== null) {
										const firstId = pinnedGroupIds[0];
										const beforeId = firstId === void 0 ? void 0 : reorderDropBeforeId(pinnedGroupIds, workspaceDragId, firstId, false);
										setWorkspaceDropTarget(beforeId === null ? void 0 : {
											zone: "pinned",
											beforeId
										});
									}
								},
								onDrop: (event) => {
									event.preventDefault();
									const draggedWorkspace = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
									const target = workspaceDropTargetRef.current;
									setWorkspaceDragId(void 0);
									setWorkspaceDropTarget(void 0);
									const drop = resolvePinnedSectionDrop(draggedWorkspace, target, pinnedGroups.length === 0);
									if (drop !== void 0) pinWorkspaceAt(drop.id, drop.beforeId);
								},
								onDragLeave: (event) => {
									if (!(event.relatedTarget instanceof Node) || event.currentTarget.contains(event.relatedTarget)) return;
									setWorkspaceDropTarget(void 0);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dcu-wb-section-head",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "dcu-wb-section-label",
										"aria-expanded": sectionOpen("pinned"),
										onClick: () => {
											toggleSection("pinned");
										},
										children: [t("workspace.pinned"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dcu-wb-section-caret",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
												viewBox: "0 0 16 16",
												width: "12",
												height: "12",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
													d: "M6.25 4.25 10.25 8 6.25 11.75",
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "1.5",
													strokeLinecap: "round",
													strokeLinejoin: "round"
												})
											})
										})]
									})
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dcu-wb-section-body",
									"data-open": sectionOpen("pinned"),
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dcu-wb-pinned-list",
										children: [
											pinDragActive && pinnedGroups.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: `dcu-wb-pin-start${pinnedHeaderDrop?.kind === "empty" ? " dcu-wb-drop" : ""}`,
												onDragOver: (event) => {
													event.preventDefault();
													event.stopPropagation();
													event.dataTransfer.dropEffect = "move";
													setWorkspaceDropTarget({
														zone: "pinned",
														beforeId: void 0
													});
												},
												onDrop: (event) => {
													event.preventDefault();
													event.stopPropagation();
													const draggedWorkspace = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
													setWorkspaceDragId(void 0);
													setWorkspaceDropTarget(void 0);
													if (draggedWorkspace !== void 0) pinWorkspaceAt(draggedWorkspace);
												}
											}),
											pinnedGroups.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: "dcu-wb-empty",
												onDragOver: (event) => {
													if (!pinDragActive) return;
													event.preventDefault();
													event.stopPropagation();
													event.dataTransfer.dropEffect = "move";
													setWorkspaceDropTarget({
														zone: "pinned",
														beforeId: void 0
													});
												},
												onDrop: (event) => {
													event.preventDefault();
													event.stopPropagation();
													const draggedWorkspace = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
													setWorkspaceDragId(void 0);
													setWorkspaceDropTarget(void 0);
													if (draggedWorkspace !== void 0) pinWorkspaceAt(draggedWorkspace);
												},
												children: t("workspace.pinnedEmpty")
											}),
											pinnedGroups.map((workspace) => renderGroup(workspace, "pinned")),
											pinDragActive && pinnedGroups.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: `dcu-wb-pin-end${workspaceDropTarget?.zone === "pinned" && workspaceDropTarget.beforeId === void 0 ? " dcu-wb-drop" : ""}`,
												onDragOver: (event) => {
													if (!pinDragActive) return;
													event.preventDefault();
													event.stopPropagation();
													event.dataTransfer.dropEffect = "move";
													const lastId = pinnedGroupIds[pinnedGroupIds.length - 1];
													if (lastId === void 0 || workspaceDragId === void 0) return;
													const beforeId = reorderDropBeforeId(pinnedGroupIds, workspaceDragId, lastId, true);
													setWorkspaceDropTarget(beforeId === null ? void 0 : {
														zone: "pinned",
														beforeId
													});
												}
											})
										]
									})
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: "dcu-wb-section",
								"aria-label": t("workspace.projects"),
								onDropCapture: (event) => {
									const dragged = readWorkspaceDrag(event.dataTransfer, workspaceDragId);
									if (dragged !== void 0 && projectPinned(dragged)) setPinnedWorkspaceIds((ids) => ids.filter((id) => id !== dragged));
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: searchExpanded ? "dcu-wb-section-head dcu-wb-searching" : "dcu-wb-section-head",
									children: [
										searchExpanded && (0, react_jsx_runtime.jsxs)("span", {
											className: "dcu-wb-search",
											children: [(0, react_jsx_runtime.jsx)("input", {
												ref: searchInputRef,
												className: "dcu-wb-search-input",
												type: "search",
												value: searchQuery,
												placeholder: t("workspace.searchPlaceholder"),
												"aria-label": t("workspace.searchPlaceholder"),
												onChange: (event) => setSearchQuery(event.target.value),
												onKeyDown: (event) => {
													if (event.key === "Escape") {
														event.stopPropagation();
														closeSearch();
													}
												}
											}), (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "dcu-wb-more",
												"aria-label": t("workspace.searchClose"),
												title: t("workspace.searchClose"),
												onClick: (event) => {
													event.stopPropagation();
													closeSearch();
												},
												children: (0, react_jsx_runtime.jsx)("svg", {
													viewBox: "0 0 16 16",
													width: "12",
													height: "12",
													children: (0, react_jsx_runtime.jsx)("path", {
														d: "M4 4 12 12 M12 4 4 12",
														fill: "none",
														stroke: "currentColor",
														strokeWidth: "1.5",
														strokeLinecap: "round"
													})
												})
											})]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "dcu-wb-section-label",
											ref: projectsSectionButtonRef,
											"aria-expanded": sectionOpen("projects"),
											onClick: () => {
												toggleSection("projects");
											},
											children: [t("workspace.projects"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dcu-wb-section-caret",
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
													viewBox: "0 0 16 16",
													width: "12",
													height: "12",
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
														d: "M6.25 4.25 10.25 8 6.25 11.75",
														fill: "none",
														stroke: "currentColor",
														strokeWidth: "1.5",
														strokeLinecap: "round",
														strokeLinejoin: "round"
													})
												})
											})]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "dcu-wb-actions",
											children: [
												(0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: "dcu-wb-search-toggle",
													"aria-label": t("workspace.search"),
													title: t("workspace.search"),
													onClick: (event) => {
														event.stopPropagation();
														setSearchExpanded(true);
													},
													children: (0, react_jsx_runtime.jsx)("svg", {
														viewBox: "0 0 16 16",
														width: "14",
														height: "14",
														children: [(0, react_jsx_runtime.jsx)("circle", {
															cx: "7",
															cy: "7",
															r: "4.25",
															fill: "none",
															stroke: "currentColor",
															strokeWidth: "1.5"
														}), (0, react_jsx_runtime.jsx)("path", {
															d: "M10.25 10.25 13.5 13.5",
															fill: "none",
															stroke: "currentColor",
															strokeWidth: "1.5",
															strokeLinecap: "round"
														})]
													})
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: "dcu-wb-more",
													"aria-label": t("workspace.createGroup"),
													title: t("workspace.createGroup"),
													onClick: (event) => {
														event.stopPropagation();
														setGroupTitleDraft("");
														setError(void 0);
														setCreateGroupOpen(true);
													},
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CreateGroupIcon, {})
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: "dcu-wb-more",
													"aria-label": t("workspace.add"),
													title: t("workspace.add"),
													"aria-keyshortcuts": addWorkspaceShortcutAria,
													disabled: requestAddWorkspace === void 0,
													onClick: (event) => {
														event.stopPropagation();
														triggerAddWorkspace();
													},
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AddWorkspaceIcon, {})
												})
											]
										})
									]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dcu-wb-section-body",
									"data-open": sectionOpen("projects"),
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dcu-wb-collections",
										children: [
											(searching ? workspaceGroups.filter((group) => group.workspaceIds.some((id) => workspaceById.has(String(id)))) : workspaceGroups).map(renderWorkspaceCollection),
											(!searching || ungroupedGroups.length > 0) && workspaceGroups.length > 0 && renderUngroupedCollection(),
											workspaceGroups.length === 0 && ungroupedGroups.map((workspace) => renderGroup(workspace, "projects")),
											(searching ? regularGroups.length === 0 && recentIds.length === 0 : workspaceGroups.length === 0 && ungroupedGroups.length === 0) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: "dcu-wb-empty",
												children: searching ? t("workspace.searchEmpty") : t("workspace.empty")
											})
										]
									})
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: "dcu-wb-section",
								style: searching && recentIds.length === 0 ? { display: "none" } : void 0,
								"aria-label": t("workspace.recent"),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dcu-wb-section-head",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "dcu-wb-section-label",
										"aria-expanded": sectionOpen("recent"),
										onClick: () => {
											toggleSection("recent");
										},
										children: [t("workspace.recent"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dcu-wb-section-caret",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
												viewBox: "0 0 16 16",
												width: "12",
												height: "12",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
													d: "M6.25 4.25 10.25 8 6.25 11.75",
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "1.5",
													strokeLinecap: "round",
													strokeLinejoin: "round"
												})
											})
										})]
									})
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dcu-wb-section-body",
									"data-open": sectionOpen("recent"),
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [recentIds.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "dcu-wb-empty",
										children: t("workspace.recentEmpty")
									}), recentIds.map((id) => {
										const session = sessions.byId[id];
										if (session === void 0) return null;
										const title = session.displayTitle;
										const unread = rowUnread(id);
										const pendingInteraction = pendingInteractionForSession(id, pendingInteractions, legacyPendingInteraction(session));
										return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionRow, {
											id,
											title,
											selected: selectedId === id,
											menuOpen: menu?.type === "session" && menu.id === id,
											unread,
											running: rowRunning(id, session),
											pendingInteraction,
											time: formatCompactTime(session.updatedAt, t, now),
											t,
											menuItems: sessionMenu(id, session.cwd),
											draggable: true,
											onDragStart: (event) => {
												event.stopPropagation();
												setWorkspaceDragId(void 0);
												setWorkspaceDropTarget(void 0);
												setWorkspaceGroupDragId(void 0);
												setWorkspaceGroupDropTarget(void 0);
												writeSessionDrag(event.dataTransfer, id, title);
												setDragPreview(event.dataTransfer, title);
												setSessionDrag({
													sessionId: id,
													workspaceId: ""
												});
											},
											onDragEnd: () => {
												setSessionDrag(void 0);
												setSessionDropTarget(void 0);
												setWorkspaceDropTarget(void 0);
												setWorkspaceGroupDropTarget(void 0);
											},
											menuPoint: menu?.type === "session" && menu.id === id && menu.x !== void 0 && menu.y !== void 0 ? {
												x: menu.x,
												y: menu.y
											} : void 0,
											onOpen: () => {
												if (openSession(id) !== false) setUnreadSessionIds((ids) => ids.filter((item) => item !== id));
											},
											onMenuChange: (open) => {
												setMenu(open ? {
													id,
													type: "session"
												} : void 0);
											},
											onArchive: () => {
												run("archive", () => archiveSession(id));
											},
											pinned: pinnedSessionIds.has(id),
											onPin: () => {
												run("pin", () => pinnedSessionIds.has(id) ? unpinSession(id) : pinSession(id));
											},
											onHover: (event) => {
												const box = hoverCardAnchor(event.currentTarget.getBoundingClientRect());
												showTip({
													kind: "session",
													id,
													title,
													time: formatHoverTime(session.updatedAt, t, now),
													left: box.left,
													top: box.top
												});
											},
											onLeave: hideTip,
											onContextMenu: (event) => {
												event.preventDefault();
												event.stopPropagation();
												dismissTip();
												setMenu({
													id,
													type: "session",
													x: event.clientX,
													y: event.clientY
												});
											},
											onSelectAction: (action) => {
												if (busy !== void 0 || runSessionMoveAction(action, id)) return;
												if (action === "rename") beginRename("session", id, title);
												if (action === "unread") {
													setUnreadSessionIds((ids) => toggleSessionId(ids, id));
													setMenu(void 0);
												}
												if (action === "archive") run("archive", () => archiveSession(id));
												if (action === "pin") run("pin", () => pinnedSessionIds.has(id) ? unpinSession(id) : pinSession(id));
												if (action === "delete") {
													setDeleteTarget({
														id,
														kind: "session",
														title
													});
													setError(void 0);
													setMenu(void 0);
												}
												if (action === "fork") run("fork", () => forkSession(id));
												if (action === "openPath" && session.cwd !== void 0) openPathImmediately(session.cwd);
												if (action === "copyPath") copy(session.cwd);
												if (action === "copyTitle") copy(title);
												if (action === "copyId") copy(id);
											}
										}, id);
									})] })
								})]
							})
						]
					}),
					headerMenu !== void 0 && sessions.byId[headerMenu.id] !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
						open: true,
						onClose: () => {
							setHeaderMenu(void 0);
						},
						items: sessionMenu(headerMenu.id, sessions.byId[headerMenu.id].cwd ?? groups.items.find((item) => item.visibleIds.includes(headerMenu.id))?.path),
						onSelect: (action) => {
							const id = headerMenu.id;
							const session = sessions.byId[id];
							if (session === void 0 || busy !== void 0 || runSessionMoveAction(action, id)) return;
							const path = session.cwd ?? groups.items.find((item) => item.visibleIds.includes(id))?.path;
							if (action === "rename") beginRename("session", id, session.displayTitle);
							if (action === "unread") setUnreadSessionIds((ids) => toggleSessionId(ids, id));
							if (action === "archive") run("archive", () => archiveSession(id));
							if (action === "pin") run("pin", () => pinnedSessionIds.has(id) ? unpinSession(id) : pinSession(id));
							if (action === "delete") {
								setDeleteTarget({
									id,
									kind: "session",
									title: session.displayTitle
								});
								setError(void 0);
							}
							if (action === "fork") run("fork", () => forkSession(id));
							if (action === "openPath" && path !== void 0) openPathImmediately(path);
							if (action === "copyPath") copy(path);
							if (action === "copyTitle") copy(session.displayTitle);
							if (action === "copyId") copy(id);
							setHeaderMenu(void 0);
						},
						portal: true,
						side: "bottom",
						align: "start",
						getAnchorRect: () => headerMenu.getRect(),
						anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkspaceHoverCard, {
						t,
						onEditWorkspace: (id, title) => {
							beginRename("workspace", id, title);
						},
						onToggleWorkspacePin: (id) => {
							setPinnedWorkspaceIds((ids) => togglePinnedWorkspace(ids, id));
						}
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: renameGroupId !== void 0,
						onClose: closeRenameGroup,
						closeLabel: t("sessions.close"),
						title: t("workspace.renameGroup"),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dcu-wb-rename-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								onClick: closeRenameGroup,
								children: t("sessions.cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								disabled: renameGroupDraft.trim() === "",
								onClick: submitRenameGroup,
								children: t("sessions.save")
							})]
						}),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
								htmlFor: "dcu-workspace-group-name",
								children: t("workspace.groupName")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								id: "dcu-workspace-group-name",
								className: "dcu-wb-rename-input",
								"aria-label": t("workspace.groupName"),
								maxLength: 80,
								value: renameGroupDraft,
								autoFocus: true,
								onFocus: (event) => {
									event.target.select();
								},
								onChange: (event) => {
									setRenameGroupDraft(event.target.value);
									setRenameGroupError(void 0);
								},
								onKeyDown: (event) => {
									if (event.key === "Enter" && !event.nativeEvent.isComposing && event.keyCode !== 229) {
										event.preventDefault();
										submitRenameGroup();
									}
								}
							}),
							renameGroupError !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dcu-wb-error",
								role: "alert",
								children: t("sessions.failed", { message: renameGroupError })
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: createGroupOpen,
						onClose: () => {
							setCreateGroupOpen(false);
							setGroupTitleDraft("");
							setError(void 0);
						},
						closeLabel: t("sessions.close"),
						title: t("workspace.createGroup"),
						description: t("workspace.createGroupDescription"),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dcu-wb-rename-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								onClick: () => {
									setCreateGroupOpen(false);
									setGroupTitleDraft("");
									setError(void 0);
								},
								children: t("sessions.cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								disabled: groupTitleDraft.trim() === "",
								onClick: submitCreateGroup,
								children: t("sessions.save")
							})]
						}),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: "dcu-wb-rename-input",
							"aria-label": t("workspace.groupName"),
							value: groupTitleDraft,
							autoFocus: true,
							onChange: (event) => {
								setGroupTitleDraft(event.target.value);
								setError(void 0);
							},
							onKeyDown: (event) => {
								if (event.key === "Enter" && !event.nativeEvent.isComposing && event.keyCode !== 229) {
									event.preventDefault();
									submitCreateGroup();
								}
							}
						}), error !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dcu-wb-error",
							role: "alert",
							children: t("sessions.failed", { message: error })
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: deleteGroupId !== void 0,
						onClose: () => {
							setDeleteGroupId(void 0);
						},
						closeLabel: t("sessions.close"),
						title: t("workspace.deleteGroup", { name: workspaceGroups.find((group) => group.id === deleteGroupId)?.title ?? "" }),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dcu-wb-rename-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								onClick: () => {
									setDeleteGroupId(void 0);
								},
								children: t("sessions.cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								className: "dcu-wb-delete-button",
								onClick: () => {
									if (deleteGroupId !== void 0) setWorkspaceGroups((current) => deleteWorkspaceGroup(current, deleteGroupId));
									setDeleteGroupId(void 0);
								},
								children: t("workspace.deleteGroupAction")
							})]
						}),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dcu-wb-delete-copy",
							children: t("workspace.deleteGroupDescription")
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: renameTarget !== void 0,
						onClose: () => {
							setRenameTarget(void 0);
							setError(void 0);
						},
						closeLabel: t("sessions.close"),
						title: renameTarget?.kind === "workspace" ? t("workspace.rename") : t("sessions.rename"),
						description: t("sessions.renameDescription"),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dcu-wb-rename-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								onClick: () => {
									setRenameTarget(void 0);
								},
								children: t("sessions.cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								disabled: busy !== void 0 || renameDraft.trim() === "",
								onClick: submitRename,
								children: t("sessions.save")
							})]
						}),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: "dcu-wb-rename-input",
							"aria-label": renameTarget?.kind === "workspace" ? t("workspace.rename") : t("sessions.rename"),
							value: renameDraft,
							autoFocus: true,
							onFocus: (event) => {
								event.target.select();
							},
							onChange: (event) => {
								setRenameDraft(event.target.value);
								setError(void 0);
							},
							onKeyDown: (event) => {
								if (event.key === "Enter") submitRename();
							}
						}), error !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dcu-wb-error",
							role: "alert",
							children: t("sessions.failed", { message: error })
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: archiveWorkspaceTarget !== void 0,
						onClose: () => {
							if (busy !== "archive-workspace") {
								setArchiveWorkspaceTarget(void 0);
								setError(void 0);
							}
						},
						closeLabel: t("sessions.close"),
						title: t("workspace.archiveTitle", { count: archiveWorkspaceTarget?.sessionIds.length ?? 0 }),
						description: archiveWorkspaceTarget === void 0 ? void 0 : t("workspace.archiveDescription", { name: archiveWorkspaceTarget.title }),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dcu-wb-rename-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								disabled: busy === "archive-workspace",
								onClick: () => {
									setArchiveWorkspaceTarget(void 0);
									setError(void 0);
								},
								children: t("sessions.cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								disabled: busy === "archive-workspace",
								onClick: submitArchiveWorkspace,
								children: t("workspace.archiveConfirm")
							})]
						}),
						children: [busy === "archive-workspace" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dcu-wb-error",
							role: "status",
							children: t("workspace.archivePending")
						}), error !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dcu-wb-error",
							role: "alert",
							children: t("sessions.failed", { message: error })
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: sessionMoveTarget !== void 0,
						onClose: () => {
							if (busy !== "session-move") {
								setSessionMoveTarget(void 0);
								setError(void 0);
							}
						},
						closeLabel: t("sessions.close"),
						title: t("sessions.moveConfirmTitle", { project: sessionMoveTarget?.targetWorkspaceTitle ?? "" }),
						description: sessionMoveTarget === void 0 ? void 0 : t("sessions.moveConfirmDescription", { name: sessionMoveTarget.sessionTitle }),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dcu-wb-rename-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								disabled: busy === "session-move",
								onClick: () => {
									setSessionMoveTarget(void 0);
									setError(void 0);
								},
								children: t("sessions.cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								disabled: busy === "session-move",
								onClick: submitSessionMove,
								children: t("sessions.moveConfirmAction")
							})]
						}),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dcu-wb-move-target",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolderCloseMedium, { size: 16 }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dcu-wb-move-target-copy",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "dcu-wb-move-project",
										children: sessionMoveTarget?.targetWorkspaceTitle
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "dcu-wb-move-path",
										children: sessionMoveTarget?.targetPath
									})]
								})]
							}),
							busy === "session-move" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dcu-wb-error",
								role: "status",
								children: t("sessions.movePending")
							}),
							error !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dcu-wb-error",
								role: "alert",
								children: t("sessions.failed", { message: error })
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: deleteTarget !== void 0,
						onClose: () => {
							if (busy !== "delete-workspace" && busy !== "delete-session") {
								setDeleteTarget(void 0);
								setError(void 0);
							}
						},
						closeLabel: t("sessions.close"),
						title: deleteTarget?.kind === "session" ? t("sessions.delete") : t("workspace.delete"),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dcu-wb-rename-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								disabled: busy === "delete-workspace" || busy === "delete-session",
								onClick: () => {
									setDeleteTarget(void 0);
									setError(void 0);
								},
								children: t("sessions.cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								className: "dcu-wb-delete-button",
								disabled: busy === "delete-workspace" || busy === "delete-session",
								onClick: submitDelete,
								children: deleteTarget?.kind === "session" ? t("sessions.delete") : t("workspace.delete")
							})]
						}),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dcu-wb-delete-copy",
								children: deleteTarget === void 0 ? "" : deleteTarget.kind === "session" ? t("sessions.deleteDescription", { name: deleteTarget.title }) : t("workspace.deleteDescription", { name: deleteTarget.title })
							}),
							busy === "delete-workspace" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dcu-wb-error",
								role: "status",
								children: t("workspace.deletePending")
							}),
							busy === "delete-session" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dcu-wb-error",
								role: "status",
								children: t("sessions.deletePending")
							}),
							error !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dcu-wb-error",
								role: "alert",
								children: t("sessions.failed", { message: error })
							})
						]
					})
				]
			});
		}
		function WorkspaceShortcutBridge({ source, openSearch, startSession, renderDirectoryFlow, t }) {
			const { searchRequest, addRequested, bindings } = (0, react.useSyncExternalStore)(source.subscribe, source.getSnapshot, source.getSnapshot);
			const seenSearch = (0, react.useRef)(searchRequest);
			const openSearchRef = (0, react.useRef)(openSearch);
			openSearchRef.current = openSearch;
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)();
			const mounted = (0, react.useRef)(true);
			const pending = (0, react.useRef)(false);
			const pickedPath = (0, react.useRef)(void 0);
			const currentBindings = (0, react.useRef)(bindings);
			currentBindings.current = bindings;
			(0, react.useEffect)(() => {
				mounted.current = true;
				return () => {
					mounted.current = false;
				};
			}, []);
			(0, react.useEffect)(() => {
				pending.current = false;
				pickedPath.current = void 0;
				setBusy(false);
				setError(void 0);
			}, [bindings]);
			(0, react.useEffect)(() => {
				if (searchRequest === seenSearch.current) return;
				seenSearch.current = searchRequest;
				bindings?.closeAddWorkspace();
				openSearchRef.current();
			}, [searchRequest, bindings]);
			(0, react.useEffect)(() => {
				bindings?.setDirectoryBusy(addRequested || busy || error !== void 0);
				return () => {
					bindings?.setDirectoryBusy(false);
				};
			}, [
				bindings,
				addRequested,
				busy,
				error
			]);
			const fail = (message) => {
				bindings?.closeAddWorkspace();
				setError(message);
			};
			const isCurrent = () => mounted.current && source.getSnapshot().bindings === bindings && currentBindings.current === bindings;
			const pick = (path) => {
				if (!bindings || pending.current) return;
				pickedPath.current = path;
				pending.current = true;
				setError(void 0);
				setBusy(true);
				bindings.createWorkspace({ path }).then((workspace) => {
					if (!isCurrent()) return;
					bindings.closeAddWorkspace();
					startSession(workspace.workspaceId);
				}).catch((reason) => {
					if (isCurrent()) fail(reason instanceof Error ? reason.message : String(reason));
				}).finally(() => {
					if (isCurrent()) {
						pending.current = false;
						setBusy(false);
					}
				});
			};
			const chooseAgain = () => {
				setError(void 0);
				pickedPath.current = void 0;
				bindings?.setDirectoryBusy(false);
				bindings?.requestAddWorkspace?.();
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [renderDirectoryFlow({
				open: addRequested,
				busy,
				onCancel: () => {
					bindings?.closeAddWorkspace();
				},
				onError: (message) => {
					pickedPath.current = void 0;
					fail(message);
				},
				onPicked: pick
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
				open: error !== void 0,
				onClose: () => {
					setError(void 0);
				},
				title: t("workspace.addFailed"),
				closeLabel: t("sessions.close"),
				footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					pickedPath.current !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						disabled: busy,
						onClick: () => {
							pick(pickedPath.current);
						},
						children: t("workspace.retry")
					}),
					bindings?.requestAddWorkspace && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						disabled: busy,
						onClick: chooseAgain,
						children: t("workspace.chooseAgain")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						onClick: () => {
							setError(void 0);
						},
						children: t("sessions.close")
					})
				] }),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					role: "alert",
					children: error
				})
			})] });
		}
		/** 本插件独占的界面文案命名空间。 */
		const NS = "zhaoyang10.dshBestWorkspace";
		const zh = {
			"workspace.addFailed": "无法添加工作区",
			"workspace.add": "添加工作区",
			"workspace.retry": "重试",
			"workspace.chooseAgain": "重新选择",
			"navigation.back": "后退",
			"navigation.forward": "前进",
			"home.resizeInput": "拖动调整输入区宽度",
			"home.projectSearch": "搜索项目",
			"home.projectEmpty": "没有匹配的项目",
			"home.suggestions": "开始一项任务",
			"home.workspace": "请先选择工作区，再选择任务。",
			"home.draft": "已保留当前草稿和附件；清空输入后可填入任务建议。",
			"home.busy": "当前输入正在处理中，请稍后再试。",
			"home.explore": "探索并理解代码",
			"home.build": "构建新功能、应用或工具",
			"home.review": "审查代码并提出修改建议",
			"home.fix": "修复问题和失败",
			"home.explore.task1": "了解项目结构",
			"home.explore.prompt1": "请探索当前工作区的代码，解释项目结构、主要入口和模块之间的关系。",
			"home.explore.task2": "理解一项功能",
			"home.explore.prompt2": "我想了解一项功能的实现。先问我具体是哪项功能，再沿调用关系解释。",
			"home.build.task1": "实现一项新功能",
			"home.build.prompt1": "我想在当前项目中实现一项新功能。先和我确认需求与验收标准，再实施。",
			"home.build.task2": "构建一个小工具",
			"home.build.prompt2": "我想构建一个小工具。先问我目标、输入和输出，再结合当前项目提出方案。",
			"home.review.task1": "评审当前改动",
			"home.review.prompt1": "请评审当前工作区的未提交改动，优先指出真实缺陷、回归风险和缺少的测试；先不要修改。",
			"home.review.task2": "检查代码质量",
			"home.review.prompt2": "请检查当前项目的代码质量，给出有源码依据的改进建议，先评估不改动。",
			"home.fix.task1": "排查一个问题",
			"home.fix.prompt1": "我遇到了一个问题。先问我复现步骤、预期和实际表现，再定位根因并修复。",
			"home.fix.task2": "修复失败的测试",
			"home.fix.prompt2": "请运行当前项目适用的测试，定位失败根因并做最小修复，保留有效的回归覆盖。",
			"settings.title": "设置",
			"settings.back": "返回应用",
			"settings.openDocument": "打开配置文件",
			"settings.advanced": "高级",
			"settings.documentTitle": "配置文件",
			"settings.documentDescription": "在外部编辑器中查看和编辑配置",
			"settings.documentOpen": "打开",
			"settings.documentOpening": "打开中…",
			"settings.developerTools.title": "显示代码工作视图",
			"settings.developerTools.description": "开启后，显示轨迹、本轮代码差异，可选择完整的 Agent 预设切换",
			"settings.developerTools.error": "保存失败，请重试",
			"settings.openDocumentError": "无法打开配置文件",
			"settings.search": "搜索设置…",
			"settings.personal": "个人",
			"settings.integrations": "集成",
			"settings.pluginConfig": "插件管理",
			"settings.records": "记录与应用",
			"settings.general": "常规",
			"settings.permissions": "权限",
			"settings.editor": "编辑器",
			"settings.noResults": "没有匹配的设置分类",
			"settings.filterHint": "仅筛选导航，选择分类后切换当前页面。",
			"settings.disconnected": "连接异常",
			"settings.reconnect": "立即重连",
			"settings.connecting": "连接中",
			"settings.recovered": "连接成功",
			"input.historyHint": "↑↓ 翻历史",
			"queueOrder.title": "排队顺序",
			"queueOrder.toEnd": "移到最后发送",
			"queueOrder.moved": "已移到最后发送。",
			"queueOrder.last": "已经在队列最后。",
			"queueOrder.attachment": "含附件的排队消息不能移动，否则会丢附件。",
			"queueOrder.busy": "正在移动，请稍候。",
			"queueOrder.noText": "（非文本内容）",
			"queueOrder.removeFailed": "无法从队列移除这条消息（可能已被发送或会话状态已变），请重试。",
			"queueOrder.failed": "移动失败，消息已放回队列末尾。",
			"queueOrder.failedUnrestored": "移动失败，请检查队列内容是否完整。",
			"sidebar.label": "DSH 导航",
			"sidebar.expand": "展开侧边栏",
			"sidebar.collapse": "收缩侧边栏",
			"sidebar.newTask": "新建任务",
			"sidebar.search": "搜索会话",
			"sidebar.mainMenu": "主菜单",
			"sidebar.extensions": "扩展管理",
			"sidebar.experts": "专家",
			"sidebar.skills": "技能",
			"sidebar.plugins": "插件管理",
			"sidebar.marketplace": "插件市场",
			"sidebar.builtinPlugins": "内置插件",
			"sidebar.connectors": "连接器",
			"sidebar.schedule": "定时任务",
			"sidebar.assistant": "IM助理",
			"sidebar.imSettings": "IM助理",
			"sidebar.tasksTab": "任务",
			"sidebar.channelsTab": "频道",
			"sidebar.scheduleTab": "定时",
			"sidebar.runsTab": "记录",
			"sidebar.overviewTab": "任务",
			"channels.empty": "还没有频道会话。先在设置 → IM助理 里连接渠道。",
			"channels.loadError": "无法读取频道会话。",
			"channel.dingtalk": "钉钉",
			"channel.feishu": "飞书",
			"channel.lark": "Lark",
			"channel.weixin": "微信",
			"channel.wecom": "企业微信",
			"channel.qq": "QQ",
			"channel.telegram": "Telegram",
			"channel.unknown": "频道",
			"schedule.empty": "还没有定时任务运行记录。",
			"schedule.groupActions": "{name} 的任务操作",
			"schedule.taskSettings": "任务设置",
			"schedule.archiveGroup": "归档整组会话",
			"schedule.archiveGroupConfirm": "确认归档",
			"schedule.archiveGroupDescription": "将归档“{name}”下的 {count} 个会话。归档后可以在“设置 → 已归档”中恢复。",
			"schedule.archiveGroupPending": "正在归档整组会话…",
			"schedule.archiveGroupPartial": "已归档 {archived} 个会话，另有 {failed} 个失败。可以重试剩余会话。",
			"search.placeholder": "搜索会话、设置和操作",
			"search.empty": "没有匹配的结果。",
			"search.sessions": "会话",
			"search.settings": "设置",
			"search.actions": "快捷操作",
			"workspace.label": "工作区会话",
			"workspace.pinned": "置顶",
			"workspace.pinnedEmpty": "拖动项目到此处置顶",
			"workspace.projects": "项目",
			"workspace.ungrouped": "未分组",
			"workspace.createGroup": "新建分组",
			"workspace.createGroupDescription": "输入分组名称，项目不会自动移动。",
			"workspace.groupName": "分组名称",
			"workspace.moveToGroup": "移动到分组",
			"workspace.removeFromGroup": "移至未分组",
			"workspace.deleteGroup": "删除分组“{name}”",
			"workspace.deleteGroupAction": "删除分组",
			"workspace.deleteGroupDescription": "删除分组只会将其中项目移至未分组，不会删除项目或会话。",
			"workspace.groupActions": "分组“{name}”的操作",
			"workspace.renameGroup": "重命名分组",
			"workspace.recent": "最近",
			"workspace.recentEmpty": "无聊天",
			"workspace.noChat": "暂无聊天",
			"workspace.showMore": "展开显示",
			"workspace.search": "搜索项目",
			"workspace.searchPlaceholder": "搜索项目和会话",
			"workspace.searchClose": "关闭搜索",
			"workspace.searchEmpty": "没有匹配的项目或会话",
			"workspace.empty": "暂无项目",
			"workspace.newSession": "新建会话",
			"workspace.rename": "重命名项目",
			"workspace.pin": "置顶项目",
			"workspace.unpin": "取消置顶",
			"workspace.archive": "归档所有会话",
			"workspace.archiveTitle": "归档 {count} 个会话？",
			"workspace.archiveDescription": "这会归档“{name}”中的全部会话，项目和文件夹仍会保留。",
			"workspace.archiveConfirm": "全部归档",
			"workspace.archivePending": "正在归档会话…",
			"workspace.openPath": "在资源管理器中打开",
			"workspace.copyPath": "复制当前工作目录",
			"workspace.openPathUnavailable": "当前宿主不支持在文件管理器中显示目录。",
			"workspace.openPathFailed": "无法在文件管理器中显示该目录。",
			"workspace.delete": "移除项目",
			"workspace.deleteDescription": "将把“{name}”从项目列表中移除。文件夹和会话记录会保留。",
			"workspace.deletePending": "正在移除项目…",
			"workspace.actions": "{name} 的项目操作",
			"workspace.taskCount": "{count} 个任务",
			"workspace.taskSummary": "{count} 个任务 · {unreadCount} 条未读",
			"workspace.edit": "重命名项目",
			"sessions.close": "关闭",
			"sessions.cancel": "取消",
			"sessions.save": "保存",
			"sessions.failed": "操作失败：{message}",
			"sessions.unknown": "找不到该会话。",
			"sessions.actions": "{name} 的会话操作",
			"sessions.markUnread": "标记为未读",
			"sessions.markRead": "标记为已读",
			"sessions.unread": "未读",
			"sessions.waitingAnswer": "等待回答",
			"sessions.waitingApproval": "等待审批",
			"sessions.planReview": "计划待审",
			"sessions.rename": "重命名会话",
			"sessions.renameDescription": "保持简短且易于识别",
			"sessions.renameInvalid": "会话名称无效，请修改后重试。",
			"sessions.renameFailed": "暂时无法重命名该会话，请稍后重试。",
			"sessions.archive": "归档会话",
			"sessions.archiveFailed": "暂时无法归档该会话，请稍后重试。",
			"sessions.pin": "置顶会话",
			"sessions.unpin": "取消置顶",
			"sessions.pinFailed": "暂时无法置顶该会话，请稍后重试。",
			"sessions.unpinFailed": "暂时无法取消置顶，请稍后重试。",
			"sessions.delete": "删除会话",
			"sessions.deleteDescription": "将永久删除会话“{name}”及其全部记录，此操作不可恢复。",
			"sessions.deletePending": "正在删除会话…",
			"sessions.deleteUnavailable": "未安装或无法连接归档管理插件。",
			"sessions.deleteFailed": "暂时无法删除该会话，请稍后重试。",
			"sessions.fork": "在新会话中继续",
			"sessions.forkUnavailable": "当前会话暂时无法在新会话中继续，请等待本轮结束后重试。",
			"sessions.forkFailed": "暂时无法创建新会话，请稍后重试。",
			"sessions.openPath": "在资源管理器中打开",
			"sessions.moveWorkspace": "项目",
			"sessions.moveUnavailable": "会话移动服务暂不可用，请重启 DSH 后重试。",
			"sessions.moveUnauthorized": "登录状态已失效，请刷新页面并重新登录。",
			"sessions.moveForbidden": "当前访问地址不受信任，或请求来源已被拒绝。",
			"sessions.moveNotFound": "会话或目标项目已不存在，请刷新后重试。",
			"sessions.moveSubagent": "子代理会话不能移动到其他项目。",
			"sessions.moveBusy": "该会话正在移动，请稍后重试。",
			"sessions.moveRollbackFailed": "会话移动失败，自动恢复未完整完成，请查看 DSH 服务端日志。",
			"sessions.moveFailed": "暂时无法移动该会话，原会话已保留。",
			"sessions.moveConfirmTitle": "将会话移至“{project}”？",
			"sessions.moveConfirmDescription": "“{name}”将移动到此项目，工作目录也会随之更改。",
			"sessions.moveConfirmAction": "移动",
			"sessions.movePending": "正在移动会话…",
			"sessions.copyPath": "复制工作目录",
			"sessions.copyTitle": "复制会话标题",
			"sessions.copyId": "复制会话 ID",
			"connectors.title": "连接器",
			"connectors.description": "显示当前会话可用的 MCP 连接器及其工具，不显示地址、命令或凭证。",
			"connectors.openSession": "请先打开一个会话以读取连接器。",
			"connectors.loading": "正在读取连接器…",
			"connectors.failed": "连接器目录暂不可用，请稍后重试。",
			"connectors.toolCount": "{count} 个工具",
			"connectors.empty": "当前会话没有可用的 MCP 连接器。",
			"connectors.promptReady": "已带入新会话",
			"connectors.promptRequired": "Prompt 不能为空。",
			"connectors.workspacesLoading": "DSH 工作区数据尚未就绪，请稍后重试。",
			"connectors.workspaceRequired": "请先选择一个工作区，再使用示例 Prompt。",
			"connectors.workspaceUnavailable": "DSH 工作区服务尚未就绪，请稍后重试。",
			"connectors.conversationUnavailable": "DSH 对话服务尚未就绪，请稍后重试。",
			"connectors.sessionPending": "新会话尚未就绪，请稍后重试。",
			"about.nav": "DSH 工作区侧栏",
			"about.title": "DSH 工作区侧栏",
			"about.viewProject": "GitHub",
			"about.feedback": "问题反馈",
			"about.checkUpdate": "检查更新",
			"about.checking": "正在检查更新…",
			"about.description": "为 DeepSeek Harness 提供 Codex 风格的左侧边栏：项目/会话树、分组、置顶、拖拽排序，以及输入框 ↑↓ 翻历史。",
			"about.features": "基本功能",
			"about.feature.sidebar": "Codex 风格侧栏、全局会话搜索与设置入口",
			"about.feature.search": "通过顶部搜索快速定位会话、设置页面和新建任务等快捷操作",
			"about.feature.workspace": "项目文件夹可展开、折叠、拖拽排序和置顶，并保留原生工作区能力",
			"about.feature.sessions": "会话支持重命名、置顶、未读标记、归档、删除及右键快捷操作",
			"about.feature.conversation": "保留原生消息、工具调用、输入、权限和模型选择，仅调整容器视觉",
			"about.feature.navigator": "当前会话提供轮次缩略导航，可快速跳转至每一次用户提问",
			"about.dependencies": "配套管理插件",
			"about.dependenciesDescription": "每个配套插件都可单独安装和更新，也可一键安装缺失项并更新旧版本。可分别检查 DSH 工作区侧栏、专家、技能、归档、IM、定时任务、BTW、Simplify、PUA、代码审查、宠物和应用市场。",
			"about.loading": "正在读取依赖安装状态…",
			"about.statusFailed": "暂时无法读取依赖安装状态。",
			"about.refreshFailed": "依赖状态刷新失败，当前显示上次成功读取的结果。",
			"about.installed": "已安装",
			"about.missing": "未安装",
			"about.updateAvailable": "可更新",
			"about.install": "安装",
			"about.update": "更新",
			"about.installing": "安装中",
			"about.updateAll": "全部安装/更新",
			"about.updatingAll": "安装/更新中",
			"about.upToDate": "所有配套插件均已安装并为最新版本。",
			"about.installFailed": "依赖安装失败，请稍后重试。",
			"about.installUnchanged": "安装命令已结束，但插件没有进入当前 Profile。请重试。",
			"about.installExitDesktop": "请先完全退出 DSH Desktop，再重新打开后更新。",
			"about.installStoreMismatch": "插件目录与 pnpm 仓库不一致。请完全退出 DSH Desktop 后再更新。",
			"about.installExitWeb": "无法覆盖正在运行的插件文件。请停止当前 DSH Web 后，在终端更新插件，再重新启动 DSH Web。",
			"about.installStoreMismatchWeb": "插件目录与 pnpm 仓库不一致。请停止当前 DSH Web 后重试；仍失败时重新安装该 Profile 的依赖。",
			"about.installWebFailed": "插件更新失败。请查看 DSH Web 终端输出后重试。",
			"about.installBuildPolicy": "插件依赖的 pnpm 构建脚本策略尚未确认，请更新 Profile 配置后重试。",
			"about.installPnpmMissing": "当前环境找不到 pnpm，请安装 pnpm 并重启 DSH 后重试。",
			"about.installTimeout": "插件安装超时，请检查网络后重试。",
			"about.installServiceUnavailable": "DSH Desktop 依赖管理服务尚未就绪，请重启后重试。",
			"about.restartRequired": "正在热更新插件，窗口会自动刷新。",
			"about.restartManually": "安装完成。当前 Web 无法自动重启，请重启 DSH Web 后刷新页面。",
			"about.progressHint": "正在安装插件…",
			"about.packagesDone": "已完成 {0} 个包",
			"about.progress.resolving": "解析依赖",
			"about.progress.downloading": "下载中",
			"about.progress.linking": "写入文件",
			"about.progress.building": "构建中",
			"about.dependency.dsh": "DeepSeek Harness",
			"about.dependency.suite": "Codex 套件",
			"about.dependency.ui": "DSH 工作区侧栏",
			"about.dependency.experts": "专家管理",
			"about.dependency.skills": "技能管理",
			"about.dependency.archive": "归档会话",
			"about.dependency.im": "IM助理",
			"about.dependency.schedule": "定时任务",
			"about.dependency.pet": "Codex 宠物",
			"about.dependency.btw": "BTW 旁问",
			"about.dependency.simplify": "Simplify",
			"about.dependency.pua": "PUA",
			"about.dependency.review": "代码审查",
			"about.dependency.market": "应用市场",
			"about.totalDownloads": "npm 累计下载",
			"about.downloadsUnavailable": "暂不可用",
			"about.downloadsSource": "npm 官方统计：自包创建日至昨日的累计下载次数，点击查看 npm 包",
			"turns.label": "当前会话轮次导航",
			"turns.untitled": "未命名提问",
			"turns.jump": "跳转到第 {index} 轮：{summary}",
			"time.justNow": "刚刚",
			"time.justNowShort": "刚刚",
			"time.minutes": "{count}分",
			"time.hours": "{count}小时",
			"time.days": "{count}天",
			"time.weeks": "{count}周",
			"time.months": "{count}个月",
			"time.years": "{count}年",
			"errors.unauthorized": "请先登录 DSH，再重试。",
			"errors.forbidden": "请求被安全检查拒绝，请从可信的 DSH 地址重试。",
			"errors.serviceUnavailable": "服务暂不可用，请稍后重试。",
			"workspace.preferencesLocalOnly": "项目偏好尚未同步，当前使用本地缓存。",
			"errors.generic": "操作未完成，请重试。",
			"errors.groupInvalid": "分组信息无效。",
			"errors.workspaceInvalid": "项目标识无效。",
			"errors.groupMissing": "目标分组不存在。",
			"errors.orderAnchorMissing": "排序位置已失效，请重试。",
			"sessionTitle.system": "为编程助手会话生成标题。\n只输出一行，恰好两段：类型｜主题\n类型必须是其中一个：{types}\n主题必须是具体事项，不能重复类型，不要写类型名或空主题。不要写日期或表情，不要引号、前缀、解释或 Markdown。\n主题使用用户消息的语言。",
			"sessionTitle.userFrame": "根据这条用户消息生成会话标题。只返回“类型｜主题”一行，不要第三段，不要重复主题。",
			"sessionTitle.type.feature": "功能",
			"sessionTitle.type.design": "设计",
			"sessionTitle.type.fix": "修复",
			"sessionTitle.type.optimize": "优化",
			"sessionTitle.type.release": "发布",
			"sessionTitle.type.explore": "探索",
			"sessionTitle.type.docs": "文档",
			"sessionTitle.type.research": "研究",
			"meta.locale": "zh-CN"
		};
		const en = {
			"workspace.addFailed": "Could not add workspace",
			"workspace.add": "Add workspace",
			"workspace.retry": "Retry",
			"workspace.chooseAgain": "Choose again",
			"navigation.back": "Back",
			"navigation.forward": "Forward",
			"home.resizeInput": "Drag to resize the input area",
			"home.projectSearch": "Search projects",
			"home.projectEmpty": "No matching projects",
			"home.suggestions": "Start a task",
			"home.workspace": "Choose a workspace first, then select a task.",
			"home.draft": "Your draft and attachments are preserved. Clear the input to use a suggestion.",
			"home.busy": "The input is busy. Please try again shortly.",
			"home.explore": "Explore and understand code",
			"home.build": "Build features, apps, or tools",
			"home.review": "Review code and suggest changes",
			"home.fix": "Fix bugs and failures",
			"home.explore.task1": "Explain the project structure",
			"home.explore.prompt1": "Explore this workspace and explain its structure, main entry points, and module relationships.",
			"home.explore.task2": "Understand a feature",
			"home.explore.prompt2": "Help me understand a feature. First ask which feature, then explain its implementation and call flow.",
			"home.build.task1": "Implement a feature",
			"home.build.prompt1": "Help me implement a feature in this project. First clarify requirements and acceptance criteria.",
			"home.build.task2": "Build a small tool",
			"home.build.prompt2": "Help me build a small tool. First ask about its goal, inputs, and outputs, then propose an approach.",
			"home.review.task1": "Review current changes",
			"home.review.prompt1": "Review uncommitted changes for bugs, regressions, and missing tests. Do not modify files yet.",
			"home.review.task2": "Inspect code quality",
			"home.review.prompt2": "Inspect code quality in this project and suggest improvements grounded in the source. Assess only; do not edit.",
			"home.fix.task1": "Investigate a bug",
			"home.fix.prompt1": "Help me fix a bug. First ask for reproduction steps, expected behavior, and actual behavior.",
			"home.fix.task2": "Fix failing tests",
			"home.fix.prompt2": "Run the applicable project tests, identify failure causes, and make minimal fixes with meaningful regression coverage.",
			"settings.title": "Settings",
			"settings.back": "Back to app",
			"settings.openDocument": "Open configuration file",
			"settings.advanced": "Advanced",
			"settings.documentTitle": "Configuration file",
			"settings.documentDescription": "View and edit configuration in an external editor",
			"settings.documentOpen": "Open",
			"settings.documentOpening": "Opening…",
			"settings.developerTools.title": "Show coding view",
			"settings.developerTools.description": "Shows trajectory, code diffs, and all Agent presets",
			"settings.developerTools.error": "Could not save. Please try again.",
			"settings.openDocumentError": "Could not open configuration file",
			"settings.search": "Search settings…",
			"settings.personal": "Personal",
			"settings.integrations": "Integrations",
			"settings.pluginConfig": "Plugin manager",
			"settings.records": "Records and app",
			"settings.general": "General",
			"settings.permissions": "Permissions",
			"settings.editor": "Editor",
			"settings.noResults": "No matching settings categories",
			"settings.filterHint": "Navigation is filtered. Select a category to switch pages.",
			"settings.disconnected": "Disconnected",
			"settings.reconnect": "Reconnect now",
			"settings.connecting": "Connecting",
			"settings.recovered": "Connected",
			"input.historyHint": "↑↓ History",
			"queueOrder.title": "Queue order",
			"queueOrder.toEnd": "Move to the end of the queue",
			"queueOrder.moved": "Moved to the end of the queue.",
			"queueOrder.last": "Already last in the queue.",
			"queueOrder.attachment": "Queued items with attachments cannot be moved; the attachment would be lost.",
			"queueOrder.busy": "Moving, please wait.",
			"queueOrder.noText": "(non-text content)",
			"queueOrder.removeFailed": "Could not remove this message from the queue (it may have been sent already, or the session changed). Please try again.",
			"queueOrder.failed": "Moving failed; the message was put back at the end of the queue.",
			"queueOrder.failedUnrestored": "Moving failed; please check the queue contents.",
			"sidebar.label": "DSH navigation",
			"sidebar.expand": "Expand sidebar",
			"sidebar.collapse": "Collapse sidebar",
			"sidebar.newTask": "New task",
			"sidebar.search": "Search conversations",
			"sidebar.mainMenu": "Main menu",
			"sidebar.extensions": "Extensions",
			"sidebar.experts": "Experts",
			"sidebar.skills": "Skills",
			"sidebar.plugins": "Plugin manager",
			"sidebar.marketplace": "Plugin Market",
			"sidebar.builtinPlugins": "Built-in plugins",
			"sidebar.connectors": "Connectors",
			"sidebar.schedule": "Scheduled tasks",
			"sidebar.assistant": "IM Assistant",
			"sidebar.imSettings": "IM Assistant",
			"sidebar.tasksTab": "Tasks",
			"sidebar.channelsTab": "Channels",
			"sidebar.scheduleTab": "Schedule",
			"sidebar.runsTab": "Records",
			"sidebar.overviewTab": "Tasks",
			"channels.empty": "No channel conversations yet. Connect a channel in Settings → IM Assistant.",
			"channels.loadError": "Could not load channel conversations.",
			"channel.dingtalk": "DingTalk",
			"channel.feishu": "Feishu",
			"channel.lark": "Lark",
			"channel.weixin": "WeChat",
			"channel.wecom": "WeCom",
			"channel.qq": "QQ",
			"channel.telegram": "Telegram",
			"channel.unknown": "Channel",
			"schedule.empty": "No scheduled-task runs yet.",
			"schedule.groupActions": "Task actions for {name}",
			"schedule.taskSettings": "Task settings",
			"schedule.archiveGroup": "Archive all conversations",
			"schedule.archiveGroupConfirm": "Archive all",
			"schedule.archiveGroupDescription": "Archive all {count} conversations for “{name}”. You can restore them later in Settings → Archived.",
			"schedule.archiveGroupPending": "Archiving conversations…",
			"schedule.archiveGroupPartial": "Archived {archived} conversations; {failed} failed. You can retry the remaining conversations.",
			"search.placeholder": "Search conversations, settings, and actions",
			"search.empty": "No matching results.",
			"search.sessions": "Conversations",
			"search.settings": "Settings",
			"search.actions": "Quick actions",
			"workspace.label": "Workspace conversations",
			"workspace.projects": "Projects",
			"workspace.ungrouped": "Ungrouped",
			"workspace.createGroup": "Create group",
			"workspace.createGroupDescription": "Enter a group name. Projects will not move automatically.",
			"workspace.groupName": "Group name",
			"workspace.moveToGroup": "Move to group",
			"workspace.removeFromGroup": "Move to ungrouped",
			"workspace.deleteGroup": "Delete group {name}",
			"workspace.deleteGroupAction": "Delete group",
			"workspace.deleteGroupDescription": "Deleting this group moves its projects to Ungrouped. It does not delete projects or conversations.",
			"workspace.groupActions": "Actions for group {name}",
			"workspace.renameGroup": "Rename group",
			"workspace.recent": "Recents",
			"workspace.recentEmpty": "No chats",
			"workspace.noChat": "No chats",
			"workspace.showMore": "Show more",
			"workspace.search": "Search projects",
			"workspace.searchPlaceholder": "Search projects and conversations",
			"workspace.searchClose": "Close search",
			"workspace.searchEmpty": "No matching projects or conversations",
			"workspace.empty": "No projects",
			"workspace.newSession": "New conversation",
			"workspace.rename": "Rename project",
			"workspace.pin": "Pin project",
			"workspace.unpin": "Unpin",
			"workspace.archive": "Archive all conversations",
			"workspace.archiveTitle": "Archive {count} conversations?",
			"workspace.archiveDescription": "This archives every conversation in “{name}”. The project and folder remain available.",
			"workspace.archiveConfirm": "Archive all",
			"workspace.archivePending": "Archiving conversations…",
			"workspace.pinned": "Pinned",
			"workspace.pinnedEmpty": "Drag a project here to pin it",
			"workspace.openPath": "Open in file explorer",
			"workspace.copyPath": "Copy working directory",
			"workspace.openPathUnavailable": "This host cannot reveal folders in the file manager.",
			"workspace.openPathFailed": "Could not reveal this folder in the file manager.",
			"workspace.delete": "Remove project",
			"workspace.deleteDescription": "This removes “{name}” from the project list. The folder and conversation records remain.",
			"workspace.deletePending": "Removing project…",
			"workspace.actions": "Project actions for {name}",
			"workspace.taskCount": "{count} tasks",
			"workspace.taskSummary": "{count} tasks · {unreadCount} unread",
			"workspace.edit": "Rename project",
			"sessions.close": "Close",
			"sessions.cancel": "Cancel",
			"sessions.save": "Save",
			"sessions.failed": "Action failed: {message}",
			"sessions.unknown": "Conversation not found.",
			"sessions.actions": "Conversation actions for {name}",
			"sessions.markUnread": "Mark as unread",
			"sessions.markRead": "Mark as read",
			"sessions.unread": "Unread",
			"sessions.waitingAnswer": "Waiting for answer",
			"sessions.waitingApproval": "Waiting for approval",
			"sessions.planReview": "Plan awaiting review",
			"sessions.rename": "Rename conversation",
			"sessions.renameDescription": "Keep it short and easy to recognize.",
			"sessions.renameInvalid": "The conversation name is invalid. Change it and try again.",
			"sessions.renameFailed": "The conversation could not be renamed. Try again later.",
			"sessions.archive": "Archive conversation",
			"sessions.archiveFailed": "The conversation could not be archived. Try again later.",
			"sessions.pin": "Pin conversation",
			"sessions.unpin": "Unpin conversation",
			"sessions.pinFailed": "The conversation could not be pinned. Try again later.",
			"sessions.unpinFailed": "The conversation could not be unpinned. Try again later.",
			"sessions.delete": "Delete conversation",
			"sessions.deleteDescription": "This permanently deletes “{name}” and all of its records. This cannot be undone.",
			"sessions.deletePending": "Deleting conversation…",
			"sessions.deleteUnavailable": "The archive manager plugin is not installed or unavailable.",
			"sessions.deleteFailed": "The conversation could not be deleted. Try again later.",
			"sessions.fork": "Continue in new conversation",
			"sessions.forkUnavailable": "This conversation cannot be continued in a new conversation right now. Try again after the current turn finishes.",
			"sessions.forkFailed": "A new conversation could not be created. Try again later.",
			"sessions.openPath": "Open in file explorer",
			"sessions.moveWorkspace": "Project",
			"sessions.moveUnavailable": "Conversation moving is unavailable. Restart DSH and try again.",
			"sessions.moveUnauthorized": "Your login session has expired. Refresh the page and sign in again.",
			"sessions.moveForbidden": "The current address is not trusted, or the request origin was rejected.",
			"sessions.moveNotFound": "The conversation or target project no longer exists. Refresh and try again.",
			"sessions.moveSubagent": "Subagent conversations cannot be moved to another project.",
			"sessions.moveBusy": "This conversation is already being moved. Try again shortly.",
			"sessions.moveRollbackFailed": "The conversation could not be moved, and automatic recovery did not complete. Check the DSH server logs.",
			"sessions.moveFailed": "The conversation could not be moved. The original conversation was preserved.",
			"sessions.moveConfirmTitle": "Move conversation to “{project}”?",
			"sessions.moveConfirmDescription": "“{name}” will move to this project, and its working directory will change with it.",
			"sessions.moveConfirmAction": "Move",
			"sessions.movePending": "Moving conversation…",
			"sessions.copyPath": "Copy working directory",
			"sessions.copyTitle": "Copy conversation title",
			"sessions.copyId": "Copy conversation ID",
			"connectors.title": "Connectors",
			"connectors.description": "Shows MCP connectors and tools available to this session without exposing addresses, commands, or credentials.",
			"connectors.openSession": "Open a conversation to load connectors.",
			"connectors.loading": "Loading connectors…",
			"connectors.failed": "Connectors are unavailable. Try again shortly.",
			"connectors.toolCount": "{count} tools",
			"connectors.empty": "This conversation has no available MCP connectors.",
			"connectors.promptReady": "Added to a new conversation",
			"connectors.promptRequired": "The prompt cannot be empty.",
			"connectors.workspacesLoading": "DSH workspace data is still loading. Try again shortly.",
			"connectors.workspaceRequired": "Select a workspace before using an example prompt.",
			"connectors.workspaceUnavailable": "The DSH workspace service is not ready. Try again shortly.",
			"connectors.conversationUnavailable": "The DSH conversation service is not ready. Try again shortly.",
			"connectors.sessionPending": "The new conversation is not ready yet. Try again shortly.",
			"about.nav": "DSH Workspace Sidebar",
			"about.title": "DSH Workspace Sidebar",
			"about.viewProject": "GitHub",
			"about.feedback": "Issues",
			"about.checkUpdate": "Check for updates",
			"about.checking": "Checking…",
			"about.description": "A Codex-style left sidebar for DeepSeek Harness: project/session tree, grouping, pinning, drag reordering, and ↑/↓ input history.",
			"about.features": "Core features",
			"about.feature.sidebar": "Codex-style sidebar, global conversation search, and settings entry points",
			"about.feature.search": "Find conversations, settings pages, and quick actions from the top search panel",
			"about.feature.workspace": "Expand, collapse, reorder, and pin workspace folders while retaining native workspace behavior",
			"about.feature.sessions": "Rename, pin, mark unread, archive, delete, or use context actions for conversations",
			"about.feature.conversation": "Keeps native messages, tool calls, composer, permissions, and model selection while refining the container visuals",
			"about.feature.navigator": "Navigate directly to each user prompt with the current conversation turn navigator",
			"about.dependencies": "Companion management plugins",
			"about.dependenciesDescription": "Install or update each companion separately, or install missing plugins and update old versions in one action. Check DSH Workspace Sidebar, expert, skill, archive, IM, scheduled-task, BTW, Simplify, PUA, code review, pet, and marketplace plugins on their own.",
			"about.loading": "Loading dependency status…",
			"about.statusFailed": "Dependency status is temporarily unavailable.",
			"about.refreshFailed": "Dependency status refresh failed. Showing the last successful result.",
			"about.installed": "Installed",
			"about.missing": "Not installed",
			"about.updateAvailable": "Update available",
			"about.install": "Install",
			"about.update": "Update",
			"about.installing": "Installing",
			"about.updateAll": "Install/update all",
			"about.updatingAll": "Installing/updating",
			"about.upToDate": "All companion plugins are installed and up to date.",
			"about.installFailed": "Dependency installation failed. Try again later.",
			"about.installUnchanged": "The install command finished, but the plugin did not enter this profile. Try again.",
			"about.installExitDesktop": "Quit DSH Desktop completely, reopen it, and try the update again.",
			"about.installStoreMismatch": "The plugin directory and pnpm store do not match. Quit DSH Desktop completely and try again.",
			"about.installExitWeb": "Running plugin files cannot be replaced. Stop the current DSH Web host, update the plugin from a terminal, then restart DSH Web.",
			"about.installStoreMismatchWeb": "The plugin directory and pnpm store do not match. Stop the current DSH Web host and try again; if it persists, reinstall this Profile's dependencies.",
			"about.installWebFailed": "Plugin update failed. Check the DSH Web terminal output and try again.",
			"about.installBuildPolicy": "The pnpm build-script policy for this plugin is not configured. Update the Profile configuration and try again.",
			"about.installPnpmMissing": "pnpm is not available. Install pnpm, restart DSH, and try again.",
			"about.installTimeout": "Plugin installation timed out. Check the network and try again.",
			"about.installServiceUnavailable": "The DSH Desktop dependency service is not ready. Restart DSH Desktop and try again.",
			"about.restartRequired": "Updating plugins now. The window will refresh automatically.",
			"about.restartManually": "Installation complete. This Web host cannot restart itself; restart DSH Web, then refresh the page.",
			"about.progressHint": "Installing plugin…",
			"about.packagesDone": "{0} packages done",
			"about.progress.resolving": "Resolving",
			"about.progress.downloading": "Downloading",
			"about.progress.linking": "Writing files",
			"about.progress.building": "Building",
			"about.dependency.dsh": "DeepSeek Harness",
			"about.dependency.suite": "Codex suite",
			"about.dependency.ui": "DSH 工作区侧栏",
			"about.dependency.experts": "Expert management",
			"about.dependency.skills": "Skill management",
			"about.dependency.archive": "Archived conversations",
			"about.dependency.im": "IM Assistant",
			"about.dependency.schedule": "Scheduled tasks",
			"about.dependency.pet": "Codex Pet",
			"about.dependency.btw": "BTW",
			"about.dependency.simplify": "Simplify",
			"about.dependency.pua": "PUA",
			"about.dependency.review": "Code Review",
			"about.dependency.market": "App Market",
			"about.totalDownloads": "npm total downloads",
			"about.downloadsUnavailable": "Unavailable",
			"about.downloadsSource": "Cumulative npm downloads from package creation through yesterday. View package on npm.",
			"turns.label": "Conversation turn navigation",
			"turns.untitled": "Untitled prompt",
			"turns.jump": "Jump to turn {index}: {summary}",
			"time.justNow": "Just now",
			"time.justNowShort": "now",
			"time.minutes": "{count}m",
			"time.hours": "{count}h",
			"time.days": "{count}d",
			"time.weeks": "{count}w",
			"time.months": "{count}mo",
			"time.years": "{count}y",
			"errors.unauthorized": "Sign in to DSH, then try again.",
			"errors.forbidden": "The security check rejected this request. Try again from a trusted DSH address.",
			"errors.serviceUnavailable": "The service is unavailable. Try again later.",
			"workspace.preferencesLocalOnly": "Workspace preferences are not synced. Using the local cache.",
			"errors.generic": "The action could not be completed. Try again.",
			"errors.groupInvalid": "The group information is invalid.",
			"errors.workspaceInvalid": "The project identifier is invalid.",
			"errors.groupMissing": "The target group no longer exists.",
			"errors.orderAnchorMissing": "The target position is no longer available. Try again.",
			"sessionTitle.system": "Generate a title for a coding-assistant conversation.\nOutput exactly one line with two parts: Type｜Theme\nType must be one of: {types}\nThe theme must be a concrete subject and must not repeat the type. Do not write dates, emoji, quotes, prefixes, explanations, or Markdown.\nWrite the theme in the language of the user message.",
			"sessionTitle.userFrame": "Generate a conversation title from this user message. Return only one Type｜Theme line. Do not add a third part or repeat the theme.",
			"sessionTitle.type.feature": "Feature",
			"sessionTitle.type.design": "Design",
			"sessionTitle.type.fix": "Fix",
			"sessionTitle.type.optimize": "Optimize",
			"sessionTitle.type.release": "Release",
			"sessionTitle.type.explore": "Explore",
			"sessionTitle.type.docs": "Docs",
			"sessionTitle.type.research": "Research",
			"meta.locale": "en-US"
		};
		/** 永久删除会话由归档管理插件通过 remote.workspaceRegistry.deleteSession 提供。 */
		function hasArchiveSessionDelete(value) {
			return value !== null && typeof value === "object" && typeof value.deleteSession === "function";
		}
		const SIDEBAR_CHROME_STYLE_ID = "dsh-best-workspace:sidebar-chrome";
		/** 保留宿主原生外壳（含原生插件菜单）；只补齐移植树所需的侧栏配色变量。 */
		function installSidebarChromeStyles() {
			if (typeof document === "undefined") return () => {};
			let style = document.getElementById(SIDEBAR_CHROME_STYLE_ID);
			if (style === null) {
				style = document.createElement("style");
				style.id = SIDEBAR_CHROME_STYLE_ID;
				style.textContent = [
					"nav[class*=\"panelList\"] button[class*=\"panelRow\"]:not([aria-haspopup=\"menu\"]) { display: none !important; }",
					":root {",
					"  --dcu-sidebar-primary: var(--dsw-alias-label-primary, CanvasText);",
					"  --dcu-sidebar-secondary: var(--dsw-alias-label-secondary, color-mix(in srgb, CanvasText 78%, Canvas));",
					"  --dcu-sidebar-tertiary: var(--dsw-alias-label-tertiary, color-mix(in srgb, CanvasText 62%, Canvas));",
					"  --dcu-sidebar-icon: var(--dsw-alias-label-secondary, color-mix(in srgb, CanvasText 78%, Canvas));",
					"  --dcu-sidebar-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, CanvasText 8%, transparent));",
					"  --dcu-sidebar-border: var(--dsw-alias-border-l1, color-mix(in srgb, CanvasText 12%, transparent));",
					"  --dcu-tip-bg: var(--dsw-alias-bg-layer-3, Canvas);",
					"  --dcu-tip-shadow: var(--dsw-shadow-lg, 0 8px 24px color-mix(in srgb, CanvasText 14%, transparent));",
					"}"
				].join("\n");
				(document.head ?? document.documentElement).appendChild(style);
			}
			return () => {
				style?.remove();
			};
		}
		async function runHostAction(action, execute) {
			try {
				return await execute();
			} catch (reason) {
				if (reason instanceof UserFacingError || reason instanceof HostActionError) throw reason;
				throw new HostActionError(action, reason);
			}
		}
		/** 与宿主一致的新会话入口；优先 uiWorkspace，其次 workspaces 服务。 */
		async function startSidebarSession(ctx, workspaceId) {
			const uiWorkspace = probeService(ctx, "uiWorkspace");
			try {
				if (hasStartSession(uiWorkspace)) {
					await Promise.resolve(uiWorkspace.startSession(workspaceId));
					return true;
				}
				const workspaces = probeService(ctx, "workspaces");
				if (hasStartSession(workspaces)) {
					await Promise.resolve(workspaces.startSession(workspaceId));
					return true;
				}
				console.warn("DSH 工作区服务尚未就绪，无法新建会话。");
				return false;
			} catch (error) {
				console.warn("新建会话失败：", error);
				return false;
			}
		}
		/** 侧栏树外层：同时渲染目录选择桥接与工作区浏览器。 */
		function SidebarBrowserRoot(props) {
			const renderDirectoryFlow = (owner) => props.renderSlot("sidebar.codex.directoryFlow", owner);
			const [searchSignal, setSearchSignal] = react.useState(0);
			const requestSearch = () => setSearchSignal((count) => count + 1);
			return react.createElement(react.Fragment, null, react.createElement(WorkspaceShortcutBridge, {
				source: props.workspaceShortcuts,
				openSearch: requestSearch,
				startSession: props.startSession,
				renderDirectoryFlow,
				t: props.t
			}), react.createElement(CodexWorkspaceBrowser, {
				...props,
				searchSignal
			}));
		}
		/** 从原生面板行读取菜单项：行仍留在 DOM 中（仅 CSS 隐藏），点击由本菜单转发。 */
		function readPanelMenuRows() {
			if (typeof document === "undefined") return [];
			const rows = [];
			document.querySelectorAll("nav[class*=\"panelList\"] button[class*=\"panelRow\"]").forEach((node, index) => {
				if (node.getAttribute("aria-haspopup") === "menu") return;
				const label = (node.getAttribute("aria-label") ?? node.textContent ?? "").trim();
				if (label === "") return;
				rows.push({
					key: index + ":" + label,
					label,
					active: node.getAttribute("aria-current") === "page",
					select: () => node.click()
				});
			});
			return rows;
		}
		/** 侧栏“更多”菜单：收录原本平铺在置顶上方的功能入口，并保留原生浏览/创建插件动作。 */
		function SidebarMoreMenu(props) {
			const [, bump] = react.useState(0);
			react.useEffect(() => {
				bump(1);
			}, []);
			const rows = readPanelMenuRows();
			const dismiss = () => {
				try {
					props.onDismiss?.();
				} catch {}
			};
			return react.createElement(react.Fragment, null, rows.map((row) => react.createElement(_deepseek_ai_dsh_client_ui_primitives.MenuItemButton, {
				key: row.key,
				current: row.active,
				onSelect: () => {
					dismiss();
					row.select();
				}
			}, row.label)));
		}
		const INPUT_HISTORY_KEY = "dsh-best-workspace.input-history.v1";
		/**
		* 历史存档键迁移：早期版本的输入历史写在旧包名下的 localStorage 位置。
		* 这里保留读取是为了不丢用户已发送的消息；读到的内容会立即迁入新键并置空旧键，只读不回写。
		*/
		/** 已发布版本的存档命名空间（historical storage location），仅用于读取迁移，不参与任何包名或标识。 */
		const INPUT_HISTORY_LEGACY_NAMESPACES = Object.freeze(["michengai"]);
		const INPUT_HISTORY_LEGACY_KEYS = Object.freeze(INPUT_HISTORY_LEGACY_NAMESPACES.flatMap((ns) => [ns + ".codex-ui.input-history.v1", ns + ".btw.history.v1"]));
		const INPUT_HISTORY_MAX_STORAGE = 1e6;
		/** 只保存已发送文本；浏览器存储失败时仍保留本次内存历史。 */
		var InputHistory = class {
			storage;
			limit;
			warn;
			scopes = /* @__PURE__ */ new Map();
			constructor(storage, limit = 200, warn = console.warn) {
				this.storage = storage;
				this.limit = limit;
				this.warn = warn;
				try {
					let raw;
					let migrated = false;
					for (const key of [INPUT_HISTORY_KEY, ...INPUT_HISTORY_LEGACY_KEYS]) {
						const value = storage?.getItem(key);
						if (value !== null && value !== void 0) {
							raw = value;
							migrated = key !== INPUT_HISTORY_KEY;
							break;
						}
					}
					if (!raw) return;
					if (raw.length > INPUT_HISTORY_MAX_STORAGE) throw new Error("历史数据过大");
					const data = JSON.parse(raw);
					if (typeof data !== "object" || data === null || Array.isArray(data)) throw new Error("历史格式无效");
					for (const [key, value] of Object.entries(data).slice(-20)) if (Array.isArray(value)) this.scopes.set(key, value.filter((item) => typeof item === "string" && item.length <= 8e3).slice(-limit));
					if (migrated) storage?.setItem(INPUT_HISTORY_KEY, JSON.stringify(Object.fromEntries(this.scopes)));
				} catch {
					warn("输入历史读取失败，本次使用内存历史。");
				}
			}
			list(scope) {
				return this.scopes.get(scope) ?? [];
			}
			add(scope, text) {
				if (!text.trim() || text.length > 8e3) return;
				const previous = this.scopes.get(scope) ?? [];
				if (previous.at(-1) === text) return;
				this.scopes.delete(scope);
				this.scopes.set(scope, [...previous, text].slice(-this.limit));
				while (this.scopes.size > 20) this.scopes.delete(this.scopes.keys().next().value);
				let serialized = JSON.stringify(Object.fromEntries(this.scopes));
				while (serialized.length > INPUT_HISTORY_MAX_STORAGE && this.scopes.size) {
					const oldest = this.scopes.keys().next().value;
					const entries = this.scopes.get(oldest);
					entries.shift();
					if (!entries.length) this.scopes.delete(oldest);
					serialized = JSON.stringify(Object.fromEntries(this.scopes));
				}
				try {
					this.storage?.setItem(INPUT_HISTORY_KEY, serialized);
				} catch {
					this.warn("输入历史无法保存到浏览器，本次仍可使用。");
				}
			}
		};
		/** 从空输入进入，编辑历史即退出，避免覆盖用户的新草稿。 */
		var HistoryCursor = class {
			index;
			original = "";
			displayed = "";
			entries = [];
			reset() {
				this.index = void 0;
				this.entries = [];
			}
			move(direction, draft, entries) {
				if (this.index !== void 0 && draft !== this.displayed) this.reset();
				if (this.index === void 0) {
					if (direction !== -1 || draft !== "" || entries.length === 0) return void 0;
					this.original = draft;
					this.entries = [...entries];
					this.index = this.entries.length;
				}
				this.index = Math.max(0, Math.min(this.entries.length, this.index + direction));
				if (this.index === this.entries.length) {
					const restored = this.original;
					this.reset();
					return restored;
				}
				this.displayed = this.entries[this.index] ?? "";
				return this.displayed;
			}
		};
		/** 只处理当前输入框的历史按键，保持 IME、菜单和富内容的原有行为。 */
		function bindHistoryKeys(editor, adapter) {
			const cursor = new HistoryCursor();
			let composing = false;
			let writingHistory = false;
			const begin = () => {
				composing = true;
			};
			const end = () => {
				composing = false;
			};
			const changed = () => {
				if (!writingHistory) cursor.reset();
			};
			const keydown = (event) => {
				if (event.target !== editor && !editor.contains(event.target)) return;
				if (event.defaultPrevented || composing || event.isComposing || event.keyCode === 229 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || adapter.blocked()) return;
				if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
				const draft = adapter.draft();
				if (draft !== "" && !atHistoryBoundary(editor)) return;
				const next = cursor.move(event.key === "ArrowUp" ? -1 : 1, draft, adapter.entries());
				if (next === void 0) return;
				event.preventDefault();
				event.stopImmediatePropagation();
				writingHistory = true;
				try {
					adapter.setDraft(next);
				} finally {
					writingHistory = false;
				}
			};
			editor.addEventListener("compositionstart", begin);
			editor.addEventListener("compositionend", end);
			editor.addEventListener("input", changed);
			editor.addEventListener("keydown", keydown, true);
			return () => {
				editor.removeEventListener("compositionstart", begin);
				editor.removeEventListener("compositionend", end);
				editor.removeEventListener("input", changed);
				editor.removeEventListener("keydown", keydown, true);
			};
		}
		/** 召回文本中间或存在选区时，保留宿主编辑器的垂直光标移动。 */
		function atHistoryBoundary(editor) {
			if (editor instanceof HTMLTextAreaElement) return editor.selectionStart === editor.selectionEnd && (editor.selectionStart === 0 || editor.selectionEnd === editor.value.length);
			const selection = editor.ownerDocument.getSelection();
			if (!selection?.isCollapsed || !selection.rangeCount || !editor.contains(selection.anchorNode)) return false;
			const caret = selection.getRangeAt(0);
			const before = editor.ownerDocument.createRange();
			before.selectNodeContents(editor);
			before.setEnd(caret.startContainer, caret.startOffset);
			const after = editor.ownerDocument.createRange();
			after.selectNodeContents(editor);
			after.setStart(caret.endContainer, caret.endOffset);
			return before.toString() === "" || after.toString() === "";
		}
		/** 从本 slot 向上寻找唯一输入框，避免绑定侧栏、搜索或其他会话。 */
		function findComposer(anchor) {
			let parent = anchor.parentElement;
			while (parent && parent !== document.body) {
				const editors = parent.querySelectorAll("textarea:not([disabled]), [data-lexical-editor=\"true\"][contenteditable=\"true\"]");
				if (editors.length === 1) return editors[0];
				if (editors.length > 1) return void 0;
				parent = parent.parentElement;
			}
		}
		/** 统一旧版图片草稿与通用附件草稿，保护已有附件不被历史召回覆盖。 */
		function hasDraftAttachments(state) {
			return (state.attachmentIds?.length ?? 0) > 0 || (state.imageIds?.length ?? 0) > 0;
		}
		function InputHistoryHint({ t }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: `
    [data-composer-card] [data-input-scroll]{container:dcu-composer-input / inline-size}
    [data-composer-card] [data-composer-placeholder]{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
    [data-composer-card] [data-composer-placeholder]::after{
      content:${JSON.stringify(t("input.historyHint"))};
      color:var(--dsw-alias-label-caption);font-size:12px;line-height:18px;
      white-space:nowrap;flex:0 0 auto;margin-right:8px;
    }
    @container dcu-composer-input (max-width:560px){
      [data-composer-card] [data-composer-placeholder]::after{display:none}
    }
    @media(max-width:640px){
      [data-composer-card] [data-composer-placeholder]::after{display:none}
    }
  ` });
		}
		/** 隐形输入扩展：使用宿主状态和编辑动作，不替换编辑器或创建旁问界面。 */
		function InputHistoryDock({ ctx, sessionId, history, seen }) {
			const anchor = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				const binding = ctx.sessions.binding(sessionId);
				if (binding === void 0) return;
				const scope = ctx.sessions.list.getSnapshot().byId[sessionId]?.cwd ?? sessionId;
				const input = ctx.conversation.input.for(binding.ctx);
				const menu = ctx.inputTriggers.sessionOf(binding.ctx).menu;
				seen.set(binding, binding.eventSource.getSnapshot().revision);
				const collect = () => {
					const snapshot = binding.eventSource.getSnapshot();
					if (snapshot.change.kind !== "replace" && snapshot.revision <= (seen.get(binding) ?? -1)) return;
					seen.set(binding, snapshot.revision);
					if (snapshot.change.kind !== "append") return;
					for (const entry of snapshot.change.entries) {
						if (entry.event.type !== "user/message" || entry.event.data.source?.kind !== "user") continue;
						const text = entry.event.data.content.filter((block) => block.type === "text").map((block) => block.text).join("");
						history.add(scope, text);
					}
				};
				const offEvents = binding.eventSource.subscribe(collect);
				let previous = input.state.getSnapshot();
				const offInput = input.state.subscribe(() => {
					const next = input.state.getSnapshot();
					if (previous.phase === "submitting" && next.phase === "plain" && next.draft === "" && !hasDraftAttachments(previous) && previous.occurrences.length === 0) history.add(scope, previous.draft);
					previous = next;
				});
				let editor;
				let offKeys = () => {};
				const connect = () => {
					const next = anchor.current === null ? void 0 : findComposer(anchor.current);
					if (next === editor) return;
					offKeys();
					editor = next;
					if (editor === void 0) return;
					offKeys = bindHistoryKeys(editor, {
						draft: () => input.state.getSnapshot().draft,
						entries: () => history.list(scope),
						setDraft: (text) => input.setDraft(text),
						blocked: () => {
							const state = input.state.getSnapshot();
							return state.phase === "adjudicating" || state.phase === "submitting" || hasDraftAttachments(state) || state.occurrences.length > 0 || menu.getSnapshot().open;
						}
					});
				};
				connect();
				const parent = anchor.current?.parentElement?.parentElement;
				const observer = new MutationObserver(connect);
				if (parent !== null && parent !== void 0) observer.observe(parent, {
					childList: true,
					subtree: true
				});
				return () => {
					observer.disconnect();
					offKeys();
					offInput();
					offEvents();
				};
			}, [
				ctx,
				sessionId,
				history,
				seen
			]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				ref: anchor,
				hidden: true
			});
		}
		function registerInputHistory(ctx, NS) {
			let storage;
			try {
				storage = window.localStorage;
			} catch {
				console.warn("[dsh-best-workspace] 浏览器存储不可用，使用内存输入历史。");
			}
			const history = new InputHistory(storage);
			const seen = /* @__PURE__ */ new WeakMap();
			function Dock(props) {
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(InputHistoryDock, {
					ctx,
					sessionId: props.session.sessionId,
					history,
					seen
				});
			}
			ctx.slots.inject("conversation.input.dock", () => ctx.slots.register({
				name: "conversation.input.dock",
				id: "dsh-best-workspace-input-history",
				order: -100
			}, Dock));
			ctx.slots.inject("conversation.input.dock", () => ctx.slots.register({
				name: "conversation.input.dock",
				id: "dsh-best-workspace-input-history-hint",
				order: -100,
				locale: NS
			}, InputHistoryHint));
			ctx.slots.inject("conversation.input.dock", () => ctx.slots.register({
				name: "conversation.input.dock",
				id: "dsh-best-workspace-queue-order",
				order: -90,
				locale: NS,
				inject: (sessionId) => ({
					...createQueueOrderInjected(ctx, sessionId),
					t: ctx.locale.bind(NS)
				})
			}, QueueOrderPanel));
		}
		const inject = [
			"slots",
			"sessions",
			"workspaces",
			"layout",
			"locale",
			"connection",
			"inputTriggers",
			"conversation",
			"remote",
			"remote.session"
		];
		/** 只注册左侧边栏：接管 sidebar.workspaces，使用宿主工作区与会话服务。 */
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "dsh-best-workspace: dictionaries");
			const t = ctx.locale.bind(NS);
			ctx.effect(installSidebarChromeStyles, "dsh-best-workspace: sidebar chrome");
			const workspaceShortcuts = createWorkspaceShortcutSource(ctx.slots);
			ctx.effect(() => () => workspaceShortcuts.dispose(), "dsh-best-workspace: workspace shortcuts");
			registerWorkspaceDirectoryFlow(ctx);
			registerDirectoryPicker(ctx);
			registerInputHistory(ctx, NS);
			const openInApp = createOpenInAppHandle();
			const openInAppT = ctx.locale.bind(OPEN_IN_APP_NS);
			registerPromptEnhance(ctx);
			const archiveSession = (sessionId) => runHostAction("archive", () => archiveHostSession(ctx, sessionId));
			const pinSession = (sessionId) => runHostAction("pin", () => pinHostSession(ctx, sessionId));
			const unpinSession = (sessionId) => runHostAction("unpin", () => unpinHostSession(ctx, sessionId));
			const forkSession = async (sessionId) => {
				await runHostAction("fork", () => forkHostSession(ctx, sessionId));
			};
			const renameSession = async (sessionId, title) => {
				await runHostAction("rename", async () => {
					try {
						await renameHostSession(ctx, sessionId, title);
					} catch (reason) {
						if (reason instanceof UnknownSessionError) throw new UserFacingError(t("sessions.unknown"));
						throw reason;
					}
				});
			};
			const deleteSession = async (sessionId) => {
				const registry = ctx.get("remote.workspaceRegistry");
				if (!hasArchiveSessionDelete(registry)) throw new UserFacingError(t("sessions.deleteUnavailable"));
				await runHostAction("delete", async () => {
					const result = await registry.deleteSession(sessionId);
					if (!result.ok) throw result.error === void 0 ? new UserFacingError(t("sessions.deleteUnavailable")) : result.error;
				});
			};
			/**
			* 在文件管理器中显示目录。
			* 走宿主的 session Remote（openWorkspacePath + action: 'reveal'）——官方
			* ui-open-in-app 用的也是这一条；connection.api.host.openPath 在 Web 宿主上
			* 根本没有实现，调用必然失败。
			*/
			const openPath = async (path) => {
				const remote = ctx.remote?.session;
				const reveal = remote?.openWorkspacePath;
				if (typeof reveal !== "function") throw new UserFacingError(t("workspace.openPathUnavailable"));
				if (!(await reveal.call(remote, {
					path,
					action: "reveal"
				}))?.ok) throw new UserFacingError(t("workspace.openPathFailed"));
			};
			const startSession = (workspaceId) => {
				startSidebarSession(ctx, workspaceId);
			};
			ctx.slots.inject("sidebar.workspaces", () => ctx.slots.register({
				name: "sidebar.workspaces",
				priority: -1,
				locale: NS,
				children: { "sidebar.codex.directoryFlow": {
					kind: "single",
					scope: "root"
				} },
				inject: () => ({
					openInApp,
					openInAppT,
					archiveSession,
					pinSession,
					unpinSession,
					deleteSession,
					canDeleteSession: () => hasArchiveSessionDelete(ctx.get("remote.workspaceRegistry")),
					deleteWorkspace: (workspaceId) => ctx.workspaces.delete(workspaceId),
					forkSession,
					openPath,
					openSession: (sessionId) => openConversation(ctx, ctx.layout, sessionId),
					renameSession,
					renameWorkspace: (workspaceId, title) => ctx.workspaces.rename(workspaceId, title),
					insertWorkspaceBefore: (workspaceId, beforeWorkspaceId) => ctx.workspaces.insertBefore(workspaceId, beforeWorkspaceId),
					insertSessionBefore: (workspaceId, sessionId, beforeSessionId) => ctx.workspaces.insertSessionBefore(workspaceId, sessionId, beforeSessionId),
					startSession,
					workspaceShortcuts
				})
			}, SidebarBrowserRoot));
			ctx.slots.inject("sidebar.panellist.actions", () => ctx.slots.register({
				name: "sidebar.panellist.actions",
				id: "dsh-best-workspace",
				priority: -1,
				locale: NS
			}, SidebarMoreMenu));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
