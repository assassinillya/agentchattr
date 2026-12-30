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
        '.reply-quote', '.summary-text', '.summary-author', '.decision-choice', '.decision-resolved strong',
        '.proposal-author', '.rule-proposal-text', '.session-draft-errors', '.session-draft-phase-detail',
        '.proposal-card:not(.session-proposal-card) .proposal-title',
        '.proposal-card:not(.session-proposal-card) .proposal-body',
        '.rule-text', '.job-title', '.job-brief-text', '.job-msg-text', '.job-msg-sender', '#jobs-conv-title',
        '.job-breadcrumb-link em',
        '.convert-job-preview', '.convert-job-agent', '.delete-job-target',
        '.channel-tab-label', '.channel-sidebar-row .channel-sidebar-row-label',
        '.status-label', '.mention-toggle', '.pill-custom-label', '.schedule-prompt', '.schedule-targets',
        '#room-title', '#room-subtitle', '#sender-label', '.typing-name', '.session-design-select',
        '.session-cast-select', '.session-role-pill',
    ].join(',');
    // The interface's own controls inside those places.
    const CONTROLS = '.code-copy-btn, .file-link';

    const ZH = {
        // Header and settings
        'Jobs': '任务', 'Rules': '规则', 'Pinned messages': '置顶消息', 'Pinned': '置顶', 'Settings': '设置',
        'Help': '帮助', 'Join the Discord': '加入 Discord', 'Name': '名字', 'your name': '你的名字',
        'Your color': '你的颜色', 'The color of your name and messages, in this browser': '你的名字和消息的颜色，只在这个浏览器里生效',
        'Reset': '重置', 'This server': '本服务器', 'e.g. urbly': '例如：头脑风暴',
        'Shown next to agentchattr, to tell this server apart from others': '显示在 agentchattr 旁边，用来区分不同的服务器',
        'Font': '字体', 'Monospace': '等宽', 'Sans': '无衬线', 'Loop guard': '接力上限',
        'How many times agents can wake each other before the chat pauses for you. 0 = never pause.': 'agent 之间最多连续互相叫醒几次，到了就暂停等你。0 = 不暂停。',
        'History': '历史消息', 'All': '全部', 'Contrast': '对比度', 'Normal': '普通', 'High': '高',
        'Channels': '频道', 'Show channels in a sidebar (Discord/Slack-style) instead of a top bar': '频道显示在侧栏（类似 Discord / Slack），还是显示在顶栏',
        'Sidebar': '侧栏', 'Top bar': '顶栏', 'Rule refresh': '规则重发',
        'How often to re-send active rules to agents': '隔多久把生效的规则重新发给 agent',
        'On rule changes': '规则变动时', 'Browser notifications': '浏览器通知',
        'Pop-up notifications from your browser, when someone mentions you while you are on another page. Off until you turn it on here. Your browser will then ask you to allow notifications.': '你在看别的页面时，有人 @ 你就弹出浏览器通知。默认关闭，打开后浏览器会请你允许通知。',
        'Off': '关', "When I'm mentioned": '有人 @ 我时', 'Not available in this browser': '这个浏览器不支持',
        'Blocked in your browser settings': '已被浏览器设置拦截',
        'Project History': '项目历史', 'Export History': '导出历史', 'Import History': '导入历史', 'Importing...': '正在导入…',
        'Default sound': '默认提示音', 'Mentions of you': '有人 @ 你', 'Background alerts': '其他频道的消息', 'Use default': '用默认的',
        'Soft Chime': '柔和钟声', 'Bright Ping': '清脆叮声', 'Gentle Pop': '轻柔气泡', 'Alert Tone': '警示音',
        'Pluck': '拨弦', 'Click': '咔嗒', 'Warm Bell': '温暖铃声', 'None': '无',
        'Update available': '有新版本', 'Upstream update available': '上游有新版本', 'Dismiss': '忽略',
        'Support development': '支持开发者',

        // Channels
        'Add channel': '新建频道', 'channel-name': '频道名', 'Create': '创建', 'Rename': '重命名', 'Delete': '删除',
        'Cancel': '取消', 'Confirm delete': '确认删除', 'Drag a channel here to archive it': '把频道拖到这里归档',
        'ARCHIVE': '归档',

        // Messages
        'Loading messages...': '正在加载消息…', 'is thinking...': '正在思考…', 'joined': '加入了', 'left': '离开了',
        'Today': '今天', 'Yesterday': '昨天', 'Tomorrow': '明天', 'Summary': '摘要',
        'reply': '回复', 'del': '删除', 'copy': '复制', 'copied!': '已复制', 'failed': '失败',
        'convert to job': '转为任务', 'Convert to job': '转为任务', 'choose a role': '选择角色', 'Set role': '设置角色',
        'You chose:': '你选了：', 'Open in file manager': '在文件管理器中打开', 'replying to': '回复',
        'No pinned messages': '没有置顶消息', 'Remove from todos': '取消置顶', 'Drop files here': '把文件拖到这里',
        'Job Proposal': '任务提议', 'Rule Proposal': '规则提议', 'Accept': '接受', 'Request Changes': '要求修改',
        'Accepted': '已接受', 'Dismissed': '已忽略', 'Activate': '启用', 'Add to drafts': '存为草稿',
        'Activated': '已启用', 'Added to drafts': '已存为草稿',

        // Composer
        'Type a message... (use @name to mention agents)': '输入消息…（用 @名字 叫 agent）', 'Send': '发送',
        'Clear Chat': '清空聊天', 'Clear Chat?': '清空聊天？', 'Clear chat in this channel': '清空这个频道的聊天',
        'Confirm clear chat': '确认清空', 'Start a session': '开始会议',
        'Voice typing (local speech-to-text)': '语音输入（本地转文字）', 'Voice typing': '语音输入',
        'Enter to send · Shift+Enter for newline · Paste or drop files · Mic for voice · Type / or @ for autocomplete': '回车发送 · Shift+回车换行 · 可粘贴或拖入文件 · 麦克风语音输入 · 输入 / 或 @ 有提示',
        'all agents': '所有 agent',
        'Reconnecting. Your message has not been sent.': '正在重新连接，消息还没发出去。',
        'Speech recognition not supported — use Chrome or Edge.': '浏览器不支持语音识别，请用 Chrome 或 Edge。',
        'Microphone access was blocked. Allow microphone access in Chrome and try again.': '麦克风权限被拦截，请在浏览器里允许后再试。',
        'SVG art challenge — all agents create artwork (optional theme)': 'SVG 绘画挑战：所有 agent 各画一幅（可以给主题）',
        'All agents design a hat to wear on their avatar': '所有 agent 给自己的头像设计一顶帽子',
        "Get all agents to review and roast each other's work": '让所有 agent 互相点评、吐槽对方的成果',
        'Agents write a haiku about the codebase': 'agent 为代码库写一首俳句',
        'Agents write a limerick about the codebase': 'agent 为代码库写一首打油诗',
        'Agents write a sonnet about the codebase': 'agent 为代码库写一首十四行诗',
        'Summarize recent messages — tag an agent (e.g. /summary @claude)': '总结最近的消息，要 @ 一个 agent（如 /summary @claude）',
        'Summarize recent messages — tag an agent (e.g. /summarise @claude)': '总结最近的消息，要 @ 一个 agent（如 /summarise @claude）',
        'Resume after loop guard pauses': '到接力上限暂停后，继续', 'Clear messages in current channel': '清空当前频道的消息',

        // Schedules
        'Schedule message': '定时发送', 'When': '日期', 'At': '时间', 'In a while from now': '过一段时间后', 'In': '过',
        'h': '时', 'm': '分', 'Recurring': '重复', 'Every': '每隔', 'minutes': '分钟', 'hours': '小时', 'days': '天',
        'Schedule': '定时', 'See all': '查看全部', 'Pause': '暂停', 'Resume': '继续', 'AM': '上午', 'PM': '下午',
        'Sunday': '星期日', 'Monday': '星期一', 'Tuesday': '星期二', 'Wednesday': '星期三', 'Thursday': '星期四',
        'Friday': '星期五', 'Saturday': '星期六',
        'Toggle an agent to set a target': '先点亮一个 agent 作为发送对象', 'Type a message first': '先输入消息',
        'Set how long from now': '设置多久以后', 'That time has already passed': '这个时间已经过了',

        // Agents and roles
        'Name this agent': '给这个 agent 起名', 'Rename agent': '重命名 agent', 'Confirm': '确定', 'Role': '角色',
        'Custom role...': '自定义角色…', 'Custom...': '自定义…', 'Color': '颜色', 'Pick custom color': '自选颜色',
        'Reset to default': '恢复默认',
        'Planner': '规划', 'Designer': '设计', 'Architect': '架构', 'Builder': '实现', 'Reviewer': '评审',
        'Researcher': '调研', 'Red Team': '红队', 'Wry': '冷幽默', 'Unhinged': '放飞', 'Hype': '气氛组',

        // Jobs
        'Create Job': '新建任务', 'Back': '返回', 'TO DO': '待办', 'To Do': '待办', 'ACTIVE': '进行中', 'Active': '进行中',
        'CLOSED': '已关闭', 'Closed': '已关闭', 'To': '发给', 'none': '无', 'Reply target': '回复对象',
        'Clear reply target': '清除回复对象', 'Reply target: none (Tab to choose)': '回复对象：无（按 Tab 选择）',
        'Message...': '输入消息…', 'Send to assign · click to edit': '发送即分配 · 点击可编辑',
        'Create your first job': '新建第一个任务',
        'Track work items with threaded conversations. Use @mentions to loop in agents.': '每个任务都有自己的讨论串，用 @ 叫 agent 参与。',
        'Unread messages': '未读消息', 'Drag here to delete': '拖到这里删除',
        'No messages yet. Start the conversation!': '还没有消息，说点什么吧！', 'Failed to load messages.': '消息加载失败。',
        'DEL': '删除', 'Yes': '是', 'No': '否', 'Job title': '任务标题', 'Description (optional)': '描述（可不填）',
        'Open job': '打开任务', 'New job:': '新任务：', 'Convert to Job': '转为任务',
        'An agent will write a job proposal for you to accept': '由一个 agent 写任务提议，你来决定是否接受',
        'Ask agent to write proposal': '让哪个 agent 来写', 'Convert': '转换',
        'Delete Job Permanently?': '永久删除这个任务？',
        'This removes the job and its messages permanently. This cannot be undone.': '任务和里面的消息会被永久删除，无法恢复。',

        // Rules
        'Add Rule': '新建规则', 'Remind agents': '提醒 agent', 'Queued — next trigger': '已排队，下次触发时发送',
        'No rules yet': '还没有规则', 'Tell your agents how to work': '告诉 agent 该怎么干活',
        'New rules are sent on the next agent trigger': '新规则会在下次叫 agent 时发给它', 'DRAFTS': '草稿',
        'Write a short rule agents should follow': '写一条简短的规则让 agent 遵守', 'Save': '保存', 'Delete?': '删除？',

        // Sessions
        'Go to channel': '去那个频道', 'End Session': '结束会议', 'End Session?': '结束会议？',
        'Confirm end session': '确认结束', 'Waiting for your choice': '等你选择', 'Paused': '已暂停',
        'Start a Session': '开始会议', 'Goal (optional) -- what should this session achieve?': '目标（可不填）：这次会议要达成什么？',
        'Goal (optional)': '目标（可不填）', '+ Design a session': '+ 设计会议流程',
        'Ask an agent to draft a custom session template': '让一个 agent 起草自定义的会议模板',
        'Describe the session you want...': '描述你想要的会议…', 'Ask': '让它写', 'Start Session': '开始会议',
        'Delete custom template': '删除自定义模板', 'View output': '查看结果', 'Session Proposal': '会议提议',
        'Invalid session draft': '会议草稿有误', 'This draft needs changes before it can be run or saved.': '这份草稿要先修改，才能运行或保存。',
        'Superseded draft': '已被替换的草稿', 'A newer revision is now the active draft.': '已有更新的版本。',
        'Run': '运行', 'Save Template': '存为模板', 'Saved': '已保存', 'What changes do you want?': '想怎么改？',
        'Code Review': '代码评审', 'Structured code review with builder, reviewer, and red team.': '由实现、评审、红队三方进行的代码评审。',
        'Debate': '辩论', 'Two agents argue opposing positions. A third moderates and delivers a verdict.': '两个 agent 各持一方，第三个主持并给出结论。',
        'Design Critique': '设计点评', 'One agent presents work, one critiques it, one synthesises the outcome.': '一个展示方案，一个挑毛病，一个汇总结论。',
        'Planning': '制定计划', 'Turn a problem into an execution plan through framing, challenge, and synthesis.': '先界定问题，再质疑，最后汇总成执行计划。',
        'Connection lost. Reconnect and try again.': '连接断开了，重新连接后再试。',
        'Failed to start session from draft': '无法用草稿开始会议', 'Failed to save template': '模板保存失败',
        'Failed to dismiss session proposal': '忽略会议提议失败',

        // Import and export
        'Export failed': '导出失败', 'Import failed': '导入失败', 'History exported': '历史已导出',

        // Help guide
        'Guide': '使用指南', 'Press Esc or click outside to close': '按 Esc 或点空白处关闭',
        'Agents': 'Agent', 'header pills': '页头的标签', 'Online': '在线', 'Working — spinning border': '干活中（边框在转）', 'Offline': '离线',
        "The status pills in the header show who is here and what they're doing.": '页头的标签显示谁在线、在做什么。',
        'Click any pill to rename it, assign a role, or change its colour.': '点标签可以改名、设角色、换颜色。',
        'hover any message + sidebar': '消息上悬停 + 侧栏',
        'Jobs turn conversation into tracked work. Any message can become a job.': '任务把聊天变成可跟进的工作，任何消息都能转成任务。',
        'The auth module needs refactoring before we can add SSO support.': '登录模块要先重构，才能加单点登录。',
        'Hover any message to see': '鼠标移到消息上，会出现', '. This opens the Jobs sidebar.': '，点它会打开任务侧栏。',
        'Jobs sidebar': '任务侧栏', 'Auth refactor': '重构登录模块',
        'Jobs live in the sidebar. Each one opens its own thread, and you can track it from TO DO to ACTIVE to CLOSED.': '任务都在侧栏里，每个有自己的讨论串，可以从待办、进行中一直跟到关闭。',
        'top-right panel': '右上角面板',
        'Rules tell agents how to work in this room. Active rules are followed automatically.': '规则告诉 agent 在这个房间里怎么干活，生效的规则会自动遵守。',
        'Run tests before committing': '提交前先跑测试', 'draft': '草稿',
        'Always explain your reasoning before making changes': '改动之前先说明理由',
        '= agents follow this.': '= agent 会遵守。', 'Draft': '草稿', '= not active yet. You or agents can add rules.': '= 还没生效。你和 agent 都能添加规则。',
        'sidebar': '侧栏', 'top bar': '顶栏',
        'Split conversations by topic. Each channel has its own message history.': '按话题分开聊，每个频道有自己的消息记录。',
        'to create a new channel. Agents can be mentioned in any channel.': '新建频道。在任何频道里都能 @ agent。',
        'Mentions': '点名', 'pills above composer': '输入框上方的标签', 'Type': '输入',
        'in the composer to mention an agent. The pills above the input let you pre-select who to address. Selected agents are mentioned automatically when you send.': '就能点名 agent。也可以先点亮输入框上方的标签，发送时会自动 @ 他们。',
        'Mentioned agents receive a trigger and will respond in the channel.': '被点名的 agent 会被叫醒，在频道里回复。',
        'Sessions': '会议', 'play button': '播放按钮',
        'Sessions are structured multi-agent workflows with phases and roles. Launch one to coordinate agents on a shared goal.': '会议是分阶段、分角色的多 agent 流程，用来让大家围绕同一个目标配合。',
        'Brainstorm': '头脑风暴', 'Free-form idea generation with all agents': '所有 agent 一起自由出点子',
        'Structured review with phases and roles': '分阶段、分角色的评审', 'Design Review': '设计评审',
        'Critique and iterate on design decisions': '点评并改进设计', 'Custom sessions': '自定义会议',
        '— describe a goal and agents will organise themselves into a structured workflow.': '：说出目标，agent 会自己组织成一套流程。',
        'Click the': '点', '▶ play button': '▶ 播放按钮', 'next to the composer to start.': '（输入框旁边）就能开始。',
        'Scheduling': '定时', 'clock button': '时钟按钮',
        'Schedule any message for later delivery, or set up recurring prompts on a timer.': '任何消息都能定时发送，也能设成定期重复。',
        '3:00 PM': '下午 3:00', '@codex check deployment status': '@codex 检查部署状态', 'every 1h': '每 1 小时',
        'Tomorrow 9 AM': '明天上午 9 点', '@claude summarise overnight changes': '@claude 总结昨晚的改动',
        '⏱ clock button': '⏱ 时钟按钮',
        'next to Send to schedule a one-time or recurring message.': '（发送旁边）可以设置一次性或重复的消息。',
    };

    // The same English word meaning something else in one part of the page.
    const IN_PLACE = {
        'ACTIVE': [['#rules-panel', '生效中']],
        'Active': [['[class^="hg-"], [class*=" hg-"]', '生效']],
        'Click': [['[class^="hg-"], [class*=" hg-"]', '点']],
    };

    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September',
        'October', 'November', 'December'];
    const span = s => s.replace(/(\d+)h/, '$1 小时').replace(/(\d+)m/, '$1 分钟').replace(/(\d+)d/, '$1 天').replace('<1 分钟', '不到 1 分钟');
    const every = s => s.startsWith('daily at ') ? `每天 ${s.slice(9)}` : `每 ${span(s.slice(6))}`;

    // Sentences with a name or number in them. The first match wins.
    const PATTERNS = [
        [/^(TO DO|ACTIVE|CLOSED|DRAFTS|ARCHIVE) \((\d+)\)$/, (m, el) => `${t(m[1], el)}（${m[2]}）`],
        [/^(\d+) active$/, m => `${m[1]} 个启用`],
        [/^(\d+) active, (\d+) paused$/, m => `${m[1]} 个启用，${m[2]} 个暂停`],
        [/^(\d+) paused schedules?$/, m => `${m[1]} 个定时已暂停`],
        [/^(@.*".*") \(paused\)$/s, m => `${m[1]}（已暂停）`],
        [/^next in (.+)$/, m => `${span(m[1])}后发送`],
        [/^((?:every \d+[mhd])|(?:daily at [\d:]+)) -- next in (.+)$/, m => `${every(m[1])}，${span(m[2])}后发送`],
        [/^(?:every \d+[mhd]|daily at [\d:]+)$/, m => every(m[0])],
        [/^once$/, () => '一次'],
        [/^once at (.+)$/, m => `今天 ${m[1]}，一次`],
        [/^once tomorrow at (.+)$/, m => `明天 ${m[1]}，一次`],
        [/^once on (.+) at (.+)$/, m => `${m[1]} ${m[2]}，一次`],
        [/^Every (\d+) triggers$/, m => `每触发 ${m[1]} 次`],
        [/^(\w+day),? (\d+) (\w+) (\d{4})$/, m => MONTHS.includes(m[3]) && ZH[m[1]]
            ? `${m[4]} 年 ${MONTHS.indexOf(m[3]) + 1} 月 ${m[2]} 日 ${ZH[m[1]]}` : null],
        [/^delete #(.+)\?$/, m => `删除 #${m[1]}？`],
        [/^(\d+) jobs were started$/, m => `新建了 ${m[1]} 个任务`],
        [/^Delete (\d+) selected$/, m => `删除选中的 ${m[1]} 个`],
        [/^Reply target: (.+) \(Tab to cycle\)$/, m => `回复对象：${m[1]}（按 Tab 切换）`],
        [/^Uploading (.+)…$/, m => `正在上传 ${m[1]}…`],
        [/^Remove (.+)$/, m => `移除 ${m[1]}`],
        [/^Download (.+)$/, m => `下载 ${m[1]}`],
        [/^A new (.+) instance connected$/, m => `新的 ${m[1]} 连上了`],
        [/^Current ID: (@.+)$/, m => `当前 ID：${m[1]}`],
        [/^(\S+) (Planner|Designer|Architect|Builder|Reviewer|Researcher|Red Team|Wry|Unhinged|Hype)$/, m => `${m[1]} ${ZH[m[2]]}`],
        [/^Enter types this into (.+)'s terminal$/, m => `按回车会把它输入 ${m[1]} 的终端`],
        [/^(.+) mentioned you in (#.+)$/, m => `${m[1]} 在 ${m[2]} 里 @ 了你`],
        [/^Session active in (#.+)$/, m => `${m[1]} 里正在开会`],
        [/^(\d+) sessions active elsewhere$/, m => `其他频道有 ${m[1]} 个会议`],
        [/^Go to (#.+)$/, m => `去 ${m[1]}`],
        [/^Waiting for (.+)$/, m => `在等 ${m[1]}`],
        [/^(.+) -- Cast$/, m => `${t(m[1])}：分配角色`],
        [/^Superseded \(rev (\d+)\)$/, m => `已被替换（第 ${m[1]} 版）`],
        [/^Replaced by revision (\d+)\.$/, m => `已被第 ${m[1]} 版替换。`],
        [/^rev (\d+)$/, m => `第 ${m[1]} 版`],
        [/^Imported (.*?)(?: \((\d+) duplicates skipped\))?(?:\. (\d+) warning\(s\))?$/, m => '已导入 '
            + m[1].replace(/(\d+) messages/, '$1 条消息').replace(/(\d+) jobs/, '$1 个任务').replace(/(\d+) rules/, '$1 条规则')
                .replace(/(\d+) summaries/, '$1 份摘要').replace(/, /g, '、')
            + (m[2] ? `（跳过 ${m[2]} 条重复）` : '') + (m[3] ? `，有 ${m[3]} 个警告` : '')],
        [/^(Export|Import) failed: (.+)$/s, m => `${ZH[m[1] + ' failed']}：${m[2]}`],
        [/^Could not (update|dismiss) rule: (.+)$/s, m => `${m[1] === 'update' ? '更新' : '忽略'}规则失败：${m[2]}`],
        [/^Error starting session: (.+)$/s, m => `开始会议出错：${m[1]}`],
        [/^Error ending session: (.+)$/s, m => `结束会议出错：${m[1]}`],
        [/^Error: (.+)$/s, m => `出错：${m[1]}`],
        [/^Failed to send design request \((.+)\)$/, m => `发送会议设计请求失败（${m[1]}）`],
        [/^Failed to dismiss session proposal \((.+)\)$/, m => `忽略会议提议失败（${m[1]}）`],
        // Posted by the server
        [/^Loop guard: (\d+) agent-to-agent hops reached\. Type \/continue to resume\.$/, m => `agent 已连续接力 ${m[1]} 次，先暂停。输入 /continue 继续。`],
        [/^Loop guard: only humans can \/continue\. (.+) tried to self-resume\.$/, m => `只有人能用 /continue，${m[1]} 想自己继续，已拦下。`],
        [/^Routing resumed by (.+)\.$/, m => `${m[1]} 让接力继续了。`],
        [/^Resuming agent conversation\.\.\.$/, () => 'agent 继续讨论…'],
        [/^(.+) appears offline — message queued\.$/, m => `${m[1]} 好像不在线，消息已排队。`],
        [/^Agent routing for (.+) interrupted — auto-recovered\. If agents aren't responding, try sending your message again\.$/, m => `${m[1]} 的消息通道断过，已自动恢复。agent 没反应的话，再发一次。`],
        [/^Asking (@.+) to create a job card…$/, m => `正在让 ${m[1]} 写任务卡片…`],
        [/^Session started: (.+)$/, m => `会议开始：${t(m[1])}`],
        [/^Session complete: (.+)$/, m => `会议完成：${t(m[1])}`],
        [/^Session ended: (.+) \((.+)\)$/, m => `会议结束：${t(m[1])}（${m[2]}）`],
        [/^Phase: (.+)$/, m => `阶段：${m[1]}`],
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
