const lessons = [
  ["lesson:01", "最小 Agent：创建 Agent 并运行一次"],
  ["lesson:02", "Function Tool：让 Agent 调用本地 TypeScript 函数"],
  ["lesson:03", "结构化输出：用 Zod 约束最终结果"],
  ["lesson:04", "Handoffs：让分流 Agent 转交给专家 Agent"],
  ["lesson:05", "Guardrails：在模型调用前拦截不合规输入"],
  ["lesson:06", "Tracing：给一次工作流命名并观察调试信息"],
  ["lesson:07", "Responses 风格：了解新的统一响应接口"],
  ["lesson:08", "Agent as Tool：把专家 Agent 包装成工具"],
  ["lesson:09", "Session Memory：让多轮对话记住上下文"],
  ["lesson:10", "Streaming：边生成边输出文本"],
  ["lesson:11", "Tool Error：把工具异常变成可恢复信息"],
  ["lesson:12", "Context Tools：按运行上下文动态开放工具"],
  ["lesson:13", "Run Items：查看一次运行里的消息、工具和事件"],
  ["lesson:14", "Latency Diagnostics：定位回答慢在哪里"],
  ["lesson:15", "Accuracy Eval：用小评测定位准确率问题"],
  ["lesson:16", "Prompt Tuning：对比松散提示词和可执行提示词"],
  ["lesson:17", "Reduce Tools：减少不必要工具调用来提速"],
  ["lesson:18", "Grounded Accuracy：用工具结果做事实校验"],
] as const;

console.log("OpenAI Agents SDK TypeScript 学习项目\n");
console.log("先复制 .env.example 为 .env，并填写 OPENAI_API_KEY。");
console.log("默认课程使用旧的 Chat Completions/messages 风格。");
console.log("如果使用 OpenAI-compatible 服务，再填写 OPENAI_BASE_URL 和对应模型名。\n");
console.log("可运行课程：");

for (const [script, description] of lessons) {
  console.log(`  pnpm ${script.padEnd(10)} ${description}`);
}

console.log("\n推荐从 `pnpm lesson:01` 开始。完整说明见 README.md 和 docs/。");
