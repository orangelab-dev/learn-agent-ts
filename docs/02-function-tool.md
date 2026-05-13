# 02. Function Tool

运行：

```bash
pnpm lesson:02
```

## 本课目标

学习如何让模型调用本地 TypeScript 函数。Function tool 的意义是：模型负责判断何时调用工具，程序负责执行确定性的逻辑。

## 观察代码

文件：`src/lessons/02-function-tool.ts`

重点看：

- `tool({ ... })`：把函数包装成工具。
- `parameters: z.object(...)`：用 Zod 描述工具入参。
- `execute`：真正运行在本地 Node.js 里的函数。
- `tools: [getLearnerProfile]`：把工具交给 agent。

## 常见坑

- 工具名称和描述太模糊，模型可能不知道何时调用。
- instructions 没有要求使用工具，模型可能直接回答。
- OpenAI-compatible 服务可能不支持 tool calling。

## 练习

新增一个 `get_course_links` 工具，让 agent 给出学习计划后再推荐文档链接。
