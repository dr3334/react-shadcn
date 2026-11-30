import { useState } from "react"
import {
  Check,
  Copy,
  MoreHorizontal,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react"

import { AiPartView } from "@/components/ai/ai-part-view"
import { Message, MessageContent } from "@/components/ai/ai-elements"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { ChatMessage } from "@/components/chat/types"
import { cn } from "@/lib/utils"

type MessageBubbleProps = {
  message: ChatMessage
}

function TypingDots() {
  return (
    <span className="flex h-6 items-center gap-1" aria-label="Nova 正在输入">
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60"
          style={{ animationDelay: `${index * 120}ms` }}
        />
      ))}
    </span>
  )
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false)
  const isAssistant = message.role === "assistant"
  const isStreaming = message.status === "streaming"
  const hasParts = Boolean(message.parts?.length)
  const copyText = [
    message.content,
    ...(message.parts ?? [])
      .filter((part) => part.type === "text")
      .map((part) => part.text),
  ]
    .filter(Boolean)
    .join("\n\n")

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(copyText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  const actions = (
    <div
      className={cn(
        "mt-1 flex h-6 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100",
        !isAssistant && "justify-end"
      )}
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            className="size-6 text-muted-foreground hover:text-foreground"
            onClick={handleCopy}
            aria-label="复制消息"
          >
            {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{copied ? "已复制" : "复制"}</TooltipContent>
      </Tooltip>

      {isAssistant ? (
        <>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className="size-6 text-muted-foreground hover:text-foreground"
                aria-label="有帮助"
              >
                <ThumbsUp className="size-3" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>有帮助</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className="size-6 text-muted-foreground hover:text-foreground"
                aria-label="没帮助"
              >
                <ThumbsDown className="size-3" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>没帮助</TooltipContent>
          </Tooltip>
        </>
      ) : null}

      <Button
        variant="ghost"
        size="icon-sm"
        className="size-6 text-muted-foreground hover:text-foreground"
        aria-label="更多消息操作"
      >
        <MoreHorizontal className="size-3" />
      </Button>
    </div>
  )

  if (isAssistant) {
    return (
      <Message className="animate-message-in">
        <Avatar className="mt-0.5 size-8 shrink-0 border shadow-sm">
          <AvatarFallback className="bg-accent text-[11px] font-semibold text-accent-foreground">
            N
          </AvatarFallback>
        </Avatar>

        <MessageContent className="w-full">
          <div className="mb-1 flex items-center gap-2 text-[11px] text-muted-foreground">
            <span className="font-medium text-foreground/80">Nova</span>
            <span className="text-border">·</span>
            <span>{message.time}</span>
            {message.status === "stopped" ? (
              <Badge variant="outline" className="h-4 px-1.5 text-[10px]">
                已停止
              </Badge>
            ) : null}
          </div>

          <div className="space-y-3">
            {hasParts
              ? message.parts?.map((part, index) => (
                  <AiPartView
                    key={`${message.id}-${part.type}-${index}`}
                    part={part}
                  />
                ))
              : null}

            {message.content ? (
              <div className="rounded-2xl rounded-tl-md border bg-card px-4 py-3 text-sm leading-6 shadow-sm">
                <p className="whitespace-pre-wrap break-words">
                  {message.content}
                  {isStreaming ? (
                    <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-foreground/70 align-middle" />
                  ) : null}
                </p>
              </div>
            ) : !hasParts ? (
              <div className="rounded-2xl rounded-tl-md border bg-card px-4 py-3 text-sm leading-6 shadow-sm">
                <TypingDots />
              </div>
            ) : null}
          </div>

          {actions}
        </MessageContent>
      </Message>
    )
  }

  return (
    <Message align="end" className="animate-message-in">
      <MessageContent className="flex flex-col items-end">
        <div className="mb-1 flex items-center gap-2 text-[11px] text-muted-foreground">
          <span>{message.time}</span>
        </div>

        <div className="rounded-2xl rounded-tr-md bg-primary px-4 py-3 text-sm leading-6 text-primary-foreground shadow-sm">
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>

        {actions}
      </MessageContent>

      <Avatar className="mt-0.5 size-8 shrink-0 border shadow-sm">
        <AvatarFallback className="bg-secondary text-[11px] font-medium text-secondary-foreground">
          LY
        </AvatarFallback>
      </Avatar>
    </Message>
  )
}
