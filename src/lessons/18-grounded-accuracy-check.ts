// 目标：让 Agent 基于工具返回的资料回答，并用本地校验检查是否引用了关键事实。
import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

const searchCourseNotes = tool({
  name: "search_course_notes",
  description: "查询本教程中的课程笔记，用来回答概念边界问题。",
  parameters: z.object({
    question: z.string(),
  }),
  execute: () => ({
    facts: [
      "handoff：另一个 Agent 接手当前对话，适合角色或职责切换。",
      "agent as tool：主 Agent 调用专家 Agent 得到子结果，然后主 Agent 继续整合回答。",
      "如果只是需要一个子任务结果，优先 agent as tool；如果需要专家继续主导对话，优先 handoff。",
    ],
    requiredCitation: "course-notes:handoff-vs-agent-tool",
  }),
});

function validateGrounding(answer: string) {
  const required = ["接手", "子结果", "course-notes:handoff-vs-agent-tool"];
  const missing = required.filter((item) => !answer.includes(item));
  return {
    ok: missing.length === 0,
    missing,
  };
}

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 18 - Grounded Accuracy Check", config);

  const agent = new Agent({
    name: "Grounded Tutor",
    instructions: [
      "你是严谨的 Agents SDK 教学助手。",
      "必须先调用 search_course_notes。",
      "回答只能基于工具 facts，不要补充工具外事实。",
      "最后必须写引用：course-notes:handoff-vs-agent-tool。",
    ].join("\n"),
    model: config.model,
    tools: [searchCourseNotes],
  });

  const input = lessonInputs.groundedAccuracy;
  printInput(input);

  const result = await run(agent, input);
  const answer = String(result.finalOutput ?? "");
  printOutput(answer);

  const validation = validateGrounding(answer);
  console.log("\nGrounding check:");
  console.log(validation.ok ? "pass" : `fail, missing: ${validation.missing.join(", ")}`);
}

main().catch(handleLessonError);
