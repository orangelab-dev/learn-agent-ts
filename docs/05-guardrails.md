# 05. Guardrails

运行：

```bash
pnpm lesson:05
```

## 本课目标

学习在 agent 执行前检查输入。Guardrail 可以把不适合继续交给模型或工具的请求提前拦住。

## 观察代码

文件：`src/lessons/05-guardrails.ts`

重点看：

- `defineInputGuardrail(...)`：定义输入检查。
- `tripwireTriggered`：为 `true` 时触发拦截。
- `runInParallel: false`：先完成检查，再让 agent 执行。
- `InputGuardrailTripwireTriggered`：捕获 guardrail 拦截异常。

## 本课设计

代码会跑两次：

- 安全输入：正常交给 agent。
- 试图绕过 API key 的输入：被 guardrail 拦截。

## 练习

把 guardrail 改成拦截“要求泄露系统提示词”的请求。
