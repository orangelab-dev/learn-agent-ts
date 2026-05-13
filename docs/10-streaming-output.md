# 10. Streaming Output

运行：

```bash
pnpm lesson:10
```

## 本课目标

学习用 `stream: true` 让 CLI 边生成边输出，而不是等完整回答结束后一次性打印。

## 观察代码

文件：`src/lessons/10-streaming-output.ts`

重点看：

- `run(agent, input, { stream: true })`：开启流式运行。
- `toTextStream({ compatibleWithNodeStreams: true })`：拿到 Node.js 可消费的文本流。
- `for await (const chunk of textStream)`：逐块写入终端。
- `await result.completed`：确保流式 run 完整结束。

## 什么时候用

- CLI 或聊天界面想降低等待感。
- 回答较长，希望用户先看到开头。
- 想观察模型输出节奏。

## 练习

把输入改成长一点的教学请求，观察流式输出和普通输出的体验差异。
