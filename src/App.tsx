import { useEffect, useRef, useState } from "react"

import { ChatArea } from "@/components/chat/chat-area"
import { ConversationDetails } from "@/components/chat/conversation-details"
import {
  conversationGroups,
  initialMessages,
  LONG_THREAD_ID,
  longThreadMessages,
} from "@/components/chat/data"
import { Sidebar } from "@/components/chat/sidebar"
import type { ChatMessage } from "@/components/chat/types"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import {
  Sheet,
  SheetContent,
} from "@/components/ui/sheet"
import { TooltipProvider } from "@/components/ui/tooltip"
import { useMediaQuery } from "@/hooks/use-media-query"
import type { AiPart } from "@/lib/ai-types"
import { getAiScenario } from "@/lib/ai-scenarios"
import {
  DEFAULT_MODEL_ID,
  DEFAULT_REASONING_EFFORT,
  getChatModelName,
  toReasoningEffort,
  type ChatModelId,
  type ReasoningEffortOption,
} from "@/lib/models"
import {
  isAbortError,
  type ProviderMessage,
} from "@/lib/mock-model-provider"
import { modelProvider } from "@/lib/provider"

type Theme = "light" | "dark"

const allConversations = conversationGroups.flatMap((group) => group.items)

function formatTime() {
  return new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date())
}

