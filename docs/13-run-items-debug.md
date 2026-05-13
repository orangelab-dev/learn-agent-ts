# 13. Run Items Debug

运行：

```bash
pnpm lesson:13
```

## 本课目标

学习查看 `result.newItems`，理解一次 Agent run 里到底发生了哪些步骤：消息输出、工具调用、工具结果、handoff 等。

## 观察代码

文件：`src/lessons/13-run-items-debug.ts`

重点看：

- Agent instructions 要求先调用工具。
- `result.finalOutput` 是最终用户可见回答。
- `result.newItems` 是运行过程中产生的新项目。
- `item.type` 可以帮助你快速判断有没有发生工具调用。

## 调试价值

当你怀疑“工具没有被调用”或“模型没用工具结果”时，先看 run items，比只看最终回答更可靠。

## 练习

删除 instructions 里的“必须先调用工具”，再运行本课，观察 `newItems` 是否变化。
