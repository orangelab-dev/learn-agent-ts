// 目标：用 Zod 定义 Agent 的最终输出结构，拿到可类型化消费的对象。
import { Agent, run } from "@openai/agents";
import { z } from "zod";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

const LearningCard = z.object({
  title: z.string(),
  summary: z.string(),
  concepts: z.array(z.string()).min(2).max(5),
  exercises: z.array(z.string()).min(2).max(4),
  checkQuestion: z.string(),
});

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 03 - Structured Output", config);

  const agent = new Agent({
    name: "Learning Card Builder",
    instructions: "把用户的学习目标整理成中文学习卡片，内容要具体，适合当天练习。",
    model: config.model,
    outputType: LearningCard,
  });

  const input = lessonInputs.structuredOutput;
  printInput(input);

  const result = await run(agent, input);
  printOutput(result.finalOutput);
}

main().catch(handleLessonError);
