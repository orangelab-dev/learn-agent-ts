# 17. Reduce Unnecessary Tools

运行：

```bash
pnpm lesson:17
```

## 本课目标

学习减少不必要工具调用。很多 agent 变慢，不是模型慢，而是每次都调用搜索、数据库或外部 API。

## 观察代码

文件：`src/lessons/17-reduce-unnecessary-tools.ts`

重点看：

- `Tool Happy Tutor`：回答前强制调用慢工具。
- `Selective Tool Tutor`：只有需要查资料时才调用工具。
- `elapsedMs`：对比两种设计的端到端耗时。
- `runItems`：确认是否真的发生了工具调用。

## 调优动作

- 工具 description 写清楚“什么时候用”和“什么时候不用”。
- prompt 里明确简单概念题不要查工具。
- 对昂贵工具加缓存、超时、限流。
- 对纯解释题考虑 `toolChoice: "none"`。
- 对必须查证的问题才强制工具。

## 练习

把问题改成“请引用课程资料解释 toolChoice”，观察 selective agent 是否更可能调用工具。
