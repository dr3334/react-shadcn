# 项目级 Skill（唯一源文件）

本目录是项目级 skill 的正文存放位置。CodeBuddy 本身只扫描
`.codebuddy/skills/`，所以每个 skill 在那边有一份**自动生成的索引 stub**，
指向这里的真实内容——不重复维护，只靠 `npm run skill:index` 同步。

```
skill/                                  # ← 写在这里
└── <name>/
    ├── SKILL.md                        # 必需：name / description + 流程
    ├── references/                     # 可选：按需加载的长文档
    ├── scripts/                         # 可选：确定性脚本
    └── assets/                          # 可选：产出模板，不进上下文

.codebuddy/skills/                       # ← 自动生成，勿手改
└── <name>/SKILL.md                      # 索引 stub：frontmatter + 指路
```

## 新增一个 skill

```bash
mkdir -p skill/my-skill
# 写 skill/my-skill/SKILL.md（frontmatter 见下）
npm run skill:index
```

脚本会：读取 `skill/*/SKILL.md` 的 frontmatter → 写入
`.codebuddy/skills/<name>/SKILL.md` → 清理源目录已删除的旧 stub。

校验规则（脚本会报错）：`name` 必须等于目录名、`description` 非空、
frontmatter 完整。

## frontmatter

```markdown
---
name: my-skill
description: 一句话说明做什么 + 什么时候该用（第三人称，写到能触发）
---
```

`description` 是唯一的召回依据，写触发场景而不是"帮助做某事"。

## 写作约定

- 正文用命令式（"先检查 X""运行 Y"），不要第二人称叙述。
- 渐进式披露：SKILL.md 只留流程与判断标准（< 5000 词），长内容拆进 `references/`，
  反复重写的代码沉进 `scripts/`，产出模板放 `assets/`。
- 索引 stub 里只列文件清单，不复制正文——避免两处不一致。
- 整站文档快照放 `references/`，首行写 `<!-- source: <原始 URL> | fetched: <日期> -->`。
  超过 ~64 KB 的要配标题索引：`npm run skill:docs` 生成 `references/docs-index.md`
  （标题 → 行号），先在索引里定位，再用 `read_file` 的 `offset` / `limit` 分段读，
  不要整份读取——几百 KB 的文档整份进上下文既贵又没用。`npm run skill:index`
  会在 stub 里标出这类文件的体积。

## 现有 skill

| skill | 来源 | 说明 |
| --- | --- | --- |
| `panel-layout` | 本仓库 | 三栏可折叠面板的布局契约、尺寸预算与 Playwright 回归 |
| `a2ui` | [a2ui-project/a2ui](https://github.com/a2ui-project/a2ui/tree/main/skills/a2ui) | A2UI 协议 / renderer / catalog；`references/` 含 a2ui.org 文档快照 |
| `ag-ui-a2ui-integration` | [ag-ui-protocol/ag-ui](https://github.com/ag-ui-protocol/ag-ui/tree/main/skills/ag-ui-a2ui-integration) | AG-UI 传输层 + `@ag-ui/a2ui-middleware` 桥接；含 AG-UI 协议与事件文档快照 |
| `openui` | [thesysdev/skills](https://github.com/thesysdev/skills/tree/main/skills/openui) | OpenUI Lang / 组件库 / Gateway；含 openui.com 文档快照 |
| `ui-sdk` | [vercel-labs/ui](https://github.com/vercel-labs/ui/tree/main/packages/core/skills/ui-sdk) | Vercel × shadcn 的 UI 行为库（键盘/焦点/ARIA）；含 ui-sdk.dev 文档快照 |

第三方 skill 是上游快照（2026-12-01 拉取），**不要在本仓库里改内容**——
要更新就整目录替换，再 `npm run skill:index`。各 `references/*.md` 首行记录了原始 URL。

`ui-sdk` 的 SKILL.md 让人先读 `node_modules/@ui-sdk/<framework>/docs/`，但本仓库没装
`@ui-sdk`，所以线上文档由 `references/` 里的快照顶上：`react-llms.md`（React 的
`llms.txt`，Rendering + 全部组件一册）、`core.md`（`docs/core.md` 全文）、
`agents.md`（`docs/agents.md` 全文）。后两份 400 KB / 100 KB，按标题查
`references/docs-index.md`，不要整份读。装上包之后仍以包内文档为准。
