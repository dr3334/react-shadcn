import type { AiPart } from "@/lib/ai-types"

export type ScenarioCategory = "对话" | "推理" | "工具" | "上下文" | "流程"

export type ScenarioId =
  | "chat"
  | "message"
  | "prompt-input"
  | "suggestion"
  | "model-selector"
  | "reasoning"
  | "chain-of-thought"
  | "plan"
  | "task"
  | "tool"
  | "confirmation"
  | "terminal"
  | "stack-trace"
  | "test-results"
  | "subagent"
  | "context"
  | "sources"
  | "inline-citation"
  | "file-tree"
  | "queue"
  | "checkpoint"

export type AiScenario = {
  id: ScenarioId
  title: string
  preview: string
  category: ScenarioCategory
  userPrompt: string
  assistantParts: AiPart[]
  providerReply: string
}

export const AI_SCENARIOS: AiScenario[] = [
  {
    id: "chat",
    title: "Chat",
    preview: "消息线程 + Message Scroller",
    category: "对话",
    userPrompt: "这个 Chat 线程怎么在流式输出时保持滚动位置？",
    assistantParts: [
      {
        type: "text",
        text: "Chat 把每一轮对话放进 Message Scroller，用户消息作为 scrollAnchor。新问题出现时，视口不会盲目跳到底部，而是让用户的问题落在可见位置，回复在下方逐步展开。",
      },
      {
        type: "text",
        text: "当用户主动向上滚读历史时，autoScroll 会暂停跟随；只有回到实时边缘，流式输出才继续自动滚动。这个策略比每来一个 token 就 scrollToBottom 更稳定。",
      },
    ],
    providerReply:
      "Chat 的关键是 scrollAnchor + autoScroll：用户消息锚定位置，流式内容只在用户停留在实时边缘时跟随。如果你要接真实后端，保持 messageId 稳定即可。",
  },
  {
    id: "message",
    title: "Message",
    preview: "单条消息与悬停操作",
    category: "对话",
    userPrompt: "一条 Message 里通常包含什么？",
    assistantParts: [
      {
        type: "text",
        text: "Message 是一轮对话的最小单元。它负责角色、内容、时间和状态，不负责生成逻辑。助手消息可以包含文本、推理、工具调用等多个 part。",
      },
      {
        type: "text",
        text: "悬停时才出现复制、点赞、重新生成和更多操作。移动端则把操作收进长按菜单，避免每条消息都堆一排按钮。",
      },
    ],
    providerReply:
      "Message 只负责呈现一轮对话。把生成状态、错误状态和操作入口放在消息层，业务组件就能复用。",
  },
  {
    id: "prompt-input",
    title: "Prompt Input",
    preview: "附件、发送、停止与自动增高",
    category: "对话",
    userPrompt: "输入区应该支持哪些操作？",
    assistantParts: [
      {
        type: "prompt-input",
        placeholder: "给 Nova 发消息...",
        attachments: ["design-tokens.json", "chat-spec.md"],
      },
      {
        type: "text",
        text: "输入区默认一行，随内容自动增高但设置最大高度。Enter 发送，Shift + Enter 换行，输入法组合状态下不触发发送。",
      },
    ],
    providerReply:
      "Prompt Input 要同时处理快速发送和长文本编辑：自动增高、发送/停止切换、附件 chip，以及输入法组合状态。",
  },
  {
    id: "suggestion",
    title: "Suggestion",
    preview: "一键发送的建议提示词",
    category: "对话",
    userPrompt: "给我几个可以快速开始的提示词。",
    assistantParts: [
      {
        type: "suggestion",
        items: ["检查空状态", "给输入区加键盘提示", "右栏应该放哪些信息？"],
      },
      {
        type: "text",
        text: "Suggestion 适合放在空会话或助手回复末尾。点击后可以直接发送，也可以只填入输入框，让用户继续编辑。",
      },
    ],
    providerReply:
      "Suggestion 的价值是降低第一次输入的成本。建议控制在 3 个以内，并且用动词开头。",
  },
  {
    id: "model-selector",
    title: "Model Selector",
    preview: "模型与思考强度",
    category: "对话",
    userPrompt: "怎么让用户选择模型和思考强度？",
    assistantParts: [
      {
        type: "model-selector",
        selected: "Nova 2.0",
        options: [
          { name: "Nova 2.0", description: "平衡速度与质量" },
          { name: "Nova 2.0 Mini", description: "轻量快速，适合短问答" },
          { name: "Nova Reasoning", description: "更长的推理型回复" },
        ],
      },
      {
        type: "text",
        text: "模型选择器分成两个维度：模型本身和思考强度。默认值应该足够好，进阶选项放在下拉菜单里，不要每次都让用户做决定。",
      },
    ],
    providerReply:
      "Model Selector 默认选平衡档，把推理型模型放在二级选项。切换模型时保留当前对话，不要清空上下文。",
  },
  {
    id: "reasoning",
    title: "Reasoning",
    preview: "可折叠的思考过程",
    category: "推理",
    userPrompt: "先分析一下这个界面的风险，再给结论。",
    assistantParts: [
      {
        type: "reasoning",
        running: false,
        text: "我先检查三栏布局在不同宽度下的最小可用空间，再看流式输出时滚动锚点会不会被顶走，最后确认停止生成和错误态是否有明确的下一步。",
      },
      {
        type: "text",
        text: "结论：桌面端三栏成立，但右栏必须默认收起；移动端左栏收进 Sheet；流式失败要保留原文和重试入口。",
      },
    ],
    providerReply:
      "Reasoning 适合展示「为什么这样判断」，默认折叠，流式时展开，结束后显示耗时。不要把完整思维链当成正文。",
  },
  {
    id: "chain-of-thought",
    title: "Chain of Thought",
    preview: "Agent 步骤摘要",
    category: "推理",
    userPrompt: "把你刚才的步骤列出来。",
    assistantParts: [
      {
        type: "chain-of-thought",
        steps: [
          { title: "读取现有组件", detail: "检查 ChatArea、Composer 和右栏的职责边界" },
          { title: "定位风险", detail: "三栏同时争夺注意力，移动端空间不足" },
          { title: "给出取舍", detail: "右栏默认收起，移动端左栏改为 Sheet" },
        ],
      },
      {
        type: "text",
        text: "这是步骤摘要，不是完整推理。每一步都应该能对应到一个可验证的动作或结论。",
      },
    ],
    providerReply:
      "Chain of Thought 展示的是可审计的步骤摘要：读了什么、判断了什么、最后做了什么。",
  },
  {
    id: "plan",
    title: "Plan",
    preview: "计划与进度",
    category: "推理",
    userPrompt: "给我一个接入真实后端的实施计划。",
    assistantParts: [
      {
        type: "plan",
        items: [
          { title: "定义 ModelProvider 接口", status: "done" },
          { title: "接入 SSE 流式端点", status: "running" },
          { title: "增加错误重试与取消", status: "pending" },
          { title: "补充持久化与观测", status: "pending" },
        ],
      },
      {
        type: "text",
        text: "计划应该先打通最小流式链路，再补失败处理，最后做持久化和观测。不要一开始就把所有基础设施做完。",
      },
    ],
    providerReply:
      "Plan 用状态而不是百分比表达进度：done、running、pending。每个条目都应该是可交付的动作。",
  },
  {
    id: "task",
    title: "Task",
    preview: "实际执行步骤",
    category: "推理",
    userPrompt: "这些任务现在执行到哪了？",
    assistantParts: [
      {
        type: "task",
        items: [
          { title: "安装 shadcn 基础组件", status: "done" },
          { title: "生成 Mock 回复", status: "done" },
          { title: "接真实 SSE", status: "running" },
          { title: "补错误态", status: "pending" },
        ],
      },
      {
        type: "text",
        text: "Task 按发生顺序展示实际执行步骤，和 Plan 的区别是它记录已经发生的事，而不是准备做什么。",
      },
    ],
    providerReply:
      "Task 记录实际执行顺序，适合放在回复末尾做过程回放；Plan 则是执行前的路线图。",
  },
  {
    id: "tool",
    title: "Tool",
    preview: "工具调用参数与结果",
    category: "工具",
    userPrompt: "运行类型检查，并把结果给我。",
    assistantParts: [
      {
        type: "tool",
        name: "runCommand",
        input: 'pnpm exec tsc --noEmit',
        output: "✓ 0 errors\n✓ 2283 modules checked",
        state: "done",
      },
      {
        type: "text",
        text: "工具调用卡片要同时展示输入和输出。参数用代码格式，结果按成功/失败着色，长输出默认折叠。",
      },
    ],
    providerReply:
      "Tool 需要展示三件事：调用了什么、传了什么参数、返回了什么。失败时保留 errorText，方便用户复制。",
  },
  {
    id: "confirmation",
    title: "Confirmation",
    preview: "执行前的批准与拒绝",
    category: "工具",
    userPrompt: "删掉旧组件之前先让我确认。",
    assistantParts: [
      {
        type: "confirmation",
        title: "需要确认删除操作",
        description: "这个操作会移除 3 个旧组件文件，并把引用迁移到新的 AI Elements。",
        command: "rm -rf src/components/legacy-chat",
      },
      {
        type: "text",
        text: "危险操作前必须停下来。确认卡片要写清楚影响范围、可逆性和将要执行的命令。",
      },
    ],
    providerReply:
      "Confirmation 是 human-in-the-loop 的关键。确认前不要执行，拒绝后要给出替代路径。",
  },
  {
    id: "terminal",
    title: "Terminal",
    preview: "命令与流式输出",
    category: "工具",
    userPrompt: "展示一下构建命令的输出。",
    assistantParts: [
      {
        type: "terminal",
        command: "pnpm build",
        output:
          "vite v8.4.0 building client environment...\n✓ 2283 modules transformed.\ndist/assets/index.js  476.68 kB\ndist/assets/index.css  29.52 kB\n✓ built in 1.28s",
        state: "done",
      },
      {
        type: "text",
        text: "Terminal 组件适合展示真实命令输出，比纯文本代码块更有上下文：命令、退出状态、耗时都可以放在一起。",
      },
    ],
    providerReply:
      "Terminal 不只是代码块，它应该带命令、状态和输出。长日志要能滚动，不要把页面撑开。",
  },
  {
    id: "stack-trace",
    title: "Stack Trace",
    preview: "失败调用与堆栈帧",
    category: "工具",
    userPrompt: "构建为什么失败了？",
    assistantParts: [
      {
        type: "stack-trace",
        error: "TypeError: Cannot read properties of undefined (reading 'parts')",
        frames: [
          { file: "src/components/chat/message-bubble.tsx", line: 48, fn: "MessageBubble" },
          { file: "src/components/chat/chat-area.tsx", line: 72, fn: "ChatArea" },
          { file: "src/App.tsx", line: 214, fn: "App" },
        ],
      },
      {
        type: "text",
        text: "先看第一帧里的业务代码，再看框架帧。修复后把失败调用和错误信息一起保留，方便回放。",
      },
    ],
    providerReply:
      "Stack Trace 默认折叠，只展示错误摘要和第一帧；展开后显示完整调用链，并支持复制。",
  },
  {
    id: "test-results",
    title: "Test Results",
    preview: "测试套件与失败项",
    category: "工具",
    userPrompt: "跑一下测试，告诉我哪些失败了。",
    assistantParts: [
      {
        type: "test-results",
        tests: [
          { name: "chat/streams tokens", status: "passed" },
          { name: "composer/enter sends", status: "passed" },
          { name: "message/renders parts", status: "failed" },
          { name: "drawer/opens on demand", status: "passed" },
        ],
      },
      {
        type: "text",
        text: "失败项要能直接跳到对应测试或日志。通过项默认折叠，只保留汇总数字。",
      },
    ],
    providerReply:
      "Test Results 先给汇总，再列失败项。失败项带上错误摘要和重跑入口，通过项可以收起。",
  },
  {
    id: "subagent",
    title: "Subagent",
    preview: "子 Agent 的任务与结果",
    category: "工具",
    userPrompt: "让一个子 Agent 去检查依赖版本。",
    assistantParts: [
      {
        type: "subagent",
        name: "dependency-auditor",
        task: "检查 package.json 中 AI SDK、Radix 和 Tailwind 的版本兼容性",
        status: "done",
        result: "未发现 peer dependency 冲突；建议把 react-resizable-panels 固定到 4.x。",
      },
      {
        type: "text",
        text: "Subagent 卡片要展示子任务、运行状态和结果摘要。完整日志放在可展开区域，不要污染主线程。",
      },
    ],
    providerReply:
      "Subagent 适合把独立调查丢给子 Agent。主线程只保留任务、状态和结果摘要。",
  },
  {
    id: "context",
    title: "Context",
    preview: "上下文窗口使用量",
    category: "上下文",
    userPrompt: "当前上下文窗口用了多少？",
    assistantParts: [
      {
        type: "context",
        total: 128000,
        items: [
          { label: "系统提示", tokens: 2400 },
          { label: "组件源码", tokens: 28600 },
          { label: "对话历史", tokens: 12400 },
          { label: "工具结果", tokens: 7800 },
        ],
      },
      {
        type: "text",
        text: "Context 不只是一个百分比。把占用拆成系统提示、源码、历史、工具结果，用户才知道该压缩哪一块。",
      },
    ],
    providerReply:
      "Context 要展示总窗口和主要占用项。接近上限时先压缩工具结果和历史，不要直接截断最近的用户消息。",
  },
  {
    id: "sources",
    title: "Sources",
    preview: "回复引用的来源",
    category: "上下文",
    userPrompt: "这些结论有哪些来源？",
    assistantParts: [
      {
        type: "sources",
        items: [
          {
            title: "shadcn/ui AI Elements",
            url: "https://ui.shadcn.com/docs/ai-elements",
            description: "官方 21 个 agentic UI pattern",
          },
          {
            title: "AI SDK UI",
            url: "https://ai-sdk.dev/docs",
            description: "流式消息与工具调用协议",
          },
        ],
      },
      {
        type: "text",
        text: "Sources 放在回复末尾，使用真正的链接和标题。不要用不可点击的装饰性标签。",
      },
    ],
    providerReply:
      "Sources 要可点击、可追溯。每条来源保留标题、URL 和一句摘要，方便用户判断可信度。",
  },
  {
    id: "inline-citation",
    title: "Inline Citation",
    preview: "句中的来源标注",
    category: "上下文",
    userPrompt: "给这段结论加上行内引用。",
    assistantParts: [
      {
        type: "inline-citation",
        text: "AI Elements 现在是 shadcn/ui 官方的一部分，旧的 AI SDK Elements 会在 2026 年 11 月底弃用。",
        citations: [
          { label: "1", source: "shadcn/ui AI Elements" },
          { label: "2", source: "AI Elements 迁移说明" },
        ],
      },
      {
        type: "text",
        text: "行内引用适合事实型句子。悬停展开来源，点击跳到完整来源列表。",
      },
    ],
    providerReply:
      "Inline Citation 应该贴着它支持的句子，不要把所有引用都堆到文末。",
  },
  {
    id: "file-tree",
    title: "File Tree",
    preview: "Agent 改动的文件",
    category: "上下文",
    userPrompt: "列出这次改动涉及的文件。",
    assistantParts: [
      {
        type: "file-tree",
        files: [
          { path: "src/App.tsx", status: "modified" },
          { path: "src/lib/ai-types.ts", status: "added" },
          { path: "src/lib/ai-scenarios.ts", status: "added" },
          { path: "src/components/ai/ai-elements.tsx", status: "added" },
          { path: "src/components/chat/data.ts", status: "modified" },
        ],
      },
      {
        type: "text",
        text: "文件树要突出新增、修改和删除，而不是只列路径。点击文件可以直接跳到 diff。",
      },
    ],
    providerReply:
      "File Tree 用 added / modified / deleted 三种状态表达改动范围。默认只展示本次任务涉及的文件。",
  },
  {
    id: "queue",
    title: "Queue",
    preview: "待办与已完成",
    category: "流程",
    userPrompt: "还有哪些任务在排队？",
    assistantParts: [
      {
        type: "queue",
        groups: [
          {
            title: "等待中",
            items: [
              { title: "补错误重试", status: "pending" },
              { title: "接真实 SSE", status: "pending" },
            ],
          },
          {
            title: "已完成",
            items: [
              { title: "21 个场景预设", status: "done" },
              { title: "Mock Provider 场景回复", status: "done" },
            ],
          },
        ],
      },
      {
        type: "text",
        text: "Queue 适合展示 Agent 的待办列表。等待中和已完成分开，数量要实时更新。",
      },
    ],
    providerReply:
      "Queue 分「等待中」和「已完成」两组，用状态而不是顺序表达进度。",
  },
  {
    id: "checkpoint",
    title: "Checkpoint",
    preview: "可回退的检查点",
    category: "流程",
    userPrompt: "怎么回退到上一个检查点？",
    assistantParts: [
      {
        type: "checkpoint",
        title: "21 个场景接入完成",
        description: "所有 AI Elements 组件已挂载，Mock Provider 已能按场景回复。",
        time: "10:18",
      },
      {
        type: "text",
        text: "Checkpoint 是可回退的稳定状态。回退时同时恢复消息、文件改动和工具结果，而不是只回滚聊天记录。",
      },
    ],
    providerReply:
      "Checkpoint 保存的是可恢复状态：消息、文件、工具结果。回退前要提示会丢失哪些后续改动。",
  },
]

export function getAiScenario(id: string) {
  return AI_SCENARIOS.find((scenario) => scenario.id === id)
}

export function getScenarioReply(id: string) {
  return getAiScenario(id)?.providerReply
}
