---
name: panel-layout
description: 本项目三栏可折叠面板布局的约束与回归流程。当需要改动 App 主布局、新增/调整 Sidebar 或会话详情面板、排查折叠·拖拽·宽度不足导致的失效、或为新面板补 Playwright 用例时使用。
---

# panel-layout

主界面是**一个** `ResizablePanelGroup` + 3 个 `ResizablePanel` + 2 条
`ResizableHandle`：侧栏（左）· 对话（中，自适应）· 会话详情（右）。两侧可折叠，
中间永不折叠。禁止为同一块 UI 再套一层 group，也禁止用 `Sheet` 代替桌面面板
（窄屏 `<960px` 才允许退化成 Sheet）。

## 不可破坏的约定

1. **折叠不等于卸载。** panel 加 `collapsible` `collapsedSize={0}` 后仍保持挂载，
   用来保留搜索词、Tab 选择、滚动位置。必须同时给 `className="overflow-hidden"`，
   否则收起时内容会溢出可见区域。
2. **折叠状态只有一个来源：** `onResize={(size) => setCollapsed(size.inPixels === 0)}`。
   不要在按钮里另存一份 UI 状态，否则拖拽后按钮图标会与实际不符。
3. **按钮行为统一走 `panelRef`：** `panel.isCollapsed() ? panel.expand() : panel.collapse()`。
   窄屏无 panel 时才切 Sheet 的 open 状态。
4. **折叠阈值与最小宽度是两个概念：** `collapsedThreshold="24px"` 管拖拽吸附，
   `minSize` 管正常展开时的下限。改任一项都要重跑宽度参数化用例。
5. **快捷键只有一处注册：** `App.tsx` 里一个 `keydown` 监听处理 `⌘/Ctrl + B`（侧栏）
   与 `⌘/Ctrl + I`（详情），走同一个 `togglePanel`。不要在组件内重复绑定。

## 滚动链路

详情/侧栏内部滚动依赖完整的 `min-h-0` 链，任何一环缺失都会退化成整页滚动：

```
ResizablePanel → div.flex.h-full.min-h-0.flex-col
               → Tabs.flex-1.min-h-0 → ScrollArea.h-full
               → ScrollAreaViewport（实际滚动容器）
```

## 改动后的验证

```bash
npx tsc -b --force && npx oxlint && npm run build
npm run test:e2e            # e2e/panels.spec.ts，无头 Chromium
```

新面板至少要补三类用例：按钮/快捷键切换、拖拽越过阈值折叠、宽度参数化
（960/1000/1280/1440px 三栏同时展开）。具体清单见
`references/regression.md`，尺寸预算表见 `references/layout-spec.md`。

## 高频坑

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 按钮点了没反应 | 三栏最小宽度之和超过视口，`expand()` 被库拒绝 | 降 `minSize` 或提高断点，跑 960px 用例 |
| 收起后面板里内容露出来 | 缺少 `overflow-hidden` | 给 panel 加该 class |
| 拖拽后图标/aria 不同步 | 维护了第二份布尔状态 | 只信 `onResize` |
| 详情能滚但整页也滚 | `min-h-0` 链断在 Tabs 或 ScrollArea | 逐层补 `min-h-0` |
| 折叠再展开回到默认宽度 | 用了 `resize()` 而非 `expand()` | `expand()` 恢复最近尺寸 |
