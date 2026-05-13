// 目标：记录耗时、token usage 和 run items，定位慢在模型、工具还是多轮循环。
import { performance } from "node:perf_hooks";

import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const slowProfileLookup = tool({
  name: "slow_profile_lookup",
  description: "模拟一个需要访问外部系统的慢工具。",
  parameters: z.object({
    learner: z.string(),
  }),
  execute: async ({ learner }) => {
    await sleep(450);
    return {
      learner,
      level: "TypeScript 入门到中级",
      bottleneck: "容易把 Agent、Tool、Handoff 混在一起",
    };
  },
});

const slowCourseLookup = tool({
  name: "slow_course_lookup",
  description: "模拟一个慢课程检索工具。",
  parameters: z.object({
    topic: z.string(),
  }),
  execute: async ({ topic }) => {
    await sleep(650);
    return {
      topic,
      docs: ["02-function-tool", "04-handoffs", "08-agent-as-tool"],
    };
  },
});

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 14 - Latency Diagnostics", config);

  const agent = new Agent({
    name: "Latency Inspector",
    instructions: [
      "你是学习诊断助手。",
      "必须先调用 slow_profile_lookup 和 slow_course_lookup。",
      "最后输出 2 步建议，每步不超过 25 个中文字。",
    ].join("\n"),
    model: config.model,
    tools: [slowProfileLookup, slowCourseLookup],
  });

  const input = lessonInputs.latencyDiagnostics;
  printInput(input);

  const startedAt = performance.now();
  const result = await run(agent, input);
  const elapsedMs = Math.round(performance.now() - startedAt);

  printOutput(result.finalOutput);

  console.log("\nDiagnostics:");
  console.log(`elapsedMs: ${elapsedMs}`);
  console.log(`modelRequests: ${result.runContext.usage.requests}`);
  console.log(`inputTokens: ${result.runContext.usage.inputTokens}`);
  console.log(`outputTokens: ${result.runContext.usage.outputTokens}`);
  console.log(`runItems: ${result.newItems.map((item) => item.type).join(" -> ")}`);
}

main().catch(handleLessonError);
