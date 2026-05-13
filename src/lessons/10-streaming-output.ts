// 目标：使用 stream 模式，把最终文本边生成边输出到 CLI。
import { Agent, run } from "@openai/agents";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 10 - Streaming Output", config);

  const agent = new Agent({
    name: "Streaming Tutor",
    instructions: "你是 CLI 教学助手。回答要短句、清楚、适合边生成边阅读。",
    model: config.model,
  });

  const input = lessonInputs.streaming;
  printInput(input);
  console.log("Agent output:");

  const result = await run(agent, input, { stream: true });
  const textStream = result.toTextStream({ compatibleWithNodeStreams: true });

  for await (const chunk of textStream) {
    process.stdout.write(chunk);
  }

  await result.completed;
  console.log("\n");
}

main().catch(handleLessonError);
