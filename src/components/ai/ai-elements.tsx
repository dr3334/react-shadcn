import * as React from "react"
import {
  AlertTriangle,
  ArrowUp,
  Bot,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock3,
  ExternalLink,
  FileCode2,
  FilePlus2,
  FileX2,
  GitBranch,
  ListChecks,
  Loader2,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  TestTube2,
  Wrench,
  X,
  XCircle,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Textarea } from "@/components/ui/textarea"
import type { TaskStatus } from "@/lib/ai-types"
import { cn } from "@/lib/utils"

type IconComponent = React.ComponentType<{ className?: string }>

function Surface({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-card p-3 text-sm shadow-sm",
        className
      )}
    >
      {children}
    </div>
  )
}

function SurfaceHeader({
  icon: Icon,
  title,
  meta,
  status,
}: {
  icon: IconComponent
  title: string
  meta?: string
  status?: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <Icon className="size-3.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-medium">{title}</p>
        {meta ? (
          <p className="truncate text-[10px] text-muted-foreground">{meta}</p>
        ) : null}
      </div>
      {status}
    </div>
  )
}

function CodeSample({
  label,
  code,
  tone = "default",
}: {
  label: string
  code: string
  tone?: "default" | "error"
}) {
  return (
    <div>
      <p className="mb-1 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </p>
      <pre
        className={cn(
          "max-h-48 overflow-auto rounded-lg border p-2 font-mono text-[11px] leading-5",
          tone === "error"
            ? "border-destructive/30 bg-destructive/5 text-destructive"
            : "bg-muted/50"
        )}
      >
        {code}
      </pre>
    </div>
  )
}

function statusIcon(status: TaskStatus) {
  switch (status) {
    case "done":
      return <CheckCircle2 className="size-3.5 text-emerald-600" />
    case "running":
      return <Loader2 className="size-3.5 animate-spin text-amber-600" />
    case "error":
      return <XCircle className="size-3.5 text-destructive" />
    default:
      return <Circle className="size-3.5 text-muted-foreground/50" />
  }
}

function StepList({
  items,
}: {
  items: { title: string; status: TaskStatus }[]
}) {
  return (
    <div className="space-y-1.5">
      {items.map((item) => (
        <div key={item.title} className="flex items-center gap-2">
          {statusIcon(item.status)}
          <span
            className={cn(
              "text-xs",
              item.status === "done" && "text-muted-foreground line-through"
            )}
          >
            {item.title}
          </span>
        </div>
      ))}
    </div>
  )
}

export function Chat({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="log"
      aria-live="polite"
      aria-label="对话内容"
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function Message({
  children,
  align = "start",
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  align?: "start" | "end"
}) {
  return (
    <article
      className={cn(
        "group flex gap-3",
        align === "end" && "justify-end",
        className
      )}
      {...props}
    >
      {children}
    </article>
  )
}

export function MessageContent({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("min-w-0 max-w-[min(82%,680px)]", className)}>
      {children}
    </div>
  )
}

export function PromptInput({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border bg-background p-2 shadow-sm",
        className
      )}
    >
      {children}
    </div>
  )
}

export function PromptInputTextarea(
  props: React.ComponentProps<typeof Textarea>
) {
  return (
    <Textarea
      {...props}
      className={cn(
        "min-h-14 resize-none border-0 bg-transparent px-2 py-3 text-sm shadow-none focus-visible:ring-0",
        props.className
      )}
    />
  )
}

export function PromptInputToolbar({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex items-center justify-between gap-2 px-1 pb-1", className)}>
      {children}
    </div>
  )
}

export function PromptInputSubmit({
  children,
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      size="icon"
      className={cn("size-8 rounded-lg", className)}
      {...props}
    >
      {children ?? <ArrowUp className="size-4" />}
    </Button>
  )
}

export function Suggestion({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode
  onClick?: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border bg-background px-3 py-1.5 text-left text-[11px] font-medium text-muted-foreground transition-colors hover:border-ring/40 hover:bg-accent hover:text-accent-foreground",
        className
      )}
    >
      {children}
    </button>
  )
}

export function SuggestionList({
  items,
  onSelect,
  className,
}: {
  items: string[]
  onSelect?: (item: string) => void
  className?: string
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <Suggestion key={item} onClick={() => onSelect?.(item)}>
          {item}
        </Suggestion>
      ))}
    </div>
  )
}

