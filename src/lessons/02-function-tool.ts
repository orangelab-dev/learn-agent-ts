// 目标：把一个 TypeScript 函数暴露成 Agent 可以调用的 function tool。
import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

const getLearnerProfile = tool({
  name: "get_learner_profile",
  description: "查询当前学习者的背景、目标和可用学习时间。",
  parameters: z.object({
    learnerName: z.string().describe("学习者名称；如果用户没有说明，就使用 default。"),
  }),
  execute: ({ learnerName }) => {
    return {
      learnerName,
      level: "TypeScript 入门到中级",
      goal: "能独立开发基于 OpenAI Agents SDK 的 CLI agent",
      availableTimeToday: "3 小时",
      preference: "喜欢先跑通代码，再理解概念",
    };
  },
});

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 02 - Function Tool", config);

  const agent = new Agent({
    name: "Study Planner",
    instructions: [
      "你是一个学习计划助手。",
      "制定计划前必须调用 get_learner_profile。",
      "输出 3 个时间段，每个时间段包含目标和产出。",
    ].join("\n"),
    model: config.model,
    tools: [getLearnerProfile],
  });

  const input = lessonInputs.functionTool;
  printInput(input);

  const result = await run(agent, input);
  printOutput(result.finalOutput);
}

main().catch(handleLessonError);
