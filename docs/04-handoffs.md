# 04. Handoffs

运行：

```bash
pnpm lesson:04
```

## 本课目标

学习多 agent 协作：一个 triage agent 判断问题类型，再把对话交给合适的专家 agent。

## 观察代码

文件：`src/lessons/04-handoffs.ts`

重点看：

- `Debugging Specialist`：处理 SDK 调试问题。
- `Setup Specialist`：处理 API key、baseURL 和模型配置。
- `Agent.create({ handoffs: [...] })`：把专家 agent 暴露给分流 agent。
- `handoffDescription`：帮助模型判断何时转交。

## Handoff 与工具的区别

Function tool 是“主 agent 调用一个函数后继续回答”。Handoff 是“把当前任务交给另一个 agent 接手”。当你希望不同角色有不同 instructions 时，handoff 更清晰。

## 练习

增加一个 `Docs Specialist`，专门回答“应该读哪篇文档”的问题。
