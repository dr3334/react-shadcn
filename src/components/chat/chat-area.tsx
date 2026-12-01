import { useEffect, useRef, useState } from "react"
import { ArrowRight, Sparkles } from "lucide-react"

import { SuggestionList } from "@/components/ai/ai-elements"
import { ChatHeader } from "@/components/chat/chat-header"
import { Composer } from "@/components/chat/composer"
import { MessageBubble } from "@/components/chat/message-bubble"
import { suggestionPrompts } from "@/components/chat/data"
import type { ChatMessage } from "@/components/chat/types"
import { Marker, MarkerContent } from "@/components/ui/marker"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { Skeleton } from "@/components/ui/skeleton"
import { SHOWCASE_ENTRY, SHOWCASE_PROMPT } from "@/lib/ai-scenarios"
import type { ChatModelId, ReasoningEffortOption } from "@/lib/models"

type ChatAreaProps = {
  messages: ChatMessage[]
  title: string
  model: ChatModelId
  onModelChange: (model: ChatModelId) => void
  reasoningEffort: ReasoningEffortOption
  onReasoningEffortChange: (effort: ReasoningEffortOption) => void
  draft: string
  onDraftChange: (value: string) => void
  onSend: (content?: string) => void
  isStreaming: boolean
  onStop: () => void
  focusSignal: number
  isDetailsCollapsed: boolean
  onToggleDetails: () => void
  onOpenSidebar: () => void
  isSidebarCollapsed: boolean
  onToggleSidebar: () => void
  theme: "light" | "dark"
  onToggleTheme: () => void
}

/** 每次向更早方向加载的消息条数 */
const LAZY_PAGE_SIZE = 8
/** 骨架屏停留时间，模拟加载耗时；设成 0 就是瞬时加载 */
const LAZY_LOAD_DELAY = 420

function MessageSkeleton({ align = "start" }: { align?: "start" | "end" }) {
  if (align === "end") {
    return (
      <div className="flex w-full justify-end">
        <Skeleton className="h-10 w-2/5 max-w-[280px] rounded-3xl" />
      </div>
    )
  }

  return (
    <div className="flex w-full gap-2">
      <Skeleton className="size-8 shrink-0 rounded-full" />
      <div className="flex w-full flex-col gap-2 py-1">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-full max-w-[520px]" />
        <Skeleton className="h-3 w-3/5 max-w-[340px]" />
      </div>
    </div>
  )
}

