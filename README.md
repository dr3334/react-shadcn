# NovaKit

会话式界面工作台：**事件流驱动对话，描述语言驱动界面，交互逻辑留在组件内部**。

三件事各占一层，互不耦合：

| 层 | 输入 | 输出 |
|---|---|---|
| 协议层 | AG-UI 事件流（SSE） | `StreamEvent`（文本 + parts + 增量补丁） |
| 描述层 | A2UI 消息 / OpenUI Lang / 本地配置 | 同一个 `Surface` 中间表示 |
| 渲染层 | `AiPart` | React 组件（含可交互数学块） |

换模型只动协议层，换协议只动描述层，加组件只改一条清单。

## 快速开始

```bash
npm install
npm run dev
```

默认走内置 mock，克隆下来不需要任何后端或密钥。

### 四档数据源

按「离真实有多远」排，输出类型完全相同，所以组件不用改：

| 档位 | 怎么开 | 需要什么 |
|---|---|---|
| mock | 默认 | 无 |
| 轨迹回放 | `/?agui=trace&trace=/traces/plan.jsonl` | `npm run agui:traces` 生成的静态文件 |
| AG-UI SSE | `/?agui=sse&url=/agui/agent` | `npm run agui:server` |
| OpenAI 兼容 | `.env.local` 配 `VITE_LLM_BASE_URL` / `VITE_LLM_API_KEY` / `VITE_LLM_MODEL` | 外部 API |

地址栏参数优先于 `.env`，且 `?agui=off` 可强制回到 mock 做对比 —— 切数据源不该需要重启 dev server，带参数的链接也方便贴给别人或写进 e2e。

### 数据流

```
provider（四档之一）
  └─ StreamEvent { content, parts, part-patch }
       └─ App.tsx            按 key 原地 upsert
            └─ MessageBubble → AiPartView
                                  ├─ Markdown / 代码块
                                  ├─ SurfaceView   ← A2UI / OpenUI / 配置
                                  └─ MathBlockView ← 拖拽 + 判定闭环
```

## 关键组件

### 渲染主干

| 文件 | 职责 |
|---|---|
| `src/lib/ai-types.ts` | `AiPart` 联合类型。全链路唯一契约：新增一种块 = 加一个成员 |
| `src/components/ai/ai-part-view.tsx` | `type` → 组件的唯一分派点 |
| `src/components/ai/ai-elements.tsx` | 各类块的具体实现（Plan / Tool / Reasoning / Terminal / Sources …） |
| `src/components/chat/chat-area.tsx` | 消息列表、流式追加、停止生成 |
| `src/components/chat/message-bubble.tsx` | 单条消息的排版与操作区 |
| `src/components/chat/composer.tsx` | 输入框、模型选择、语音入口 |
| `src/App.tsx` | 三栏布局 + `part-patch` 的原地替换（按 key 定位，不追加） |

### AG-UI 协议层 `src/lib/agui/`

| 文件 | 职责 |
|---|---|
| `types.ts` | `AguiEvent` 联合类型，与 AG-UI 规范对齐 |
| `sse.ts` | `openAguiEventStream()` 负责 POST + 拿流；`parseAguiEventStream()` 负责字节流 → 事件 |
| `trace.ts` | 轨迹回放：JSONL 记录 → 按原始时间戳吐成 SSE 字节流 |
| `reducer.ts` | 事件 → `StreamEvent`。状态快照、JSON Patch、A2UI CUSTOM 事件都在这收敛 |
| `provider.ts` | `AguiProvider implements ModelProvider`，把 reducer 输出 yield 给界面 |
| `fixtures.ts` | 21 个内置场景，既是 mock 数据也是轨迹与 e2e 的来源 |

两个刻意的设计：

- **解析器只有一份。** 回放和真后端都走 `parseAguiEventStream()`，半包、CRLF、心跳、脏数据、中途取消都被覆盖。mock 直接 `yield` 的那条路绕过了传输层，所以它测不出协议问题。
- **同一张卡片是「改」不是「加」。** 工具卡 running → done、surface 增量刷新，都走 `part-patch` + key。

### Surface 描述层 `src/lib/surface/`

```
A2UI 消息 ─┐
OpenUI 文本 ─┼→ Surface（中间表示）→ render.tsx → 组件
本地配置  ─┘
```

