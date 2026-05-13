# 07. Responses Style

运行：

```bash
pnpm lesson:07
```

## 本课目标

前 6 节课默认使用旧的 Chat Completions/messages 风格。本课单独切到新的 Responses 风格，让你知道 OpenAI 官方 API 的新接口路线长什么样。

## 为什么单独放一课

很多 OpenAI-compatible 服务优先兼容的是 `/chat/completions`，也就是 messages 风格。Responses API 是 OpenAI 官方更完整的新接口，更适合多模态、内置工具、状态化和 agent 工作流，但第三方或本地服务不一定实现。

## 观察代码

文件：`src/lessons/07-responses-style.ts`

重点看：

- `configureOpenAI({ apiMode: "responses" })`：显式切换到 Responses 模式。
- `requireOfficialOpenAI: true`：如果配置了 `OPENAI_BASE_URL`，本课会停止并提示。
- Agent 写法基本不变：差异主要在底层 API 风格，而不是 lesson 里的业务代码。

## 使用条件

本课需要：

```bash
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-5.4-mini
```

不要设置：

```bash
OPENAI_BASE_URL=...
```

## 练习

先运行 `pnpm lesson:01`，再运行 `pnpm lesson:07`，比较同一个 Agent 抽象在 Chat Completions 和 Responses 两种底层接口下的使用体验。
