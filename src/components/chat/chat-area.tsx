import { useEffect, useRef } from "react"

import { Chat, SuggestionList } from "@/components/ai/ai-elements"
import { ChatHeader } from "@/components/chat/chat-header"
import { Composer } from "@/components/chat/composer"
import { MessageBubble } from "@/components/chat/message-bubble"
import { suggestionPrompts } from "@/components/chat/data"
import type { ChatMessage } from "@/components/chat/types"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { ChatModelId } from "@/lib/models"

type ChatAreaProps = {
  messages: ChatMessage[]
  title: string
  model: ChatModelId
  onModelChange: (model: ChatModelId) => void
  draft: string
  onDraftChange: (value: string) => void
  onSend: (content?: string) => void
  isStreaming: boolean
  onStop: () => void
  focusSignal: number
  isDetailsOpen: boolean
  onOpenDetails: () => void
  onOpenSidebar: () => void
  theme: "light" | "dark"
  onToggleTheme: () => void
}

export function ChatArea({
  messages,
  title,
  model,
  onModelChange,
  draft,
  onDraftChange,
  onSend,
  isStreaming,
  onStop,
  focusSignal,
  isDetailsOpen,
  onOpenDetails,
  onOpenSidebar,
  theme,
  onToggleTheme,
}: ChatAreaProps) {
  const viewportRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const timer = window.setTimeout(() => {
      viewport.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" })
    }, 40)

    return () => window.clearTimeout(timer)
  }, [messages])

  const showSuggestions = messages.length <= 1 && !isStreaming

  return (
    <section className="flex h-full min-h-0 flex-col bg-background">
      <ChatHeader
        title={title}
        model={model}
        onModelChange={onModelChange}
        isDetailsOpen={isDetailsOpen}
        onOpenDetails={onOpenDetails}
        onOpenSidebar={onOpenSidebar}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-accent/30 to-transparent dark:from-accent/10" />

        <ScrollArea viewportRef={viewportRef} className="relative h-full">
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 md:px-6 md:py-8">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-border" />
              <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                今天
              </span>
              <span className="h-px w-12 bg-border" />
            </div>

            <Chat>
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
            </Chat>

            {showSuggestions ? (
              <div className="ml-11 max-w-[640px] animate-message-in">
                <p className="mb-2 text-[11px] text-muted-foreground">
                  你可以这样开始
                </p>
                <SuggestionList
                  items={suggestionPrompts}
                  onSelect={onSend}
                />
              </div>
            ) : null}

            <div className="h-1" />
          </div>
        </ScrollArea>
      </div>

      <Composer
        value={draft}
        onChange={onDraftChange}
        onSend={() => onSend()}
        isStreaming={isStreaming}
        onStop={onStop}
        model={model}
        onModelChange={onModelChange}
        focusSignal={focusSignal}
      />
    </section>
  )
}
