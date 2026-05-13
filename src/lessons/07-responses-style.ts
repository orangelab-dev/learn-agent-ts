// 目标：单独体验新的 Responses 风格；本课需要官方 OpenAI API。
import { Agent, run } from "@openai/agents";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

async function main() {
  const config = configureOpenAI({
    apiMode: "responses",
    requireOfficialOpenAI: true,
  });
  printLessonHeader("Lesson 07 - Responses Style", config);

  const agent = new Agent({
    name: "Responses Style Explainer",
    instructions: [
      "你是 OpenAI Agents SDK 教学助手。",
      "对比旧的 messages/chat completions 风格和新的 responses 风格。",
      "回答要面向已经跑过前 6 节课的学习者。",
    ].join("\n"),
    model: config.model,
  });

  const input = lessonInputs.responsesStyle;
  printInput(input);

  const result = await run(agent, input);
  printOutput(result.finalOutput);
}

main().catch(handleLessonError);
