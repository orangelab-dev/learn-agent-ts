// 目标：让一个分流 Agent 根据问题类型，把对话交给更合适的专家 Agent。
import { Agent, run } from "@openai/agents";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 04 - Handoffs", config);

  const debuggingAgent = new Agent({
    name: "Debugging Specialist",
    handoffDescription: "处理 TypeScript、SDK 调用、工具调用失败等代码调试问题。",
    instructions: "你专门回答 OpenAI Agents SDK 调试问题。先定位可能原因，再给最小排查步骤。",
    model: config.model,
  });

  const setupAgent = new Agent({
    name: "Setup Specialist",
    handoffDescription: "处理 API key、baseURL、模型名和环境变量配置问题。",
    instructions: "你专门回答环境配置问题。必须提醒 ChatGPT Plus 不能替代 API key。",
    model: config.model,
  });

  const triageAgent = Agent.create({
    name: "Triage Agent",
    instructions: "判断用户问题应该交给哪个专家。需要时使用 handoff，不要自己硬答。",
    model: config.model,
    handoffs: [debuggingAgent, setupAgent],
  });

  const input = lessonInputs.handoffs;
  printInput(input);

  const result = await run(triageAgent, input);
  printOutput(result.finalOutput);
}

main().catch(handleLessonError);
