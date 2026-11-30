import { useEffect, useRef } from "react"
import {
  ArrowUp,
  AtSign,
  Check,
  ChevronDown,
  Paperclip,
  Sparkles,
  Square,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  CHAT_MODELS,
  getChatModelName,
  type ChatModelId,
} from "@/lib/models"

type ComposerProps = {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  isStreaming: boolean
  onStop: () => void
  model: ChatModelId
  onModelChange: (model: ChatModelId) => void
  focusSignal: number
}

export function Composer({
  value,
  onChange,
  onSend,
  isStreaming,
  onStop,
  model,
  onModelChange,
  focusSignal,
}: ComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const element = textareaRef.current
    if (!element) return

    element.style.height = "0px"
    element.style.height = `${Math.min(element.scrollHeight, 160)}px`
  }, [value])

  useEffect(() => {
    if (focusSignal === 0) return

    const timer = window.setTimeout(() => {
      textareaRef.current?.focus()
    }, 60)

    return () => window.clearTimeout(timer)
  }, [focusSignal])

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault()
      onSend()
    }
  }

  return (
    <div className="shrink-0 border-t bg-background/85 px-3 pb-3 pt-3 backdrop-blur md:px-6 md:pb-4">
      <div className="mx-auto w-full max-w-3xl">
        <div className="rounded-2xl border bg-card p-2 shadow-sm transition-shadow focus-within:shadow-md focus-within:ring-1 focus-within:ring-ring">
          <Textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="给 Nova 发消息..."
            aria-label="消息输入框"
            className="max-h-40 min-h-[52px] resize-none border-0 bg-transparent px-2 py-3 text-sm leading-6 shadow-none focus-visible:ring-0"
          />

          <div className="flex items-center justify-between gap-2 px-1 pb-1">
            <div className="flex items-center gap-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="text-muted-foreground"
                    aria-label="添加附件"
                  >
                    <Paperclip />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>添加附件</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="text-muted-foreground"
                    aria-label="提及"
                  >
                    <AtSign />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>提及上下文</TooltipContent>
              </Tooltip>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="ml-1 flex h-7 items-center gap-1.5 rounded-md px-2 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <Sparkles className="size-3.5" />
                    {getChatModelName(model)}
                    <ChevronDown className="size-3" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" side="top" className="w-56">
                  <DropdownMenuLabel>当前模型</DropdownMenuLabel>
                  {CHAT_MODELS.map((item) => (
                    <DropdownMenuItem
                      key={item.id}
                      onClick={() => onModelChange(item.id)}
                    >
                      <span className="flex size-4 items-center justify-center">
                        {model === item.id ? (
                          <Check className="size-3.5" />
                        ) : null}
                      </span>
                      <span className="flex flex-col">
                        <span>{item.name}</span>
                        <span className="text-[10px] text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden text-[10px] text-muted-foreground sm:inline">
                Enter 发送
              </span>

              {isStreaming ? (
                <Button
                  variant="secondary"
                  size="sm"
                  className="h-8 gap-1.5 rounded-lg"
                  onClick={onStop}
                >
                  <Square className="size-3 fill-current" />
                  停止
                </Button>
              ) : (
                <Button
                  size="icon"
                  className="size-8 rounded-lg"
                  disabled={!value.trim()}
                  onClick={onSend}
                  aria-label="发送消息"
                >
                  <ArrowUp className="size-4" />
                </Button>
              )}
            </div>
          </div>
        </div>

        <p className="mt-2 text-center text-[10px] leading-4 text-muted-foreground">
          Nova 可能会出错，请核对重要信息。
          <span className="mx-1 text-border">·</span>
          Shift + Enter 换行
        </p>
      </div>
    </div>
  )
}