| 文件 | 职责 |
|---|---|
| `manifests.ts` | 组件清单的**唯一声明处**，不 import React，服务端/脚本可单独读 |
| `registry.ts` | 一份清单三种出口：渲染 / A2UI catalog / OpenUI 提示词 |
| `render.tsx` | 只认 `Surface`，不认来源。未知组件、断链、成环、单点抛错都有兜底 |
| `a2ui.ts` | 宽容解析 1.0 与 0.9 旧形态，序列化只写 1.0 |
| `openui.ts` | OpenUI Lang 子集解析器，不引 `@openuidev/*` |
| `agui.ts` | 与事件流的接缝：`CUSTOM a2ui.operations` 增量 + `ACTIVITY_SNAPSHOT` 兜底 |
| `config.ts` | 配置文件形态（`defineSurface`），坏配置在启动时炸，不留到渲染期 |

`src/config/surfaces/lesson.ts` 是一份等价的第四种写法：它既是配置，也能导出成 A2UI 消息或 OpenUI 文本。`npm run surface:check` 会断言这几条路真的落到同一棵树上。

### 数学互动块

| 文件 | 职责 |
|---|---|
| `src/lib/math/types.ts` | 题目与作答的数据结构 |
| `src/lib/math/check.ts` | 判定逻辑，纯函数（向量加减、吸附、浮点比较） |
| `src/components/math/*` | 图示、拖拽、键盘微调、分步展示 |

题干、图示、作答、判定都在组件内部闭环，不走 Markdown —— 否则「可交互」就只能靠字符串拼 HTML。

### Markdown 与代码高亮

`src/components/markdown.tsx` 只管排版，代码块交给 `markdown-code-block.tsx`，高亮器在 `src/lib/highlighter.tsx`（语法解析是异步的，结果缓存在 `hooks/use-highlighted-code.ts`）。

### 界面原子

`src/components/ui/` 是基于 shadcn 风格自建的原子组件，不依赖预设主题包。`message-scroller.tsx`（滚动容器与回到底部）、`resizable.tsx`（三栏拖拽）、`trace.tsx`（事件流展示）是本项目特有的几个。

## 脚本

| 命令 | 作用 |
|---|---|
| `npm run dev` / `build` / `preview` | 常规 Vite 流程 |
| `npm run lint` | oxlint |
| `npm run test:e2e` | Playwright（`e2e/` 四个 spec） |
| `npm run surface:check` | 断言配置文件 / A2UI / OpenUI 三种入口等价 |
| `npm run agui:traces` | 内置场景 → `public/traces/*.jsonl`，供轨迹回放与 e2e |
| `npm run agui:server` | 真 SSE 后端：`POST /agent` → 事件流（`GET /health`） |
| `npm run agui:replay` | 离线打印 / 断言事件流，或起假 SSE 供 `HttpAgent` 连 |
| `npm run agui:agent` / `agui:http` | 演示官方 `@ag-ui/client` 的用法，换真后端只改一行 |
| `npm run provider:smoke` / `provider:live` | 兼容 OpenAI 那一路的连通性自检 |

## 目录结构

```
src/
  App.tsx                  布局 + part 增量落位
  components/
    ui/                    界面原子（26 个）
    chat/                  会话外壳：列表、气泡、输入、侧栏
    ai/                    part 分派与各类块
    surface/               Surface 渲染所需的原生组件
    math/                  数学互动块
  lib/
    agui/                  协议层：解析、归约、回放、provider
    surface/               描述层：清单、注册表、三类适配器
    math/                  判定与数据结构
  config/surfaces/         以配置形式写界面
scripts/                   AG-UI 后端、轨迹导出、自检
e2e/                       Playwright 用例（surface / math / panels / trace）
public/traces/             21 份可回放轨迹
```

## 质量门

```bash
npx tsc -b          # 类型
npm run lint        # 0 error
npm run test:e2e    # 19 passed
npm run surface:check
```

## 已知边界

- **没有 run 幂等**：重试会新开 `runId`。要防重复 assistant 消息，得复用 runId 或显式丢弃旧 run。
- **`threadId` 全程不变**：后端目前不看它，接真模型时需要接上。
- **`scripts/agui-server.mts` 未接真模型**：`buildEvents()` 按关键词挑内置场景。换真模型只改这一处，传输层与前端不用动。
