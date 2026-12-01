# 回归清单（Playwright / 无头 Chromium）

用例文件：`e2e/panels.spec.ts`；配置：`playwright.config.ts`（复用 5173 上已运行的 dev server）。
运行：`npm run test:e2e`。

## 选择器约定

改 UI 文案会连带改坏用例，动文案时同步搜索这些定位：

| 目标 | 定位方式 |
| --- | --- |
| 面板宽度 | `[data-panel]`，`nth(0/1/2)` |
| 分隔条 | `[data-panel-resize-handle-id], [data-separator]`，`nth(0/1)` |
| 侧栏开关 | `button[aria-label="收起侧栏" \| "展开侧栏"]` |
| 详情开关 | `button[aria-label="收起会话详情" \| "展开会话详情"]` |
| 面板内关闭键 | `button[aria-label="收起详情"]` |
| 移动端入口 | `button[aria-label="打开会话列表"]`、`role=dialog` |
| 滚动容器 | `[data-slot="scroll-area-viewport"]` |

## 必须覆盖的行为

1. 初始态：3 个 panel，详情宽度为 0，详情按钮 `aria-expanded="false"`。
2. 按钮展开/收起详情：宽度 ≥ `minSize`，`aria-expanded` 同步。
3. `⌘/Ctrl + I`、`⌘/Ctrl + B` 快捷键与按钮等价。
4. 面板内 `X` 关闭后按钮回到收起态。
5. 拖拽：右分隔条向右越过阈值 → 折叠；再向左 → 展开。
6. 拖拽：左分隔条向左越过 `collapsedThreshold` → 侧栏折叠，按钮可召回。
7. 折叠不卸载：先切到「设置」Tab，收起再展开后仍停在「设置」。
8. 详情内部可独立滚动，且 `document.scrollingElement.scrollTop` 保持 0。
9. 宽度参数化：`960 / 1000 / 1280 / 1440px` 三栏同时展开且各 ≥ 各自 `minSize`。
10. 窄屏 `900px`：`[data-panel]` 数量为 0，详情与侧栏均以 dialog 呈现。
11. 全程无 `console.error` / `pageerror`。

## 断言写法注意

- 宽度变化是异步的（含动画/布局重算），用 `expect.poll(...)` 而不是立即 `expect`。
- 视口高度 900px 时详情内容未必溢出，断言"能滚动"前先压低视口（如 `1440×560`），
  并先断言 `scrollHeight - clientHeight > 0`，否则会误判成 bug。
- 拖拽用 `mouse.down/move(steps: 16)/up`，位移要远大于 `collapsedThreshold`（24px）。
