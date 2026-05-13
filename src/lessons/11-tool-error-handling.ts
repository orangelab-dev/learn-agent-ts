// 目标：让工具失败时返回可恢复信息，而不是让整个 agent run 崩掉。
import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

const lookupPackage = tool({
  name: "lookup_lesson_package",
  description: "查询一个课程包的安装说明；课程包不存在时会抛出错误。",
  parameters: z.object({
    packageName: z.string(),
  }),
  execute: ({ packageName }) => {
    const packages: Record<string, string> = {
      "agents-basics": "pnpm add @openai/agents openai zod dotenv",
      "agents-cli": "pnpm add @openai/agents openai zod dotenv tsx",
    };

    const install = packages[packageName];
    if (!install) {
      throw new Error(`没有找到课程包：${packageName}`);
    }

    return { packageName, install };
  },
  errorFunction: (_context, error) => {
    const message = error instanceof Error ? error.message : String(error);
    return `工具查询失败：${message}。请改用 agents-cli 作为入门课程包，并说明这是 fallback。`;
  },
});

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 11 - Tool Error Handling", config);

  const agent = new Agent({
    name: "Resilient Setup Tutor",
    instructions: "你是安装指导助手。必须调用工具查询；如果工具返回失败信息，就给用户 fallback 建议。",
    model: config.model,
    tools: [lookupPackage],
  });

  const input = lessonInputs.toolError;
  printInput(input);

  const result = await run(agent, input);
  printOutput(result.finalOutput);
}

main().catch(handleLessonError);
