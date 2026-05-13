# 面试手册：Agent 延迟、准确率与调优

这份手册把项目里的 lesson 转成面试回答。面试时不要只说“换模型”或“优化 prompt”，要先体现工程化排查：量化、定位、调优、验证。

## 问：Agent 回答很慢，你怎么定位？

推荐回答：

我会先分层定位，不会直接换模型。主要看四类指标：端到端耗时、首 token 时间、模型请求次数、工具耗时和 token 数。然后看 run items 或 tracing，确认是不是多次 tool loop、handoff、重复工具调用导致慢。

可以继续展开：

- 如果模型请求次数多，检查是否工具描述不清、handoff 过度、maxTurns 太高。
- 如果工具慢，给工具加 timeout、缓存、并发控制和 fallback。
- 如果 token 多，裁剪上下文、限制输出长度、做摘要或检索。
- 如果用户感知慢但总耗时难降，用 streaming 降低首屏等待。

项目对应：

- `pnpm lesson:14`：记录耗时、usage、run items。
- `pnpm lesson:10`：streaming 输出。
- `pnpm lesson:17`：减少不必要工具调用。

## 问：回答慢怎么优化？

推荐回答：

我会按瓶颈采取不同策略。模型慢就换更快模型、减少上下文、限制 `maxTokens`、降低复杂推理；工具慢就缓存、超时、降级、减少调用；流程慢就减少 handoff 和多轮 tool loop；体验慢就加 streaming。

面试加分点：

- 不把 streaming 当作降低总耗时，它主要降低用户感知等待。
- 不盲目降低模型能力，要看准确率和延迟的 tradeoff。
- 优化前后要对比 p50/p95 延迟、请求次数、token 成本和准确率。

项目对应：

- `pnpm lesson:14`
- `pnpm lesson:17`

## 问：Agent 回答不准确，你怎么定位？

推荐回答：

我会先把“不准确”变成可复现样例，而不是凭感觉调 prompt。收集真实失败 case，给每条写期望点，然后跑小 eval。再看错误属于事实错误、没用工具、工具结果错、prompt 指令不清，还是模型能力不足。

可以继续展开：

- 事实类问题：优先 grounding，让模型基于工具或检索结果回答。
- 流程类问题：检查 run items，确认工具是否真的被调用。
- 格式类问题：用结构化输出或更严格的 schema。
- 稳定性问题：降低 temperature，固定输出格式，加入回归 eval。

项目对应：

- `pnpm lesson:15`：小评测。
- `pnpm lesson:18`：grounding 校验。
- `pnpm lesson:13`：检查 run items。
- `pnpm lesson:03`：结构化输出。

## 问：你怎么做 prompt 调优？

推荐回答：

我会先保留 baseline，再一次只改一个变量。好的 prompt 不只是角色描述，还要包含任务边界、判断步骤、工具使用规则、输出格式和失败策略。调完后用 eval 样例回归，而不是只看一两次输出。

可举例：

- 从“你是一个有帮助的助手”改成“先判断问题类型，再按固定格式输出原因、定位步骤、调优动作”。
- 明确什么时候调用工具，什么时候不要调用工具。
- 明确不知道时要说明缺少信息，不能编。

项目对应：

- `pnpm lesson:16`：weak prompt vs tuned prompt。
- `pnpm lesson:17`：工具使用规则影响延迟。

## 问：什么时候用工具，什么时候不用？

推荐回答：

如果问题依赖外部事实、实时数据、用户私有数据或需要执行动作，就应该用工具。如果只是常识解释、概念说明、已经在上下文里有答案，就不应该强制工具。工具不是越多越好，错误的工具调用会增加延迟和失败面。

调优手段：

- 工具 description 写清使用边界。
- 对昂贵工具加 `isEnabled`、权限判断、缓存和 timeout。
- 简单问题允许模型直接回答。
- 高风险事实问题强制 grounding。

项目对应：

- `pnpm lesson:02`：function tool。
- `pnpm lesson:12`：context 控制工具可见性。
- `pnpm lesson:17`：减少不必要工具调用。
- `pnpm lesson:18`：事实问题 grounding。

## 问：Handoff 和 Agent as Tool 怎么选？

推荐回答：

如果希望另一个 Agent 接手当前对话，用 handoff；如果只是需要一个专家 Agent 完成子任务，然后主 Agent 继续整合结果，用 agent as tool。

示例：

- 客服分流到退款专家，后续都由退款专家处理：handoff。
- 主 Agent 调用一个“总结专家”和一个“练习设计专家”，再合并答案：agent as tool。

项目对应：

- `pnpm lesson:04`：handoff。
- `pnpm lesson:08`：agent as tool。

## 问：如何保证调优没有让系统变差？

推荐回答：

要建立回归评测。每次改 prompt、工具描述、模型或流程后，跑同一组 eval，比较准确率、延迟、token 成本和失败率。不能只看单次 demo。

可观察指标：

- 准确率：期望关键词、结构化字段、人工评分。
- 延迟：p50/p95、首 token 时间。
- 成本：input/output tokens、模型请求次数。
- 行为：工具调用次数、handoff 次数、guardrail 触发次数。

项目对应：

- `pnpm lesson:15`：小 eval。
- `pnpm lesson:14`：延迟和 token。
- `pnpm lesson:13`：行为过程。

## 30 秒速答模板

如果面试官让你简短回答，可以这样说：

“我会先观测再优化。回答慢先看端到端耗时、首 token、模型请求次数、工具耗时和 token 数；回答不准先收集失败样例做 eval，看是 prompt、工具、grounding 还是模型能力问题。优化上，模型侧可以换快模型、限制输出、裁剪上下文；工具侧可以减少不必要调用、加缓存和 timeout；准确率侧可以做结构化输出、grounding 和回归评测。最后用同一组 eval 比较延迟、成本和准确率，避免只凭一次 demo 判断。”

## 项目复习路线

面试前优先跑：

```bash
pnpm lesson:14
pnpm lesson:15
pnpm lesson:16
pnpm lesson:17
pnpm lesson:18
```

如果还要补基础：

```bash
pnpm lesson:02
pnpm lesson:04
pnpm lesson:08
pnpm lesson:13
```