export function ChatArea({
  messages,
  title,
  model,
  onModelChange,
  reasoningEffort,
  onReasoningEffortChange,
  draft,
  onDraftChange,
  onSend,
  isStreaming,
  onStop,
  focusSignal,
  isDetailsCollapsed,
  onToggleDetails,
  onOpenSidebar,
  isSidebarCollapsed,
  onToggleSidebar,
  theme,
  onToggleTheme,
}: ChatAreaProps) {
  const showSuggestions = messages.length <= 1 && !isStreaming

  // 只渲染窗口内的消息，更早的消息滑到顶部时再加载
  const threadKey = messages[0]?.id ?? "empty"
  const [lazy, setLazy] = useState(() => ({
    threadKey,
    windowStart: Math.max(0, messages.length - LAZY_PAGE_SIZE),
    loading: false,
  }))
  const { windowStart, loading: isLoadingOlder } = lazy
  const loadMoreRef = useRef<HTMLDivElement | null>(null)

  // 切会话：回到"只显示最近一屏"。setState-during-render 是 React 官方推荐的派生状态写法
  if (lazy.threadKey !== threadKey) {
    setLazy({
      threadKey,
      windowStart: Math.max(0, messages.length - LAZY_PAGE_SIZE),
      loading: false,
    })
  }

  // 切会话的那一帧旧值可能越界，渲染时先夹紧
  const hiddenCount = Math.min(windowStart, messages.length)
  const hasHidden = hiddenCount > 0
  const visibleMessages = hasHidden ? messages.slice(hiddenCount) : messages
  const skeletonCount = Math.min(hiddenCount, LAZY_PAGE_SIZE) || 1

  // 顶部哨兵进入视口 → 触发加载（用 Observer 而不是 scroll 事件，省性能）
  useEffect(() => {
    if (!hasHidden || isLoadingOlder) return

    const node = loadMoreRef.current
    if (!node || typeof IntersectionObserver === "undefined") return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLazy((prev) => (prev.loading ? prev : { ...prev, loading: true }))
        }
      },
      { rootMargin: "160px 0px 0px 0px" }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [hasHidden, isLoadingOlder])

  // 骨架屏展示 → 真正把窗口往前挪一页
  useEffect(() => {
    if (!isLoadingOlder) return

    const timer = window.setTimeout(() => {
      setLazy((prev) => ({
        ...prev,
        windowStart: Math.max(0, prev.windowStart - LAZY_PAGE_SIZE),
        loading: false,
      }))
    }, LAZY_LOAD_DELAY)

    return () => window.clearTimeout(timer)
  }, [isLoadingOlder])

  return (
    <section className="flex h-full min-h-0 flex-col bg-background">
      <ChatHeader
        title={title}
        model={model}
        onModelChange={onModelChange}
        isDetailsCollapsed={isDetailsCollapsed}
        onToggleDetails={onToggleDetails}
        onOpenSidebar={onOpenSidebar}
        isSidebarCollapsed={isSidebarCollapsed}
        onToggleSidebar={onToggleSidebar}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-accent/30 to-transparent dark:from-accent/10" />

        <MessageScrollerProvider autoScroll>
          <MessageScroller className="relative">
            <MessageScrollerViewport>
              <MessageScrollerContent className="mx-auto w-full max-w-3xl gap-6 px-4 py-6 md:px-6 md:py-8">
                <Marker variant="separator">
                  <MarkerContent>今天</MarkerContent>
                </Marker>

                {hasHidden ? (
                  <div ref={loadMoreRef} className="flex flex-col gap-6">
                    {isLoadingOlder ? (
                      Array.from({ length: skeletonCount }).map((_, index) => (
                        <MessageSkeleton
                          key={`lazy-skeleton-${index}`}
                          align={index % 3 === 1 ? "end" : "start"}
                        />
                      ))
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setLazy((prev) =>
                            prev.loading ? prev : { ...prev, loading: true }
                          )
                        }
                        className="mx-auto rounded-full border border-dashed border-border bg-background px-3 py-1.5 text-[11px] text-muted-foreground transition-colors hover:border-ring hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      >
                        上滑加载更早的 {hiddenCount} 条消息
                      </button>
                    )}
                  </div>
                ) : null}

                {visibleMessages.map((message) => (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={message.id}
                    scrollAnchor={message.role === "user"}
                  >
                    <MessageBubble message={message} onAction={onSend} />
                  </MessageScrollerItem>
                ))}

                {showSuggestions ? (
                  <div className="flex max-w-[640px] animate-message-in flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => onSend(SHOWCASE_PROMPT)}
                      className="group/showcase flex w-full items-center gap-3 rounded-lg border border-dashed border-border bg-card px-3 py-2.5 text-left transition-colors hover:border-ring hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                        <Sparkles className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">
                          {SHOWCASE_ENTRY.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                          {SHOWCASE_ENTRY.hint}
                        </span>
                      </span>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover/showcase:translate-x-0.5" />
                    </button>

                    <div>
                      <p className="mb-2 text-[11px] text-muted-foreground">
                        你可以这样开始
                      </p>
                      <SuggestionList
                        items={suggestionPrompts}
                        onSelect={onSend}
                      />
                    </div>
                  </div>
                ) : null}

                <div className="h-1" />
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </div>

      <Composer
        value={draft}
        onChange={onDraftChange}
        onSend={() => onSend()}
        isStreaming={isStreaming}
        onStop={onStop}
        model={model}
        onModelChange={onModelChange}
        reasoningEffort={reasoningEffort}
        onReasoningEffortChange={onReasoningEffortChange}
        focusSignal={focusSignal}
      />
    </section>
  )
}
