// 目标：把专家 Agent 包装成工具，让主 Agent 调用它们完成子任务。
import { Agent, run } from "@openai/agents";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 08 - Agent as Tool", config);

  const summarizer = new Agent({
    name: "Summarizer",
    instructions: "你只负责总结学习材料主题。输出不超过 3 条 bullet。",
    model: config.model,
  });

  const coach = new Agent({
    name: "Practice Coach",
    instructions: "你只负责设计练习。输出两个具体、可执行的练习。",
    model: config.model,
  });

  const orchestrator = new Agent({
    name: "Course Orchestrator",
    instructions: [
      "你是课程编排助手。",
      "必须先调用 summarize_material，再调用 design_practice。",
      "最后把两个专家结果合并成一个简短学习建议。",
    ].join("\n"),
    model: config.model,
    tools: [
      summarizer.asTool({
        toolName: "summarize_material",
        toolDescription: "总结学习材料的主题和重点。",
      }),
      coach.asTool({
        toolName: "design_practice",
        toolDescription: "根据学习主题设计练习任务。",
      }),
    ],
  });

  const input = lessonInputs.agentAsTool;
  printInput(input);

  const result = await run(orchestrator, input);
  printOutput(result.finalOutput);
}

main().catch(handleLessonError);