export function ModelSelector({
  selected,
  options,
  onSelect,
  className,
}: {
  selected: string
  options: { name: string; description?: string }[]
  onSelect?: (name: string) => void
  className?: string
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            "flex h-8 items-center gap-1.5 rounded-md border bg-background px-2.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
            className
          )}
        >
          <Sparkles className="size-3.5" />
          {selected}
          <ChevronDown className="size-3" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel>选择模型</DropdownMenuLabel>
        {options.map((option) => (
          <DropdownMenuItem
            key={option.name}
            onClick={() => onSelect?.(option.name)}
          >
            <span className="flex size-4 items-center justify-center">
              {selected === option.name ? (
                <Check className="size-3.5" />
              ) : null}
            </span>
            <span className="flex flex-col">
              <span>{option.name}</span>
              {option.description ? (
                <span className="text-[10px] text-muted-foreground">
                  {option.description}
                </span>
              ) : null}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Reasoning({
  text,
  running,
  className,
}: {
  text: string
  running?: boolean
  className?: string
}) {
  const [open, setOpen] = React.useState(running ?? false)

  return (
    <Surface className={cn("bg-muted/30", className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center gap-2 text-left"
      >
        {running ? (
          <Loader2 className="size-3.5 animate-spin text-muted-foreground" />
        ) : (
          <CheckCircle2 className="size-3.5 text-emerald-600" />
        )}
        <span className="text-xs font-medium">
          {running ? "Thinking..." : "Thought for 3s"}
        </span>
        <ChevronDown
          className={cn(
            "ml-auto size-3.5 text-muted-foreground transition-transform",
            open && "rotate-180"
          )}
        />
      </button>
      {open ? (
        <p className="mt-2 whitespace-pre-wrap border-t pt-2 text-xs leading-5 text-muted-foreground">
          {text}
        </p>
      ) : null}
    </Surface>
  )
}

export function ChainOfThought({
  steps,
  className,
}: {
  steps: { title: string; detail: string }[]
  className?: string
}) {
  const [open, setOpen] = React.useState(true)

  return (
    <Surface className={className}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center gap-2 text-left"
      >
        <ListChecks className="size-3.5 text-muted-foreground" />
        <span className="text-xs font-medium">{steps.length} steps</span>
        <ChevronDown
          className={cn(
            "ml-auto size-3.5 text-muted-foreground transition-transform",
            open && "rotate-180"
          )}
        />
      </button>
      {open ? (
        <ol className="mt-2 space-y-2 border-t pt-2">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-2">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-medium text-muted-foreground">
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium">{step.title}</p>
                <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
    </Surface>
  )
}

export function Plan({
  items,
  className,
}: {
  items: { title: string; status: TaskStatus }[]
  className?: string
}) {
  const done = items.filter((item) => item.status === "done").length

  return (
    <Surface className={className}>
      <SurfaceHeader
        icon={ListChecks}
        title="Plan"
        meta={`${done}/${items.length} completed`}
      />
      <div className="mt-2 border-t pt-2">
        <StepList items={items} />
      </div>
    </Surface>
  )
}

export function Task({
  items,
  className,
}: {
  items: { title: string; status: TaskStatus }[]
  className?: string
}) {
  return (
    <Surface className={className}>
      <SurfaceHeader
        icon={CheckCircle2}
        title="Task"
        meta="按执行顺序记录"
      />
      <div className="mt-2 border-t pt-2">
        <StepList items={items} />
      </div>
    </Surface>
  )
}

export function Tool({
  name,
  input,
  output,
  state,
  className,
}: {
  name: string
  input: string
  output?: string
  state: "running" | "done" | "error"
  className?: string
}) {
  return (
    <Surface className={className}>
      <SurfaceHeader
        icon={Wrench}
        title={`Tool · ${name}`}
        status={
          <Badge
            variant={
              state === "error"
                ? "destructive"
                : state === "running"
                  ? "secondary"
                  : "subtle"
            }
          >
            {state}
          </Badge>
        }
      />
      <div className="mt-2 space-y-2">
        <CodeSample label="Input" code={input} />
        {output ? (
          <CodeSample
            label="Output"
            code={output}
            tone={state === "error" ? "error" : "default"}
          />
        ) : null}
      </div>
    </Surface>
  )
}

export function Confirmation({
  title,
  description,
  command,
  className,
}: {
  title: string
  description: string
  command: string
  className?: string
}) {
  const [decision, setDecision] = React.useState<
    "pending" | "approved" | "rejected"
  >("pending")

  return (
    <Surface
      className={cn("border-amber-500/40 bg-amber-500/5", className)}
    >
      <SurfaceHeader
        icon={ShieldCheck}
        title={title}
        status={<Badge variant="outline">需要确认</Badge>}
      />
      <p className="mt-2 text-xs leading-5 text-muted-foreground">
        {description}
      </p>
      <pre className="mt-2 overflow-auto rounded-lg border border-amber-500/20 bg-background/70 p-2 font-mono text-[11px]">
        {command}
      </pre>
      {decision === "pending" ? (
        <div className="mt-3 flex gap-2">
          <Button size="sm" onClick={() => setDecision("approved")}>
            <Check className="size-3.5" />
            批准
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setDecision("rejected")}
          >
            <X className="size-3.5" />
            拒绝
          </Button>
        </div>
      ) : (
        <Badge
          variant={decision === "approved" ? "subtle" : "destructive"}
          className="mt-3"
        >
          {decision === "approved" ? "已批准" : "已拒绝"}
        </Badge>
      )}
    </Surface>
  )
}

export function Terminal({
  command,
  output,
  state = "done",
  className,
}: {
  command: string
  output: string
  state?: "done" | "error"
  className?: string
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-sm",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-zinc-800 px-3 py-2">
        <SquareTerminal className="size-3.5 text-zinc-400" />
        <span className="truncate font-mono text-[11px] text-zinc-300">
          {command}
        </span>
        <Badge
          variant={state === "error" ? "destructive" : "secondary"}
          className="ml-auto h-4 px-1.5 text-[9px]"
        >
          {state}
        </Badge>
      </div>
      <pre className="max-h-56 overflow-auto p-3 font-mono text-[11px] leading-5 text-zinc-300">
        {output}
      </pre>
    </div>
  )
}

export function StackTrace({
  error,
  frames,
  className,
}: {
  error: string
  frames: { file: string; line: number; fn: string }[]
  className?: string
}) {
  return (
    <Surface
      className={cn("border-destructive/30 bg-destructive/[0.03]", className)}
    >
      <SurfaceHeader
        icon={AlertTriangle}
        title="Stack Trace"
        status={<Badge variant="destructive">error</Badge>}
      />
      <p className="mt-2 font-mono text-[11px] leading-5 text-destructive">
        {error}
      </p>
      <div className="mt-2 space-y-1 border-t border-destructive/20 pt-2">
        {frames.map((frame) => (
          <p
            key={`${frame.file}-${frame.line}`}
            className="font-mono text-[10px] leading-5 text-muted-foreground"
          >
            at {frame.fn} ({frame.file}:{frame.line})
          </p>
        ))}
      </div>
    </Surface>
  )
}

export function TestResults({
  tests,
  className,
}: {
  tests: { name: string; status: "passed" | "failed" }[]
  className?: string
}) {
  const passed = tests.filter((test) => test.status === "passed").length

  return (
    <Surface className={className}>
      <SurfaceHeader
        icon={TestTube2}
        title="Test Results"
        meta={`${passed}/${tests.length} passed`}
        status={
          <Badge variant={passed === tests.length ? "subtle" : "destructive"}>
            {tests.length - passed} failed
          </Badge>
        }
      />
      <div className="mt-2 space-y-1.5 border-t pt-2">
        {tests.map((test) => (
          <div key={test.name} className="flex items-center gap-2">
            {test.status === "passed" ? (
              <CheckCircle2 className="size-3.5 text-emerald-600" />
            ) : (
              <XCircle className="size-3.5 text-destructive" />
            )}
            <span className="text-xs">{test.name}</span>
            <span className="ml-auto text-[10px] text-muted-foreground">
              {test.status}
            </span>
          </div>
        ))}
      </div>
    </Surface>
  )
}

export function Subagent({
  name,
  task,
  status,
  result,
  className,
}: {
  name: string
  task: string
  status: "running" | "done"
  result?: string
  className?: string
}) {
  return (
    <Surface className={className}>
      <SurfaceHeader
        icon={Bot}
        title={name}
        meta={task}
        status={
          <Badge variant={status === "running" ? "secondary" : "subtle"}>
            {status}
          </Badge>
        }
      />
      {result ? (
        <div className="mt-2 rounded-lg bg-muted/60 p-2 text-[11px] leading-5 text-muted-foreground">
          {result}
        </div>
      ) : null}
    </Surface>
  )
}

export function Context({
  items,
  total,
  className,
}: {
  items: { label: string; tokens: number }[]
  total: number
  className?: string
}) {
  const used = items.reduce((sum, item) => sum + item.tokens, 0)
  const percent = Math.min(100, Math.round((used / total) * 100))

  return (
    <Surface className={className}>
      <SurfaceHeader
        icon={Brain}
        title="Context"
        meta={`${used.toLocaleString()} / ${total.toLocaleString()} tokens`}
        status={<Badge variant="outline">{percent}%</Badge>}
      />
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="mt-2 space-y-1">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between text-[10px] text-muted-foreground"
          >
            <span>{item.label}</span>
            <span>{item.tokens.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </Surface>
  )
}

export function Sources({
  items,
  className,
}: {
  items: { title: string; url: string; description?: string }[]
  className?: string
}) {
  return (
    <Surface className={className}>
      <SurfaceHeader
        icon={ExternalLink}
        title="Sources"
        meta={`${items.length} 条来源`}
      />
      <div className="mt-2 space-y-2 border-t pt-2">
        {items.map((item) => (
          <a
            key={item.url}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="group block rounded-lg border border-transparent px-2 py-1.5 transition-colors hover:border-border hover:bg-muted/50"
          >
            <span className="flex items-center gap-1.5 text-xs font-medium">
              {item.title}
              <ExternalLink className="size-3 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </span>
            {item.description ? (
              <span className="mt-0.5 block text-[10px] text-muted-foreground">
                {item.description}
              </span>
            ) : null}
          </a>
        ))}
      </div>
    </Surface>
  )
}

export function InlineCitation({
  text,
  citations,
  className,
}: {
  text: string
  citations: { label: string; source: string }[]
  className?: string
}) {
  return (
    <Surface className={className}>
      <p className="text-sm leading-6">
        {text}
        {citations.map((citation) => (
          <button
            key={citation.label}
            type="button"
            title={citation.source}
            className="mx-0.5 inline-flex size-4 items-center justify-center rounded bg-accent align-super text-[9px] font-medium text-accent-foreground"
          >
            {citation.label}
          </button>
        ))}
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5 border-t pt-2">
        {citations.map((citation) => (
          <Badge key={citation.label} variant="outline" className="font-normal">
            [{citation.label}] {citation.source}
          </Badge>
        ))}
      </div>
    </Surface>
  )
}

export function FileTree({
  files,
  className,
}: {
  files: {
    path: string
    status: "added" | "modified" | "deleted"
  }[]
  className?: string
}) {
  const iconFor = {
    added: FilePlus2,
    modified: FileCode2,
    deleted: FileX2,
  }

  return (
    <Surface className={className}>
      <SurfaceHeader
        icon={FileCode2}
        title="File Tree"
        meta={`${files.length} files changed`}
      />
      <div className="mt-2 space-y-1 border-t pt-2 font-mono text-[11px]">
        {files.map((file) => {
          const Icon = iconFor[file.status]
          return (
            <div key={file.path} className="flex items-center gap-2">
              <Icon
                className={cn(
                  "size-3.5",
                  file.status === "added" && "text-emerald-600",
                  file.status === "modified" && "text-amber-600",
                  file.status === "deleted" && "text-destructive"
                )}
              />
              <span className="truncate">{file.path}</span>
              <span className="ml-auto text-[9px] uppercase tracking-wide text-muted-foreground">
                {file.status}
              </span>
            </div>
          )
        })}
      </div>
    </Surface>
  )
}

export function Queue({
  groups,
  className,
}: {
  groups: {
    title: string
    items: { title: string; status: TaskStatus }[]
  }[]
  className?: string
}) {
  return (
    <Surface className={className}>
      <SurfaceHeader
        icon={ListChecks}
        title="Queue"
        meta="等待中与已完成"
      />
      <div className="mt-2 grid gap-3 border-t pt-2 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {group.title}
            </p>
            <div className="space-y-1.5">
              {group.items.map((item) => (
                <div key={item.title} className="flex items-center gap-2">
                  {statusIcon(item.status)}
                  <span className="text-xs">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Surface>
  )
}

export function Checkpoint({
  title,
  description,
  time,
  className,
}: {
  title: string
  description: string
  time: string
  className?: string
}) {
  return (
    <Surface className={className}>
      <div className="flex gap-3">
        <div className="flex flex-col items-center">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <GitBranch className="size-3.5" />
          </span>
          <span className="mt-1 h-full min-h-6 w-px bg-border" />
        </div>
        <div className="min-w-0 flex-1 pb-1">
          <div className="flex items-start gap-2">
            <p className="text-xs font-medium">{title}</p>
            <Badge variant="outline" className="ml-auto h-4 shrink-0 px-1.5 text-[9px]">
              <Clock3 className="mr-1 size-2.5" />
              {time}
            </Badge>
          </div>
          <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
    </Surface>
  )
}