function makeId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`
  }
  return `${prefix}-${Date.now()}`
}

/**
 * 按 id 合并 part：同 id 就原地覆盖（工具卡片 running → done），
 * 没有 id 或第一次见就追加。这是"卡片能更新"的前提。
 */
function upsertPart(list: AiPart[] | undefined, part: AiPart): AiPart[] {
  const current = list ?? []
  const id = "id" in part ? part.id : undefined
  if (!id) return [...current, part]

  const index = current.findIndex((item) => "id" in item && item.id === id)
  if (index === -1) return [...current, part]

  const next = current.slice()
  next[index] = { ...next[index], ...part } as AiPart
  return next
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [draft, setDraft] = useState("")
  const [isStreaming, setIsStreaming] = useState(false)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [focusSignal, setFocusSignal] = useState(0)
  const [activeId, setActiveId] = useState("new")
  const [model, setModel] = useState<ChatModelId>(DEFAULT_MODEL_ID)
  const [reasoningEffort, setReasoningEffort] =
    useState<ReasoningEffortOption>(DEFAULT_REASONING_EFFORT)
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "light"

    const saved = window.localStorage.getItem("nova-theme")
    if (saved === "light" || saved === "dark") return saved

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light"
  })

  const isDesktop = useMediaQuery("(min-width: 960px)")
  const abortRef = useRef<AbortController | null>(null)
  const streamingId = useRef<string | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    window.localStorage.setItem("nova-theme", theme)
  }, [theme])

  useEffect(() => {
    return () => {
      abortRef.current?.abort()
    }
  }, [])

  const activeConversation = allConversations.find((item) => item.id === activeId)
  const conversationTitle = activeConversation?.title ?? "新对话"

  function stopStreaming() {
    abortRef.current?.abort()
    abortRef.current = null

    const id = streamingId.current
    if (id) {
      setMessages((prev) =>
        prev.map((message) =>
          message.id === id
            ? {
                ...message,
                content: message.content || "已停止生成。",
                status: "stopped",
              }
            : message
        )
      )
    }

    streamingId.current = null
    setIsStreaming(false)
  }

  async function handleSend(content?: string) {
    const text = (content ?? draft).trim()
    if (!text || isStreaming) return

    const assistantId = makeId("assistant")
    const userMessage: ChatMessage = {
      id: makeId("user"),
      role: "user",
      content: text,
      time: formatTime(),
    }
    const assistantMessage: ChatMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      time: "刚刚",
      status: "streaming",
    }
    const history: ProviderMessage[] = [...messages, userMessage].map(
      (message) => ({
        role: message.role,
        content: message.content,
      })
    )

    setMessages((prev) => [...prev, userMessage, assistantMessage])
    setDraft("")
    setIsStreaming(true)
    streamingId.current = assistantId

    const controller = new AbortController()
    abortRef.current = controller

    try {
      for await (const event of modelProvider.streamChat({
        messages: history,
        model,
        signal: controller.signal,
        reasoningEffort: toReasoningEffort(reasoningEffort),
      })) {
        if (controller.signal.aborted) break

        if (event.type === "text-delta") {
          setMessages((prev) =>
            prev.map((message) =>
              message.id === assistantId
                ? { ...message, content: message.content + event.delta }
                : message
            )
          )
        } else if (event.trailing) {
          setMessages((prev) =>
            prev.map((message) =>
              message.id === assistantId
                ? {
                    ...message,
                    trailingParts: [...(message.trailingParts ?? []), event.part],
                  }
                : message
            )
          )
        } else {
          setMessages((prev) =>
            prev.map((message) =>
              message.id === assistantId
                ? {
                    ...message,
                    parts: upsertPart(message.parts, event.part),
                  }
                : message
            )
          )
        }
      }

      if (!controller.signal.aborted) {
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId
              ? { ...message, status: undefined, time: formatTime() }
              : message
          )
        )
      }
    } catch (error) {
      if (!isAbortError(error)) {
        // 接真后端时，把原始错误显示出来 —— 排查 endpoint / key 全靠这句
        const detail =
          error instanceof Error ? error.message.slice(0, 160) : "未知错误"
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId
              ? {
                  ...message,
                  content: message.content || `回复失败：${detail}`,
                  status: "stopped",
                }
              : message
          )
        )
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null
        streamingId.current = null
        setIsStreaming(false)
      }
    }
  }

  function handleNewChat() {
    stopStreaming()
    setActiveId("new")
    setDraft("")
    setMessages([
      {
        id: makeId("welcome"),
        role: "assistant",
        content:
          "新对话已准备好。输入提示词，我会先分类，再展示对应的 AI 组件。\n\n想看点真实的，点下面的「跟着排查一个真问题」：从一句线上反馈开始，定位、复现、等你批准、再修复，中间该问你的地方会停下来问。",
        time: formatTime(),
      },
    ])
    setFocusSignal((value) => value + 1)
    setMobileSidebarOpen(false)
  }

  function handleSelectConversation(id: string) {
    stopStreaming()
    setActiveId(id)
    setMobileSidebarOpen(false)

    // 预制长对话：直接铺满历史消息，用来观察窗口化渲染与骨架屏懒加载
    if (id === LONG_THREAD_ID) {
      setDraft("")
      setMessages(longThreadMessages)
      return
    }

    const scenario = getAiScenario(id)

    if (!scenario) {
      setDraft("")
      return
    }

    setMessages([
      {
        id: makeId("scenario"),
        role: "assistant",
        content: `已载入「${scenario.title}」提示词。按 Enter 发送，Nova 会先分类，再展示对应的 AI 组件。`,
        time: formatTime(),
      },
    ])
    setDraft(scenario.userPrompt)
    setFocusSignal((value) => value + 1)
  }

  const sidebar = (
    <Sidebar
      activeId={activeId}
      onSelect={handleSelectConversation}
      onNewChat={handleNewChat}
      mobile={!isDesktop}
    />
  )

  const chat = (
    <ChatArea
      messages={messages}
      title={conversationTitle}
      model={model}
      onModelChange={setModel}
      reasoningEffort={reasoningEffort}
      onReasoningEffortChange={setReasoningEffort}
      draft={draft}
      onDraftChange={setDraft}
      onSend={handleSend}
      isStreaming={isStreaming}
      onStop={stopStreaming}
      focusSignal={focusSignal}
      isDetailsOpen={detailsOpen}
      onOpenDetails={() => setDetailsOpen((open) => !open)}
      onOpenSidebar={() => setMobileSidebarOpen(true)}
      theme={theme}
      onToggleTheme={() =>
        setTheme((current) => (current === "dark" ? "light" : "dark"))
      }
    />
  )

  return (
    <TooltipProvider delayDuration={200}>
      <div className="h-dvh w-full overflow-hidden bg-background text-foreground">
        {isDesktop ? (
          <ResizablePanelGroup orientation="horizontal">
            <ResizablePanel
              defaultSize="304px"
              minSize="264px"
              maxSize="400px"
            >
              {sidebar}
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel minSize="480px">{chat}</ResizablePanel>
          </ResizablePanelGroup>
        ) : (
          chat
        )}

        <ConversationDetails
          open={detailsOpen}
          onOpenChange={setDetailsOpen}
          title={conversationTitle}
          model={getChatModelName(model)}
          messageCount={messages.length}
        />

        <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
          <SheetContent
            side="left"
            className="w-[312px] gap-0 p-0 sm:max-w-[312px]"
          >
            {sidebar}
          </SheetContent>
        </Sheet>
      </div>
    </TooltipProvider>
  )
}
