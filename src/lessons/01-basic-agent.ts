// 目标：创建一个最小 Agent，并用 run() 执行一次普通文本任务。
import { Agent, run } from "@openai/agents";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 01 - Basic Agent", config);

  const agent = new Agent({
    name: "Learning Assistant",
    instructions: "你是一个耐心的中文编程学习助手，回答要简洁、准确、适合初学者。",
    model: config.model,
  });

  const input = lessonInputs.basicAgent;
  printInput(input);

  const result = await run(agent, input);
  printOutput(result.finalOutput);
}

main().catch(handleLessonError);
