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
import { SHOWCASE_ENTRY, SHOWCASE_PROMPT } from "@/lib/ai-scenarios"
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

        <MessageScrollerProvider autoScroll>
          <MessageScroller className="relative">
            <MessageScrollerViewport>
              <MessageScrollerContent className="mx-auto w-full max-w-3xl gap-6 px-4 py-6 md:px-6 md:py-8">
                <Marker variant="separator">
                  <MarkerContent>今天</MarkerContent>
                </Marker>

                {messages.map((message) => (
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
        focusSignal={focusSignal}
      />
    </section>
  )
}
