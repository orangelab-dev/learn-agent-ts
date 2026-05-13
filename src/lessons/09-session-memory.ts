// 目标：用 MemorySession 保存多轮对话历史，让第二轮能引用第一轮信息。
import { Agent, MemorySession, run } from "@openai/agents";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 09 - Session Memory", config);

  const session = new MemorySession({ sessionId: "learning-session-demo" });
  const agent = new Agent({
    name: "Memory Tutor",
    instructions: "你是学习教练。回答时要利用当前会话里已经出现过的学习者背景。",
    model: config.model,
  });

  printInput(lessonInputs.sessionFirstTurn);
  const first = await run(agent, lessonInputs.sessionFirstTurn, { session });
  printOutput(first.finalOutput);

  console.log("\n--- second turn ---\n");

  printInput(lessonInputs.sessionSecondTurn);
  const second = await run(agent, lessonInputs.sessionSecondTurn, { session });
  printOutput(second.finalOutput);

  const storedItems = await session.getItems();
  console.log(`\nSession stored items: ${storedItems.length}`);
}

main().catch(handleLessonError);
