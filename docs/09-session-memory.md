# 09. Session Memory

运行：

```bash
pnpm lesson:09
```

## 本课目标

学习用 `MemorySession` 保存多轮对话历史，让第二轮回答能利用第一轮里出现过的信息。

## 观察代码

文件：`src/lessons/09-session-memory.ts`

重点看：

- `new MemorySession(...)`：创建内存会话。
- 两次 `run(..., { session })`：同一个 session 传给多轮对话。
- `session.getItems()`：查看会话里已经保存了多少历史项。

## 注意

`MemorySession` 适合教学和测试。生产环境通常需要把会话历史存到数据库、缓存或你自己的持久化层。

## 练习

把第二轮问题改成“我刚才说我用什么模型服务？”，观察 Agent 是否能答出来。
