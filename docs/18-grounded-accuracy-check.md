# 18. Grounded Accuracy Check

运行：

```bash
pnpm lesson:18
```

## 本课目标

学习用工具返回的资料约束回答，并用本地校验检查关键事实是否出现。适合定位“模型说得像真的，但不准确”的问题。

## 观察代码

文件：`src/lessons/18-grounded-accuracy-check.ts`

重点看：

- `search_course_notes`：返回固定事实和引用 ID。
- Agent instructions：要求只能基于工具 facts 回答。
- `validateGrounding()`：本地检查答案是否包含关键事实和引用。

## 为什么有用

准确率问题不一定靠更强模型解决。很多时候应该先让模型基于明确资料回答，再检查它有没有使用资料。

## 调优动作

- 让工具返回短、清晰、结构化的 facts。
- 要求答案包含引用 ID。
- 本地校验关键字段或关键短语。
- 对失败样例进入 eval 集合。
- 对高风险回答增加人工复核。

## 练习

删除 instructions 里的“必须写引用”，观察 grounding check 是否失败。
