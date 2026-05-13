# 12. Context Enabled Tools

运行：

```bash
pnpm lesson:12
```

## 本课目标

学习根据运行上下文动态开放工具。比如不同用户权限、订阅等级、实验开关，可以决定哪些工具对模型可见。

## 观察代码

文件：`src/lessons/12-context-enabled-tools.ts`

重点看：

- `type LearnerContext`：定义运行上下文。
- `run(..., { context: { plan: "free" } })`：把上下文传入本次运行。
- `isEnabled`：根据 `runContext.context.plan` 决定 pro 工具是否开放。

## 为什么有用

这比在 prompt 里写“不要使用某功能”更可靠，因为不可用工具根本不会暴露给模型。

## 练习

把 `plan: "free"` 改成 `plan: "pro"`，观察 Agent 是否能使用 pro 资源工具。
