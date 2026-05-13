// 目标：对比松散提示词和调优提示词，观察准确率与可执行性的变化。
import { Agent, run } from "@openai/agents";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

async function runVariant(label: string, agent: Agent, input: string) {
  console.log(`\n--- ${label} ---`);
  const result = await run(agent, input);
  console.log(result.finalOutput);
  console.log(`requests=${result.runContext.usage.requests}, outputTokens=${result.runContext.usage.outputTokens}`);
}

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 16 - Prompt Tuning", config);

  const weakAgent = new Agent({
    name: "Weak Tuning Coach",
    instructions: "你是一个有帮助的助手。",
    model: config.model,
  });

  const tunedAgent = new Agent({
    name: "Tuned Tuning Coach",
    instructions: [
      "你是 Agent 调优教练。",
      "用户说慢时，先按 模型请求次数、工具耗时、token 数、流式输出 四类定位。",
      "用户说不准时，先按 评测样例、期望答案、工具 grounding、提示词约束 四类定位。",
      "输出格式固定为：可能原因、定位步骤、优先调优动作。",
      "每部分最多 2 条。",
    ].join("\n"),
    model: config.model,
    modelSettings: {
      temperature: 0.2,
      maxTokens: 500,
    },
  });

  const input = lessonInputs.promptTuning;
  printInput(input);

  await runVariant("weak prompt", weakAgent, input);
  await runVariant("tuned prompt", tunedAgent, input);
}

main().catch(handleLessonError);
