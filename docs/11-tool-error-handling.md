# 11. Tool Error Handling

运行：

```bash
pnpm lesson:11
```

## 本课目标

学习工具失败时如何恢复。真实项目里，工具可能查不到数据、网络失败、参数无效；你不一定希望整个 Agent run 直接崩掉。

## 观察代码

文件：`src/lessons/11-tool-error-handling.ts`

重点看：

- `execute`：模拟课程包不存在时抛错。
- `errorFunction`：把异常转换成模型可见的 fallback 信息。
- Agent instructions：要求工具失败时给替代建议。

## 设计原则

工具错误分两类：

- 可恢复错误：查不到数据、第三方服务暂时失败，可以用 `errorFunction` 返回解释和 fallback。
- 不可恢复错误：权限、资金、数据一致性等关键问题，应该让程序显式失败或走人工处理。

## 练习

把输入里的 `unknown-lesson-pack` 改成 `agents-cli`，观察成功路径和失败路径差异。
