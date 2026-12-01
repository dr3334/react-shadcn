# 布局规格与尺寸预算

定义位置：`src/App.tsx`（结构）、`src/components/chat/chat-header.tsx`（按钮）、
`src/components/ui/resizable.tsx`（基础组件封装）。

## 断点

| 宽度 | 行为 |
| --- | --- |
| `< 960px` | 不渲染 `ResizablePanelGroup`；侧栏 → 左侧 Sheet，详情 → 右侧 Sheet |
| `≥ 960px` | 三栏 group，两侧可折叠，中间自适应 |

断点由 Tailwind `min-[960px]:` 与 `useMediaQuery` 风格的 `isDesktop` 判定共同控制，
两者必须同步改。

## 面板参数

| 面板 | default | min | max | 折叠 |
| --- | --- | --- | --- | --- |
| Sidebar | `304px` | `264px` | `400px` | `collapsible` `collapsedSize={0}` `collapsedThreshold="24px"` |
| Chat | 自适应 | `360px` | — | 不折叠 |
| Details | `0`（默认收起） | `280px` | `480px` | 同上 |

## 预算

桌面最小宽度 = `264 + 360 + 280 + 2 × handle` ≈ **904px**，落在 960px 断点内留有余量。

- 该预算**减去详情**后约为 `264 + 360 = 624px`，所以 960px 下收起详情时中间区仍有充足空间。
- 历史上 `chat.minSize` 曾是 `480px`，导致 960–1064px 视口下点详情按钮无效（`expand()` 被库拒绝，
  表现为死按钮）。改任何一条 `minSize` 前先算这笔账。
- `expand()` 恢复的是"最近尺寸"而非 `defaultSize`；首次展开由库按比例分配，
  因此同一视口下详情宽度可能大于 `minSize`，属正常行为。

## 句柄

固定 2 条 `<ResizableHandle withHandle />`，索引 0 = 侧栏/Chat 之间，1 = Chat/详情之间。
测试里用 `[data-panel-resize-handle-id], [data-separator]` 定位，用 `nth()` 取。
