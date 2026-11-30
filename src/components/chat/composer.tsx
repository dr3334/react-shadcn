import { useEffect, useRef } from "react"
import {
  ArrowUp,
  AtSign,
  Brain,
  Check,
  ChevronDown,
  Mic,
  Paperclip,
  Sparkles,
  Square,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  CHAT_MODELS,
  REASONING_EFFORTS,
  getChatModelName,
  getReasoningEffortName,
  type ChatModelId,
  type ReasoningEffortOption,
} from "@/lib/models"

type ComposerProps = {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  isStreaming: boolean
  onStop: () => void
  model: ChatModelId
  onModelChange: (model: ChatModelId) => void
  reasoningEffort: ReasoningEffortOption
  onReasoningEffortChange: (effort: ReasoningEffortOption) => void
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
  reasoningEffort,
  onReasoningEffortChange,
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

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSend()
  }

  return (
    <div className="shrink-0 border-t bg-background/85 px-3 pb-3 pt-3 backdrop-blur md:px-6 md:pb-4">
      <div className="mx-auto w-full max-w-3xl">
        <form onSubmit={handleSubmit}>
          <InputGroup className="h-auto flex-col items-stretch rounded-2xl border bg-card p-1 shadow-sm transition-shadow focus-within:shadow-md">
            <InputGroupTextarea
              ref={textareaRef}
              rows={1}
              value={value}
              onChange={(event) => onChange(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="给 Nova 发消息..."
              aria-label="消息输入框"
              className="max-h-40 min-h-[52px] px-2 py-3 text-sm leading-6"
            />

            <InputGroupAddon
              align="block-end"
              className="justify-between pb-1"
            >
              <div className="flex items-center gap-1">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <InputGroupButton
                      size="icon-sm"
                      variant="ghost"
                      className="text-muted-foreground"
                      aria-label="添加附件"
                    >
                      <Paperclip />
                    </InputGroupButton>
                  </TooltipTrigger>
                  <TooltipContent>添加附件</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <InputGroupButton
                      size="icon-sm"
                      variant="ghost"
                      className="text-muted-foreground"
                      aria-label="提及"
                    >
                      <AtSign />
                    </InputGroupButton>
                  </TooltipTrigger>
                  <TooltipContent>提及上下文</TooltipContent>
                </Tooltip>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <InputGroupButton
                      size="xs"
                      variant="ghost"
                      className="gap-1.5 text-[11px] text-muted-foreground"
                    >
                      <Sparkles className="size-3.5" />
                      {getChatModelName(model)}
                      <ChevronDown className="size-3" />
                    </InputGroupButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    side="top"
                    className="w-56"
                  >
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

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <InputGroupButton
                      size="xs"
                      variant="ghost"
                      className="gap-1.5 text-[11px] text-muted-foreground"
                      aria-label="思考强度"
                    >
                      <Brain className="size-3.5" />
                      {getReasoningEffortName(reasoningEffort)}
                      <ChevronDown className="size-3" />
                    </InputGroupButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    side="top"
                    className="w-56"
                  >
                    <DropdownMenuLabel>思考强度</DropdownMenuLabel>
                    {REASONING_EFFORTS.map((item) => (
                      <DropdownMenuItem
                        key={item.id}
                        onClick={() => onReasoningEffortChange(item.id)}
                      >
                        <span className="flex size-4 items-center justify-center">
                          {reasoningEffort === item.id ? (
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
                <Tooltip>
                  <TooltipTrigger asChild>
                    <InputGroupButton
                      type="button"
                      size="icon-sm"
                      variant="ghost"
                      className="text-muted-foreground"
                      aria-label="语音输入"
                    >
                      <Mic />
                    </InputGroupButton>
                  </TooltipTrigger>
                  <TooltipContent>语音输入</TooltipContent>
                </Tooltip>

                {isStreaming ? (
                  <InputGroupButton
                    type="button"
                    size="sm"
                    variant="secondary"
                    className="h-8 gap-1.5 px-3"
                    onClick={onStop}
                  >
                    <Square className="size-3 fill-current" />
                    停止
                  </InputGroupButton>
                ) : (
                  <InputGroupButton
                    type="submit"
                    size="icon-sm"
                    disabled={!value.trim()}
                    aria-label="发送消息"
                  >
                    <ArrowUp className="size-4" />
                  </InputGroupButton>
                )}
              </div>
            </InputGroupAddon>
          </InputGroup>
        </form>

        <p className="mt-2 text-center text-[10px] leading-4 text-muted-foreground">
          Nova 可能会出错，请核对重要信息。
          <span className="mx-1 text-border">·</span>
          Shift + Enter 换行
        </p>
      </div>
    </div>
  )
}
