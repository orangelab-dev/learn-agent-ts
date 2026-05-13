// 目标：检查 result.newItems，理解一次 run 中发生了哪些消息、工具调用和工具输出。
import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

const getProfile = tool({
  name: "get_profile_for_debug",
  description: "返回固定学习者画像，用来观察 run items 中的工具调用过程。",
  parameters: z.object({
    name: z.string(),
  }),
  execute: ({ name }) => ({
    name,
    stack: ["TypeScript", "pnpm", "OpenAI-compatible API"],
    nextGoal: "看懂工具调用在 run items 里的表现",
  }),
});

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 13 - Run Items Debug", config);

  const agent = new Agent({
    name: "Run Inspector Tutor",
    instructions: "你是调试教学助手。必须先调用 get_profile_for_debug，然后给两步练习。",
    model: config.model,
    tools: [getProfile],
  });

  const input = lessonInputs.runItemsDebug;
  printInput(input);

  const result = await run(agent, input);
  printOutput(result.finalOutput);

  console.log("\nRun item types:");
  result.newItems.forEach((item, index) => {
    console.log(`${index + 1}. ${item.type}`);
  });
}

main().catch(handleLessonError);
