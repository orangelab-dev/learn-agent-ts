# 01. Basic Agent

运行：

```bash
pnpm lesson:01
```

## 本课目标

理解 Agents SDK 的最小闭环：

- `new Agent(...)` 定义 agent 的名字、instructions 和模型。
- `run(agent, input)` 执行一次任务。
- `result.finalOutput` 读取最终输出。

## 观察代码

文件：`src/lessons/01-basic-agent.ts`

重点看三个地方：

- `configureOpenAI()`：先统一配置 API key、baseURL 和模型。
- `instructions`：相当于这个 agent 的角色说明。
- `run()`：SDK 会负责调用模型并返回最终结果。

## 思考题

把 input 改成“用一个 TypeScript 例子解释 agent”，观察 instructions 如何影响回答风格。
