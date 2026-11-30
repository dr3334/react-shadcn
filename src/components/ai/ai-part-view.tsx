import { Paperclip } from "lucide-react"

import {
  ChainOfThought,
  Checkpoint,
  Confirmation,
  Context,
  FileTree,
  InlineCitation,
  ModelSelector,
  Plan,
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  Queue,
  Reasoning,
  Sources,
  StackTrace,
  Subagent,
  SuggestionList,
  Task,
  Terminal,
  TestResults,
  Tool,
} from "@/components/ai/ai-elements"
import { Badge } from "@/components/ui/badge"
import type { AiPart } from "@/lib/ai-types"

export function AiPartView({ part }: { part: AiPart }) {
  switch (part.type) {
    case "text":
      return (
        <div className="rounded-2xl rounded-tl-md border bg-card px-4 py-3 text-sm leading-6 shadow-sm">
          <p className="whitespace-pre-wrap break-words">{part.text}</p>
        </div>
      )

    case "reasoning":
      return <Reasoning text={part.text} running={part.running} />

    case "chain-of-thought":
      return <ChainOfThought steps={part.steps} />

    case "plan":
      return <Plan items={part.items} />

    case "task":
      return <Task items={part.items} />

    case "tool":
      return (
        <Tool
          name={part.name}
          input={part.input}
          output={part.output}
          state={part.state}
        />
      )

    case "confirmation":
      return (
        <Confirmation
          title={part.title}
          description={part.description}
          command={part.command}
        />
      )

    case "terminal":
      return (
        <Terminal
          command={part.command}
          output={part.output}
          state={part.state}
        />
      )

    case "stack-trace":
      return <StackTrace error={part.error} frames={part.frames} />

    case "test-results":
      return <TestResults tests={part.tests} />

    case "subagent":
      return (
        <Subagent
          name={part.name}
          task={part.task}
          status={part.status}
          result={part.result}
        />
      )

    case "context":
      return <Context items={part.items} total={part.total} />

    case "sources":
      return <Sources items={part.items} />

    case "inline-citation":
      return <InlineCitation text={part.text} citations={part.citations} />

    case "file-tree":
      return <FileTree files={part.files} />

    case "queue":
      return <Queue groups={part.groups} />

    case "checkpoint":
      return (
        <Checkpoint
          title={part.title}
          description={part.description}
          time={part.time}
        />
      )

    case "suggestion":
      return <SuggestionList items={part.items} />

    case "model-selector":
      return (
        <ModelSelector selected={part.selected} options={part.options} />
      )

    case "prompt-input":
      return (
        <PromptInput>
          <PromptInputTextarea
            readOnly
            placeholder={part.placeholder}
            aria-label="Prompt Input 示例"
          />
          <div className="flex flex-wrap gap-1 px-2 pb-1">
            {part.attachments.map((attachment) => (
              <Badge
                key={attachment}
                variant="outline"
                className="gap-1 font-normal"
              >
                <Paperclip className="size-2.5" />
                {attachment}
              </Badge>
            ))}
          </div>
          <PromptInputToolbar>
            <span className="flex items-center gap-1 px-1 text-[10px] text-muted-foreground">
              <Paperclip className="size-3" />
              添加附件
            </span>
            <PromptInputSubmit disabled />
          </PromptInputToolbar>
        </PromptInput>
      )

    default:
      return null
  }
}
