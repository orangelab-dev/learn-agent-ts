# 06. Tracing

运行：

```bash
pnpm lesson:06
```

## 本课目标

学习给一次 agent workflow 命名，并在调试时关注“模型有没有调用工具、工具返回了什么、最终回答有没有使用工具结果”。

## 观察代码

文件：`src/lessons/06-tracing.ts`

重点看：

- `withTrace(...)`：给一段工作流建立 trace 上下文。
- `withTrace` 的第一个参数：给 trace 一个可读名称。
- `metadata`：附加 lesson 和 provider 信息。
- `inspect_run`：本课仍然用 function tool，让 trace 有可观察的工具调用。

## 注意

官方 OpenAI API 的 tracing 支持最完整。使用 OpenAI-compatible baseURL 时，模型调用可能可用，但 tracing 导出和控制台可视化能力不一定可用；本项目在 baseURL 模式下默认关闭 OpenAI tracing 导出，避免用第三方 key 调 OpenAI tracing API 时出现 401。

## 练习

把 `traceMetadata` 加上一个 `experiment: "tool-debug"` 字段，然后重新运行。
