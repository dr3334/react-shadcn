import { useMemo, useState } from "react"
import {
  ChevronsUpDown,
  CreditCard,
  LogOut,
  MessageSquare,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Sparkles,
  User,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { conversationGroups } from "@/components/chat/data"
import { cn } from "@/lib/utils"

type SidebarProps = {
  activeId: string
  onSelect: (id: string) => void
  onNewChat: () => void
  mobile?: boolean
}

export function Sidebar({ activeId, onSelect, onNewChat, mobile }: SidebarProps) {
  const [query, setQuery] = useState("")

  const filteredGroups = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    if (!keyword) return conversationGroups

    return conversationGroups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.title.toLowerCase().includes(keyword) ||
            item.preview.toLowerCase().includes(keyword)
        ),
      }))
      .filter((group) => group.items.length > 0)
  }, [query])

  return (
    <aside className="flex h-full min-h-0 flex-col bg-sidebar text-sidebar-foreground">
      <div
        className={cn(
          "flex items-center gap-3 px-4 pb-4 pt-5",
          mobile && "pr-12"
        )}
      >
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
          <Sparkles className="size-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold tracking-tight">Nova</p>
          <p className="truncate text-[11px] text-muted-foreground">
            AI 组件演示 · 21 场景
          </p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground"
              aria-label="工作区菜单"
            >
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>设计工作区</DropdownMenuLabel>
            <DropdownMenuItem>
              <User />
              邀请成员
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings />
              工作区设置
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <LogOut />
              离开工作区
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="space-y-3 px-3">
        <Button
          className="h-10 w-full justify-between rounded-xl px-3 shadow-sm"
          onClick={onNewChat}
        >
          <span className="flex items-center gap-2">
            <Plus className="size-4" />
            新建对话
          </span>
          <kbd className="rounded border border-primary-foreground/15 bg-primary-foreground/10 px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground/70">
            ⌘ K
          </kbd>
        </Button>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索对话..."
            aria-label="搜索对话"
            className="h-9 rounded-lg border-transparent bg-background/60 pl-8 text-xs shadow-none focus-visible:bg-background"
          />
        </div>

        <p className="px-1 text-[10px] leading-4 text-muted-foreground">
          点击场景填入提示词，发送后自动分类展示组件。
        </p>
      </div>

      <div className="mt-4 min-h-0 flex-1 overflow-y-auto px-2 pb-3 chat-scrollbar">
        {filteredGroups.length > 0 ? (
          <div className="space-y-4">
            {filteredGroups.map((group) => (
              <div key={group.label}>
                <div className="flex items-center justify-between px-3 pb-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
                    {group.label}
                  </p>
                  <span className="text-[10px] text-muted-foreground/60">
                    {group.items.length}
                  </span>
                </div>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const active = item.id === activeId

                    return (
                      <Card
                        key={item.id}
                        data-active={active}
                        className={cn(
                          "group gap-0 overflow-hidden rounded-lg border-transparent bg-transparent py-0 shadow-none transition-colors",
                          active
                            ? "border-border bg-accent text-accent-foreground"
                            : "hover:bg-accent/60"
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => onSelect(item.id)}
                          className="flex w-full items-start gap-3 px-3 py-2.5 text-left outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                          <div
                            className={cn(
                              "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border",
                              active
                                ? "border-accent-foreground/10 bg-background/70"
                                : "border-border/60 bg-background/50"
                            )}
                          >
                            <MessageSquare className="size-3.5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline gap-2">
                              <p className="truncate text-[13px] font-medium">
                                {item.title}
                              </p>
                              <span className="ml-auto shrink-0 text-[10px] text-muted-foreground">
                                {item.time}
                              </span>
                            </div>
                            <p className="mt-0.5 truncate text-[11px] leading-4 text-muted-foreground">
                              {item.preview}
                            </p>
                          </div>
                          {item.unread ? (
                            <Badge className="mt-1 h-4 min-w-4 justify-center rounded-full px-1 text-[10px]">
                              {item.unread}
                            </Badge>
                          ) : null}
                        </button>
                      </Card>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted">
              <Search className="size-4 text-muted-foreground" />
            </div>
            <p className="text-xs font-medium">没有找到对话</p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              换一个关键词试试
            </p>
          </div>
        )}
      </div>

      <div className="border-t p-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-accent/60"
            >
              <Avatar className="size-8 ring-2 ring-background">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  LY
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium">Lin Yu</p>
                <p className="truncate text-[10px] text-muted-foreground">
                  lin@nova.design
                </p>
              </div>
              <ChevronsUpDown className="size-3.5 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="top" className="w-56">
            <DropdownMenuLabel>我的账户</DropdownMenuLabel>
            <DropdownMenuItem>
              <User />
              个人资料
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CreditCard />
              套餐与账单
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings />
              偏好设置
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <LogOut />
              退出登录
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  )
}
