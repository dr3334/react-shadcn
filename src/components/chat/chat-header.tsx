import {
  Check,
  ChevronDown,
  Menu,
  MoreHorizontal,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Search,
  Share2,
  Sun,
  Trash2,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import { cn } from "@/lib/utils"

type ChatHeaderProps = {
  title: string
  model: ChatModelId
  onModelChange: (model: ChatModelId) => void
  isDetailsCollapsed: boolean
  onToggleDetails: () => void
  onOpenSidebar: () => void
  isSidebarCollapsed: boolean
  onToggleSidebar: () => void
  theme: "light" | "dark"
  onToggleTheme: () => void
}

export function ChatHeader({
  title,
  model,
  onModelChange,
  isDetailsCollapsed,
  onToggleDetails,
  onOpenSidebar,
  isSidebarCollapsed,
  onToggleSidebar,
  theme,
  onToggleTheme,
}: ChatHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b bg-background/80 px-3 backdrop-blur md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="ghost"
          size="icon-sm"
          className="min-[960px]:hidden"
          onClick={onOpenSidebar}
          aria-label="打开会话列表"
        >
          <Menu />
        </Button>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="hidden text-muted-foreground min-[960px]:inline-flex"
              onClick={onToggleSidebar}
              aria-label={isSidebarCollapsed ? "展开侧栏" : "收起侧栏"}
              aria-expanded={!isSidebarCollapsed}
            >
              {isSidebarCollapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            {isSidebarCollapsed ? "展开侧栏" : "收起侧栏"} · ⌘B
          </TooltipContent>
        </Tooltip>

        <div className="relative shrink-0">
          <Avatar className="size-9 border shadow-sm">
            <AvatarFallback className="bg-accent text-accent-foreground">
              <span className="text-sm font-semibold">N</span>
            </AvatarFallback>
          </Avatar>
          <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-background bg-emerald-500" />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h1 className="truncate text-sm font-semibold tracking-tight">
              {title}
            </h1>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="hidden items-center gap-1 rounded-md bg-accent px-1.5 py-0.5 text-[10px] font-medium text-accent-foreground transition-colors hover:bg-accent/80 sm:inline-flex"
                >
                  {getChatModelName(model)}
                  <ChevronDown className="size-2.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>切换模型</DropdownMenuLabel>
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
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled>
                  模型设置（即将上线）
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <p className="text-[11px] text-muted-foreground">
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              在线
            </span>
            <span className="mx-1 text-border">·</span>
            通常即时回复
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="hidden text-muted-foreground sm:inline-flex"
              aria-label="搜索消息"
            >
              <Search />
            </Button>
          </TooltipTrigger>
          <TooltipContent>搜索消息</TooltipContent>
        </Tooltip>

        <Button
          variant="outline"
          size="sm"
          className="hidden h-8 gap-1.5 rounded-lg md:inline-flex"
        >
          <Share2 className="size-3.5" />
          分享
        </Button>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground"
              onClick={onToggleTheme}
              aria-label="切换主题"
            >
              {theme === "dark" ? <Sun /> : <Moon />}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            {theme === "dark" ? "切换到浅色" : "切换到深色"}
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className={cn(
                "text-muted-foreground",
                !isDetailsCollapsed && "bg-accent text-accent-foreground"
              )}
              onClick={onToggleDetails}
              aria-label={isDetailsCollapsed ? "展开会话详情" : "收起会话详情"}
              aria-expanded={!isDetailsCollapsed}
            >
              {isDetailsCollapsed ? <PanelRightOpen /> : <PanelRightClose />}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            {isDetailsCollapsed ? "展开会话详情" : "收起会话详情"} · ⌘I
          </TooltipContent>
        </Tooltip>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground"
              aria-label="更多操作"
            >
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>重命名对话</DropdownMenuItem>
            <DropdownMenuItem>导出为 Markdown</DropdownMenuItem>
            <DropdownMenuItem>清空消息</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <Trash2 />
              删除对话
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
