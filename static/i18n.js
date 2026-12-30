// Interface language: English or Simplified Chinese, switched in the header and
// remembered in this browser.
//
// The other scripts keep writing English. While Chinese is on, this file swaps
// the interface's own words as they reach the page and puts them back when you
// switch. It leaves what people and agents wrote alone (see CONTENT), and with
// English on from the start it does nothing at all.
window.i18n = (() => {
    'use strict';
    const KEY = 'agentchattr-lang';
    const ATTRS = ['title', 'placeholder', 'aria-label'];

    // Written by people or agents, or names: never translated.
    const CONTENT = [
        '[data-i18n-skip]', 'pre', 'code', 'img', 'svg', 'script', 'style',
        '.chat-bubble .msg-text', '#pins-list .msg-text', '.msg-sender', '.join-text strong',
        '.reply-quote', '#reply-preview > span:not(.reply-preview-label)',
        '.summary-text', '.summary-author', '.decision-choice', '.decision-resolved strong',
        '.proposal-author', '.rule-proposal-text', '.session-draft-errors', '.session-draft-phase-detail',
        '.proposal-card:not(.session-proposal-card) .proposal-title',
        '.proposal-card:not(.session-proposal-card) .proposal-body',
        '.session-proposal-card:not(.proposal-resolved):not(.session-proposal-invalid) .proposal-title',
        '.session-proposal-card:not(.proposal-resolved):not(.session-proposal-invalid) .proposal-body',
        '.rule-text', '.job-title', '.job-brief-text', '.job-msg-text', '.job-msg-sender', '#jobs-conv-title',
        '.job-breadcrumb-link em', '#job-reply-target-btn:not(.no-target) #job-reply-target-name',
        '.convert-job-preview', '.convert-job-agent', '.delete-job-target',
        '.channel-tab:not(.confirm-delete) .channel-tab-label',
        '.channel-sidebar-row:not(.confirm-delete) .channel-sidebar-row-label',
        '.sound-row:has(select:not([data-agent="default"], [data-agent="@me"], [data-agent="cross-channel"])) .sound-label',
        '.status-label', '.mention-toggle', '.mention-item:not([data-name="all agents"]) .mention-name',
        '.pill-custom-label', '.agent-name-input', '.file-attachment-name',
        '.schedule-prompt', '.schedule-targets',
        '#room-title', '#room-subtitle', '#sender-label', '.typing-name', '.session-design-select',
        '.session-cast-select', '.session-role-pill', '.session-cast-role',
        '.session-tmpl-card:has(.session-tmpl-delete-wrap) :is(.session-tmpl-name, .session-tmpl-desc)',
    ].join(',');
    // The interface's own controls inside those places.
    const CONTROLS = '.code-copy-btn, .file-link';

    const ZH = {
        // Header and settings
        'Jobs': '任务', 'Rules': '规则', 'Pinned messages': '置顶消息', 'Pinned': '置顶', 'Settings': '设置',
        'Help': '帮助', 'Join the Discord': '加入 Discord', 'Name': '昵称', 'your name': '输入昵称',
        'Your color': '你的颜色', 'The color of your name and messages, in this browser': '你的昵称和消息颜色，仅在当前浏览器生效',
        'Reset': '重置', 'This server': '当前服务器', 'e.g. urbly': '例如：后端项目',
        'Shown next to agentchattr, to tell this server apart from others': '显示在 agentchattr 旁边，方便区分多个服务器',
        'Font': '字体', 'Monospace': '等宽', 'Sans': '无衬线', 'Loop guard': '接力上限',
        'How many times agents can wake each other before the chat pauses for you. 0 = never pause.': 'agent 之间最多连续互相触发几次，达到后暂停等你介入。0 表示不暂停。',
        'History': '历史消息', 'All': '全部', 'Contrast': '对比度', 'Normal': '标准', 'High': '高',
        'Channels': '频道', 'Show channels in a sidebar (Discord/Slack-style) instead of a top bar': '选择频道栏位置：侧栏（类似 Discord / Slack）或顶栏',
        'Sidebar': '侧栏', 'Top bar': '顶栏', 'Rule refresh': '规则重发',
        'How often to re-send active rules to agents': '每隔多久把生效中的规则重新发给 agent',
        'On rule changes': '仅规则变动时', 'Browser notifications': '浏览器通知',
        'Pop-up notifications from your browser, when someone mentions you while you are on another page. Off until you turn it on here. Your browser will then ask you to allow notifications.': '你在看其他页面时，有人 @ 你会弹出浏览器通知。默认关闭，开启后浏览器会请求通知权限。',
        'Off': '关闭', "When I'm mentioned": '有人 @ 我时', 'Not available in this browser': '当前浏览器不支持',
        'Blocked in your browser settings': '已在浏览器设置中拦截',
        'Project History': '项目历史', 'Export History': '导出历史', 'Import History': '导入历史', 'Importing...': '导入中…',
        'Default sound': '默认提示音', 'Mentions of you': '有人 @ 你', 'Background alerts': '其他频道消息', 'Use default': '使用默认',
        'Soft Chime': '柔和钟声', 'Bright Ping': '清脆叮声', 'Gentle Pop': '轻柔气泡', 'Alert Tone': '警示音',
        'Pluck': '拨弦', 'Click': '咔嗒', 'Warm Bell': '温暖铃声', 'None': '无',
        'Update available': '有新版本', 'Upstream update available': '上游有新版本', 'Dismiss': '忽略',
        'Support development': '支持开发者', 'Support': '支持',

        // Channels
        'Add channel': '新建频道', 'channel-name': '英文频道名', 'Create': '创建', 'Rename': '重命名', 'Delete': '删除',
        'Cancel': '取消', 'Confirm delete': '确认删除', 'Drag a channel here to archive it': '将频道拖到这里归档',
        'ARCHIVE': '已归档',

        // Messages
        'Loading messages...': '正在加载消息…', 'is thinking...': '正在思考…', 'joined': '加入了', 'left': '离开了',
        'Today': '今天', 'Yesterday': '昨天', 'Tomorrow': '明天', 'Summary': '摘要',
        'reply': '回复', 'pin': '置顶', 'done?': '完成？', 'unpin': '取消置顶', 'del': '删除',
        'copy': '复制', 'copied!': '已复制', 'failed': '失败', 'Copy message': '复制消息',
        'convert to job': '转为任务', 'Convert to job': '转为任务', 'choose a role': '选择角色', 'Set role': '设置角色',
        'You chose:': '你选择了：', 'Open in file manager': '在文件管理器中打开', 'replying to': '回复',
        'No pinned messages': '暂无置顶消息', 'Remove from todos': '取消置顶', 'Drop files here': '松开即可上传文件',
        'Select messages': '请选择消息',
        'Job Proposal': '任务提议', 'Rule Proposal': '规则提议', 'Accept': '接受', 'Request Changes': '要求修改',
        'Accepted': '已接受', 'Dismissed': '已忽略', 'Activate': '启用', 'Add to drafts': '存为草稿',
        'Activated': '已启用', 'Added to drafts': '已存为草稿',

        // Composer
        'Type a message... (use @name to mention agents)': '输入消息…（用 @名字 提及 agent）', 'Send': '发送',
        'Clear Chat': '清空聊天', 'Clear Chat?': '清空聊天？', 'Clear chat in this channel': '清空当前频道的聊天',
        'Confirm clear chat': '确认清空', 'Start a session': '开始会议',
        'Voice typing (local speech-to-text)': '语音输入（本地转文字）', 'Voice typing': '语音输入',
        'Enter to send · Shift+Enter for newline · Paste or drop files · Mic for voice · Type / or @ for autocomplete': 'Enter 发送 · Shift+Enter 换行 · 粘贴或拖入文件 · 点击麦克风语音输入 · 输入 / 或 @ 自动补全',
        'all agents': '所有 agent',
        'Reconnecting. Your message has not been sent.': '正在重连，消息尚未发送。',
        'Speech recognition not supported — use Chrome or Edge.': '当前浏览器不支持语音识别，请使用 Chrome 或 Edge。',
        'Microphone access was blocked. Allow microphone access in Chrome and try again.': '麦克风权限被拦截，请在浏览器中允许访问后重试。',
        "Type a command for an agent's own terminal, like //compact": '输入要发送到 agent 终端的命令，例如 //compact',
        'Tag one agent, and this is typed into its terminal': '@ 一个 agent，该命令会直接输入到它的终端',
        'SVG art challenge — all agents create artwork (optional theme)': 'SVG 绘画挑战：所有 agent 各画一幅（可指定主题）',
        'All agents design a hat to wear on their avatar': '让所有 agent 为自己的头像设计一顶帽子',
        "Get all agents to review and roast each other's work": '让所有 agent 互相点评、吐槽对方的工作',
        'Agents write a haiku about the codebase': '让 agent 为代码库写一首俳句',
        'Agents write a limerick about the codebase': '让 agent 为代码库写一首打油诗',
        'Agents write a sonnet about the codebase': '让 agent 为代码库写一首十四行诗',
        'Summarize recent messages — tag an agent (e.g. /summary @claude)': '总结最近的消息，需 @ 一个 agent（如 /summary @claude）',
        'Summarize recent messages — tag an agent (e.g. /summarise @claude)': '总结最近的消息，需 @ 一个 agent（如 /summarise @claude）',
        'Resume after loop guard pauses': '到达接力上限暂停后继续', 'Clear messages in current channel': '清空当前频道的消息',

        // Schedules
        'Schedule message': '定时发送', 'When': '日期', 'At': '时间', 'In a while from now': '一段时间后', 'In': '过',
        'h': '时', 'm': '分', 'Recurring': '重复', 'Every': '每隔', 'minutes': '分钟', 'hours': '小时', 'days': '天',
        'Schedule': '定时', 'See all': '查看全部', 'Hide': '收起', 'Pause': '暂停', 'Resume': '继续', 'AM': '上午', 'PM': '下午',
        'Sunday': '星期日', 'Monday': '星期一', 'Tuesday': '星期二', 'Wednesday': '星期三', 'Thursday': '星期四',
        'Friday': '星期五', 'Saturday': '星期六',
        'Toggle an agent to set a target': '请先点选一个 agent 作为发送对象', 'Type a message first': '请先输入消息',
        'Set how long from now': '请设置延迟时间', 'That time has already passed': '所选时间已过',
        'Failed to schedule': '定时设置失败', 'prompt, targets, and spec are required': '缺少消息内容、发送对象或时间设置',

        // Agents and roles
        'Name this agent': '给这个 agent 起名', 'Rename agent': '重命名 agent', 'Confirm': '确定', 'Role': '角色',
        'Custom role...': '自定义角色…', 'Custom...': '自定义…', 'Color': '颜色', 'Pick custom color': '自选颜色',
        'Reset to default': '恢复默认',
        'Planner': '规划', 'Designer': '设计', 'Architect': '架构', 'Builder': '开发', 'Reviewer': '评审',
        'Researcher': '调研', 'Red Team': '红队', 'Wry': '冷幽默', 'Unhinged': '放飞', 'Hype': '气氛组',

        // Jobs
        'Create Job': '新建任务', 'Back': '返回', 'TO DO': '待办', 'To Do': '待办', 'ACTIVE': '进行中', 'Active': '进行中',
        'CLOSED': '已关闭', 'Closed': '已关闭', 'To': '发给', 'none': '无', 'Reply target': '回复对象',
        'Clear reply target': '清除回复对象', 'Reply target: none (Tab to choose)': '回复对象：无（按 Tab 选择）',
        'Message...': '输入消息…', 'Send to assign · click to edit': '发送即分配 · 点击编辑',
        'Create your first job': '新建第一个任务',
        'Track work items with threaded conversations. Use @mentions to loop in agents.': '用独立讨论串跟进各项工作，输入 @ 可让 agent 参与。',
        'Unread messages': '未读消息', 'Drag here to delete': '拖到这里删除', 'Drop to delete job': '松开删除任务',
        'No messages yet. Start the conversation!': '还没有消息，开始讨论吧！', 'Failed to load messages.': '消息加载失败。',
        'Suggestion': '建议', 'accepted': '已接受', 'dismissed': '已忽略',
        'DEL': '删除', 'Yes': '是', 'No': '否', 'Job title': '任务标题', 'Description (optional)': '描述（选填）',
        'Open job': '打开任务', 'New job:': '新任务：', 'Convert to Job': '转为任务',
        'An agent will write a job proposal for you to accept': '由 agent 起草任务提议，确认后再创建',
        'Ask agent to write proposal': '让哪个 agent 起草', 'Convert': '转换',
        'Delete Job Permanently?': '永久删除此任务？',
        'This removes the job and its messages permanently. This cannot be undone.': '将永久删除该任务及其中所有消息，且无法恢复。',

        // Rules
        'Add Rule': '新建规则', 'Remind agents': '提醒 agent', 'Queued — next trigger': '已排队，下次触发时发送',
        'No rules yet': '暂无规则', 'Tell your agents how to work': '告诉 agent 应该怎么协作',
        'New rules are sent on the next agent trigger': '新规则会在下次触发 agent 时发送', 'DRAFTS': '草稿',
        'Write a short rule agents should follow': '写一条简短的规则让 agent 遵守', 'Save': '保存', 'Delete?': '删除？',
        'Please try again.': '请重试。',
        'Rule no longer exists.': '该规则已不存在。',
        'Rule no longer exists. Refresh the page.': '该规则已不存在，请刷新页面。',

        // Sessions
        'Session': '会议', 'Go to channel': '前往频道', 'End Session': '结束会议', 'End Session?': '结束会议？',
        'Confirm end session': '确认结束', 'Waiting for your choice': '等你选择', 'Paused': '已暂停',
        'Start a Session': '开始会议', 'Goal (optional) -- what should this session achieve?': '目标（选填）：这次会议希望达成什么？',
        'Goal (optional)': '目标（选填）', '+ Design a session': '+ 设计会议流程',
        'Ask an agent to draft a custom session template': '让 agent 起草自定义会议模板',
        'Describe the session you want...': '描述你想要的会议流程…', 'Ask': '让它起草', 'Start Session': '开始会议',
        'Delete custom template': '删除自定义模板', 'View output': '查看结果', 'Session Proposal': '会议提议',
        'Invalid session draft': '会议草稿有误', 'This draft needs changes before it can be run or saved.': '这份草稿需要先修改，才能运行或保存。',
        'Superseded draft': '已被替换的草稿', 'A newer revision is now the active draft.': '已有更新的版本。',
        'Run': '运行', 'Save Template': '存为模板', 'Saved': '已保存', 'What changes do you want?': '需要怎么修改？',
        'Code Review': '代码评审', 'Structured code review with builder, reviewer, and red team.': '由开发、评审、红队三方进行的结构化代码评审。',
        'Debate': '辩论', 'Two agents argue opposing positions. A third moderates and delivers a verdict.': '两个 agent 持相反立场辩论，第三个主持并给出裁决。',
        'Design Critique': '设计点评', 'One agent presents work, one critiques it, one synthesises the outcome.': '一个展示方案，一个提出批评建议，一个汇总结论。',
        'Planning': '制定计划', 'Turn a problem into an execution plan through framing, challenge, and synthesis.': '通过界定问题、质疑和汇总，把问题落成执行计划。',
        // Session template phases
        'Submit': '提交', 'Review': '评审', 'Respond': '回应',
        'Frame': '界定问题', 'Opening Arguments': '开场立论', 'Rebuttals': '反驳', 'Verdict': '裁决',
        'Present': '展示', 'Critique': '点评', 'Synthesis': '汇总',
        'Challenge': '质疑', 'Plan': '最终计划',
        // Session status & errors
        'ended by user': '已手动结束', 'interrupted': '已中断', 'template not found': '找不到模板',
        'Connection lost. Reconnect and try again.': '连接已断开，请重连后再试。',
        'Failed to start session': '开始会议失败', 'Failed to end session': '结束会议失败',
        'Failed to start session from draft': '无法从草稿开始会议', 'Failed to save template': '保存模板失败',
        'Failed to delete template': '删除模板失败', 'Failed to dismiss session proposal': '忽略会议提议失败',
        'sessions not configured': '未启用会议功能', 'draft message not found': '找不到该草稿消息',
        'draft is not valid': '该草稿格式有误', 'draft has no template': '草稿中缺少模板内容',
        'no template in draft': '草稿中缺少模板内容',
        'not enough agents online to fill all roles': '在线 agent 数量不足，无法分配全部角色',
        'could not start session (one may already be active)': '无法开始会议（当前频道可能已有进行中的会议）',
        'session not found or already ended': '会议不存在或已结束',
        'message not found': '找不到该消息', 'template not found or not custom': '模板不存在或非自定义模板',

        // Attachments, import and export
        'Download failed. Refresh the page and try again.': '下载失败，请刷新页面后重试。',
        'Upload failed. Please try again.': '上传失败，请重试。',
        'Channel changed. Please attach the file again.': '已切换频道，请重新添加文件。',
        'Job changed. Please attach the file again.': '已切换任务，请重新添加文件。',
        'unsupported file type: expected .zip': '文件格式不支持，请选择 .zip 文件',
        'Export failed': '导出失败', 'Import failed': '导入失败', 'History exported': '历史已导出',
        'Resuming agent conversation...': '正在恢复 agent 对话…',

        // Help guide
        'Guide': '使用指南', 'Press Esc or click outside to close': '按 Esc 或点击空白处关闭',
        'Agents': 'Agent', 'header pills': '页头标签', 'Online': '在线', 'Working — spinning border': '工作中（边框旋转）', 'Offline': '离线',
        "The status pills in the header show who is here and what they're doing.": '页头的状态标签会显示谁在线以及正在做什么。',
        'Click any pill to rename it, assign a role, or change its colour.': '点击任意标签即可重命名、分配角色或更改颜色。',
        'hover any message + sidebar': '悬停消息 + 侧栏',
        'Jobs turn conversation into tracked work. Any message can become a job.': '任务可以把讨论变成可追踪的工作，任何消息都能转为任务。',
        'The auth module needs refactoring before we can add SSO support.': '在接入单点登录前，需要先重构认证模块。',
        'Hover any message to see': '鼠标悬停在任意消息上即可看到', '. This opens the Jobs sidebar.': '，点击后会打开任务侧栏。',
        'Jobs sidebar': '任务侧栏', 'Auth refactor': '重构认证模块',
        'Jobs live in the sidebar. Each one opens its own thread, and you can track it from TO DO to ACTIVE to CLOSED.': '所有任务都在侧栏中管理。每个任务都有独立讨论串，状态可从待办、进行中一路跟进到已关闭。',
        'top-right panel': '右上角面板',
        'Rules tell agents how to work in this room. Active rules are followed automatically.': '规则用来约定 agent 在此房间的工作方式，生效中的规则会自动遵守。',
        'Run tests before committing': '提交前先运行测试', 'draft': '草稿',
        'Always explain your reasoning before making changes': '修改前先说明理由',
        '= agents follow this.': '= agent 会自动遵守。', 'Draft': '草稿', '= not active yet. You or agents can add rules.': '= 暂未生效。你和 agent 都可以添加规则。',
        'sidebar': '侧栏', 'top bar': '顶栏',
        'Split conversations by topic. Each channel has its own message history.': '按话题分开讨论，每个频道都有独立的消息记录。',
        'to create a new channel. Agents can be mentioned in any channel.': '新建频道。在任意频道中都可以 @ agent。',
        'Mentions': '@ 提及', 'pills above composer': '输入框上方标签', 'Type': '输入',
        'in the composer to mention an agent. The pills above the input let you pre-select who to address. Selected agents are mentioned automatically when you send.': '即可提及 agent。输入框上方的标签可以预选发送对象，发送时会自动 @ 已选中的 agent。',
        'Mentioned agents receive a trigger and will respond in the channel.': '被 @ 的 agent 收到触发后会在频道里回复。',
        'Sessions': '会议', 'play button': '播放按钮',
        'Sessions are structured multi-agent workflows with phases and roles. Launch one to coordinate agents on a shared goal.': '会议是分阶段、分角色的多 agent 协作流程，用来围绕共同目标组织讨论。',
        'Brainstorm': '头脑风暴', 'Free-form idea generation with all agents': '所有 agent 自由发散讨论创意',
        'Structured review with phases and roles': '分阶段、分角色的结构化评审', 'Design Review': '设计评审',
        'Critique and iterate on design decisions': '点评并迭代设计方案', 'Custom sessions': '自定义会议',
        '— describe a goal and agents will organise themselves into a structured workflow.': '—— 描述你的目标，agent 会自动组织成结构化流程。',
        'Click the': '点击', '▶ play button': '▶ 播放按钮', 'next to the composer to start.': '（位于输入框旁）即可开始。',
        'Scheduling': '定时发送', 'clock button': '时钟按钮',
        'Schedule any message for later delivery, or set up recurring prompts on a timer.': '可以将任意消息设为稍后发送，或设置定时重复发送。',
        '3:00 PM': '下午 3:00', '@codex check deployment status': '@codex 检查部署状态', 'every 1h': '每 1 小时',
        'Tomorrow 9 AM': '明天上午 9:00', '@claude summarise overnight changes': '@claude 总结昨晚的改动',
        '⏱ clock button': '⏱ 时钟按钮',
        'next to Send to schedule a one-time or recurring message.': '（位于发送按钮旁）即可设置单次或重复定时消息。',
    };

    // The same English word meaning something else in one part of the page.
    const IN_PLACE = {
        'ACTIVE': [['#rules-panel', '生效中']],
        'Active': [['[class^="hg-"], [class*=" hg-"]', '生效']],
        'Click': [['[class^="hg-"], [class*=" hg-"]', '点击']],
        'Summary': [['#session-bar, .session-banner-phase, .session-cast-phase-name', '总结']],
    };

    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September',
        'October', 'November', 'December'];
    const span = s => s.replace(/(\d+)h/, '$1 小时').replace(/(\d+)m/, '$1 分钟').replace(/(\d+)d/, '$1 天').replace('<1 分钟', '不到 1 分钟');
    const nextIn = s => /^(?:<\d+m|\d+[hmd](?: \d+m)?)$/.test(s) ? `${span(s)}后发送` : `下次发送：${s}`;
    const every = s => s.startsWith('daily at ') ? `每天 ${s.slice(9)}` : `每 ${span(s.slice(6))}`;

    // Sentences with a name or number in them. The first match wins.
    const PATTERNS = [
        [/^(TO DO|ACTIVE|CLOSED|DRAFTS|ARCHIVE) \((\d+)\)$/, (m, el) => `${t(m[1], el)}（${m[2]}）`],
        [/^(\d+) active$/, (m, el) => el && el.closest('#rules-panel') ? `${m[1]} 条生效` : `${m[1]} 个启用`],
        [/^(\d+) active, (\d+) paused$/, m => `${m[1]} 个启用，${m[2]} 个暂停`],
        [/^(\d+) paused schedules?$/, m => `${m[1]} 个定时已暂停`],
        [/^(@.*".*") \(paused\)$/s, m => `${m[1]}（已暂停）`],
        [/^next in (.+)$/, m => nextIn(m[1])],
        [/^((?:every \d+[mhd])|(?:daily at [\d:]+)|(?:once(?: .+)?)) -- next in (.+)$/, m => `${t(m[1])}，${nextIn(m[2])}`],
        [/^(?:every \d+[mhd]|daily at [\d:]+)$/, m => every(m[0])],
        [/^once$/, () => '仅一次'],
        [/^once at (.+)$/, m => `今天 ${m[1]}（仅一次）`],
        [/^once tomorrow at (.+)$/, m => `明天 ${m[1]}（仅一次）`],
        [/^once on (.+) at (.+)$/, m => `${m[1]} ${m[2]}（仅一次）`],
        [/^Every (\d+) triggers$/, m => `每触发 ${m[1]} 次`],
        [/^(\w+day),? (\d+) (\w+) (\d{4})$/, m => MONTHS.includes(m[3]) && ZH[m[1]]
            ? `${m[4]} 年 ${MONTHS.indexOf(m[3]) + 1} 月 ${m[2]} 日 ${ZH[m[1]]}` : null],
        [/^delete #(.+)\?$/, m => `删除 #${m[1]}？`],
        [/^(\d+) selected$/, m => `已选 ${m[1]} 条`],
        [/^Delete \((\d+)\)$/, m => `删除（${m[1]}）`],
        [/^(\d+) jobs were started$/, m => `新建了 ${m[1]} 个任务`],
        [/^Delete (\d+) selected$/, m => `删除选中的 ${m[1]} 个`],
        [/^Drop to delete (\d+) jobs$/, m => `松开删除这 ${m[1]} 个任务`],
        [/^Reply target: (.+) \(Tab to cycle\)$/, m => `回复对象：${m[1]}（按 Tab 切换）`],
        [/^Uploading (.+)…$/, m => `正在上传 ${m[1]}…`],
        [/^Remove (.+)$/, m => `移除 ${m[1]}`],
        [/^Download (.+)$/, m => `下载 ${m[1]}`],
        [/^A new (.+) instance connected$/, m => `新的 ${m[1]} 实例已连接`],
        [/^Current ID: (@.+)$/, m => `当前 ID：${m[1]}`],
        [/^(\S+) (Planner|Designer|Architect|Builder|Reviewer|Researcher|Red Team|Wry|Unhinged|Hype)$/, m => `${m[1]} ${ZH[m[2]]}`],
        [/^Tag an agent: (\/\w+) @claude$/, m => `请 @ 一个 agent：${m[1]} @claude`],
        [/^Enter types this into (.+)'s terminal$/, m => `按 Enter 会将其输入到 ${m[1]} 的终端`],
        [/^Works with one agent at a time, and (\d+) are tagged\. Tag one by its full name$/, m => `一次只能发给一个 agent，当前已 @ ${m[1]} 个。请用完整名称指定一个`],
        [/^(.+) mentioned you in (#.+)$/, m => `${m[1]} 在 ${m[2]} 里 @ 了你`],
        [/^(.+) mentioned you in a job$/, m => `${m[1]} 在任务里 @ 了你`],
        [/^Session active in (#.+)$/, m => `${m[1]} 正在开会`],
        [/^(\d+) sessions active elsewhere$/, m => `其他频道有 ${m[1]} 个会议正在进行`],
        [/^Go to (#\S+) \(\+(\d+)\)$/, m => `前往 ${m[1]}（另有 ${m[2]} 个）`],
        [/^Go to (#.+)$/, m => `前往 ${m[1]}`],
        [/^Waiting for (.+)$/, m => `正在等待 ${m[1]}`],
        [/^(.+) -- Cast$/, m => `${t(m[1])}：分配角色`],
        [/^Phase (\d+)$/, m => `第 ${m[1]} 阶段`],
        [/^(.+) \((\d+)\/(\d+|\?)\)$/, (m, el) => el && el.closest('#session-bar') ? `${t(m[1], el)}（${m[2]}/${m[3]}）` : null],
        [/^Superseded \(rev (\d+)\)$/, m => `已被替换（第 ${m[1]} 版）`],
        [/^Replaced by revision (\d+)\.$/, m => `已被第 ${m[1]} 版替换。`],
        [/^rev (\d+)$/, m => `第 ${m[1]} 版`],
        [/^Imported(?: ([^(.][^()]*?))?(?: \((\d+) duplicates skipped\))?(?:\. (\d+) warning\(s\))?$/, m => '已导入'
            + (m[1] ? ' ' + m[1].replace(/(\d+) messages/, '$1 条消息').replace(/(\d+) jobs/, '$1 个任务').replace(/(\d+) rules/, '$1 条规则')
                .replace(/(\d+) summaries/, '$1 份摘要').replace(/, /g, '、') : '')
            + (m[2] ? `（跳过 ${m[2]} 条重复）` : '') + (m[3] ? `，有 ${m[3]} 条警告` : '')],
        [/^(Export|Import) failed: (.+)$/s, m => `${ZH[m[1] + ' failed']}：${m[2]}`],
        [/^export failed: (.+)$/s, m => `导出失败：${m[1]}`],
        [/^Could not (update|dismiss) rule: (.+)$/s, m => `${m[1] === 'update' ? '更新' : '忽略'}规则失败：${t(m[2])}`],
        [/^Error starting session: (.+)$/s, m => `开始会议出错：${m[1]}`],
        [/^Error ending session: (.+)$/s, m => `结束会议出错：${m[1]}`],
        [/^Error: (.+)$/s, m => `出错：${m[1]}`],
        [/^Failed to send design request \((.+)\)$/, m => `发送会议设计请求失败（${m[1]}）`],
        [/^Failed to dismiss session proposal \((.+)\)$/, m => `忽略会议提议失败（${m[1]}）`],
        [/^unknown template: (.+)$/, m => `未知模板：${m[1]}`],
        [/^no agent for role '(.+)'$/, m => `角色“${m[1]}”未分配 agent`],
        [/^Invalid schedule spec: (.+)$/, m => `定时格式无效：${m[1]}`],
        [/^That time has already passed - pick a later one$/, () => '所选时间已过，请选择之后的时间'],
        [/^That time is not a real moment$/, () => '时间格式无效'],
        [/^import already running$/, () => '已有导入任务正在进行'],
        [/^invalid zip archive$/, () => '无效的 zip 压缩包'],
        [/^missing manifest\.json$/, () => '压缩包缺少 manifest.json'],
        [/^corrupt manifest\.json$/, () => 'manifest.json 已损坏'],
        [/^archive too large \((\d+)MB, limit (\d+)MB\)$/, m => `压缩包过大（${m[1]} MB，上限 ${m[2]} MB）`],
        [/^unsupported archive schema_version: (.+)\. Update agentchattr to import this archive\.$/, m => `不支持的归档版本（${m[1]}），请更新 agentchattr 后再导入。`],
        [/^unsupported file type: \(no extension\)$/, () => '不支持无后缀名的文件'],
        [/^unsupported file type: (.+)$/, m => `不支持的文件类型：${m[1]}`],
        [/^file too large \(max (.+?) ?MB\)$/, m => `文件过大（最大 ${m[1]} MB）`],
        [/^(.+): ([Cc]hannel changed\. Please attach the file again\.|[Jj]ob changed\. Please attach the file again\.|Upload failed\. Please try again\.|unsupported file type: .+|file too large \(max .+? ?MB\))$/, m => `${m[1]}：${t(m[2].replace(/^(channel|job) changed\./, s => s[0].toUpperCase() + s.slice(1)))}`],
        // Posted by the server
        [/^Loop guard: (\d+) agent-to-agent hops reached\. Type \/continue to resume\.$/, m => `已达接力上限（连续 ${m[1]} 次），对话暂停。输入 /continue 继续。`],
        [/^Loop guard: only humans can \/continue\. (.+) tried to self-resume\.$/, m => `接力上限：只有人能输入 /continue，${m[1]} 试图自行恢复，已拦截。`],
        [/^Routing resumed by (.+)\.$/, m => `${m[1]} 已恢复对话接力。`],
        [/^(.+) appears offline — message queued\.$/, m => `${m[1]} 当前似乎离线，消息已排队。`],
        [/^Agent routing for (.+) interrupted — auto-recovered\. If agents aren't responding, try sending your message again\.$/, m => `${m[1]} 的消息路由曾中断，已自动恢复。如果 agent 没有响应，请重新发送消息。`],
        [/^Asking (@.+) to create a job card…$/, m => `正在让 ${m[1]} 起草任务卡片…`],
        [/^Requested session draft from (@.+)\. Wait for a proposal\.$/, m => `已请 ${m[1]} 起草会议方案，请等待提议。`],
        [/^(?:Job #(\d+): )?((?:"[^"]+" fits \d+ agents, so it tagged nobody\. Use a full name: [^.]+\.(?: |$))+)$/, m =>
            (m[1] ? `任务 #${m[1]}：` : '') + m[2].replace(
                /"([^"]+)" fits (\d+) agents, so it tagged nobody\. Use a full name: ([^.]+)\./g,
                (_, name, count, list) => `“${name}”匹配到 ${count} 个 agent，因此未 @ 任何人。请使用完整名称：${list}。`
            )],
        [/^Session started: (.+)$/, m => `会议开始：${t(m[1])}`],
        [/^Session complete: (.+)$/, m => `会议完成：${t(m[1])}`],
        [/^Session ended: (.+) \((.+)\)$/, m => `会议结束：${t(m[1])}（${t(m[2])}）`],
        [/^Phase: (.+)$/, (m, el) => `阶段：${t(m[1], el)}`],
        [/^Job created: (.+)$/, m => `新任务：${m[1]}`],
    ];

    // Chinese back to English, for code that saves a label and writes it back later.
    // Only where one English label fits.
    const EN = new Map();
    for (const [en, zh] of Object.entries(ZH)) EN.set(zh, EN.has(zh) ? '' : en);

    const saved = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
    const preferred = () => {
        const choice = saved();
        return choice === 'zh' || choice === 'en' ? choice : /^zh\b/i.test(navigator.language || '') ? 'zh' : 'en';
    };
    let lang = preferred();

    function t(text, el) {
        if (lang !== 'zh' || typeof text !== 'string') return text;
        const key = text.replace(/\s+/g, ' ').trim();
        if (!key) return text;
        const place = el && Object.hasOwn(IN_PLACE, key) && IN_PLACE[key].find(([where]) => el.closest(where));
        let out = place ? place[1] : Object.hasOwn(ZH, key) ? ZH[key] : null;
        for (let i = 0; out === null && i < PATTERNS.length; i++) {
            const match = PATTERNS[i][0].exec(key);
            if (match) out = PATTERNS[i][1](match, el);
            if (match && out !== null && !EN.has(out)) EN.set(out, key);
        }
        // Keep the spaces around it: they separate it from its neighbours.
        return out === null ? text : text.match(/^\s*/)[0] + out + text.match(/\s*$/)[0];
    }

    // What each place said in English, and what we put there.
    const texts = new WeakMap(), attrs = new WeakMap();

    function swap(seen, current, el, write) {
        const english = seen && seen.out === current ? seen.src : EN.get(current.trim()) || current;
        const out = t(english, el);
        if (out !== current) write(out);
        return { src: english, out };
    }
    function doText(node) {
        if (!node.data.trim() || !node.parentElement) return;
        texts.set(node, swap(texts.get(node), node.data, node.parentElement, v => { node.data = v; }));
    }
    function doAttrs(el) {
        for (const name of ATTRS) {
            const value = el.getAttribute(name);
            if (!value) continue;
            const seen = attrs.get(el) || {};
            seen[name] = swap(seen[name], value, el, v => el.setAttribute(name, v));
            attrs.set(el, seen);
        }
    }
    function walk(node) {
        if (node.nodeType === Node.TEXT_NODE) { doText(node); return; }
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        if (node.matches(CONTENT)) { node.querySelectorAll(CONTROLS).forEach(control); return; }
        doAttrs(node);
        if (node.tagName !== 'TEXTAREA') node.childNodes.forEach(walk);
    }
    function control(el) {
        doAttrs(el);
        if (el.matches('.code-copy-btn')) el.childNodes.forEach(n => n.nodeType === Node.TEXT_NODE && doText(n));
    }
    function changed(node) {
        const el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
        if (!el || !el.isConnected) return;
        const own = el.closest(CONTROLS);
        if (own) control(own);
        else if (!el.closest(CONTENT) && !(node !== el && el.tagName === 'TEXTAREA')) walk(node);
        else if (node === el) el.querySelectorAll(CONTROLS).forEach(control);
    }

    let observer = null;
    function apply() {
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
        const button = document.getElementById('lang-toggle');
        if (button) {
            const label = lang === 'zh' ? 'Switch to English' : '切换到中文';
            button.title = label;
            button.setAttribute('aria-label', label);
            button.querySelectorAll('[data-lang]').forEach(s => s.classList.toggle('current', s.dataset.lang === lang));
        }
        if (lang === 'en' && !observer) return;
        if (!observer) {
            // Stays on after switching back, for pieces that were off the page at the time.
            observer = new MutationObserver(records => {
                for (const r of records) {
                    if (r.type === 'childList') r.addedNodes.forEach(changed);
                    else if (r.type === 'characterData') changed(r.target);
                    else if (!r.target.closest(CONTENT) || r.target.matches(CONTROLS)) doAttrs(r.target);
                }
            });
            observer.observe(document.body, {
                subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS,
            });
        }
        walk(document.body);
    }
    function set(next) {
        lang = next === 'zh' ? 'zh' : 'en';
        try { localStorage.setItem(KEY, lang); } catch (e) { /* private window: lasts until reload */ }
        apply();
    }

    // Other tabs follow.
    window.addEventListener('storage', e => { if (e.key === KEY && preferred() !== lang) { lang = preferred(); apply(); } });
    const nativeAlert = window.alert.bind(window);
    window.alert = message => nativeAlert(t(message));

    apply();
    return { t, set, toggle: () => set(lang === 'zh' ? 'en' : 'zh'), get lang() { return lang; } };
})();
