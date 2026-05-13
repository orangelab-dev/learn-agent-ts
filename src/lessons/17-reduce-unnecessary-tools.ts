// 目标：展示“不必要工具调用”如何拖慢回答，以及如何用指令和工具设计减少它。
import { performance } from "node:perf_hooks";

import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const slowReferenceSearch = tool({
  name: "slow_reference_search",
  description: "搜索课程参考资料。只有用户要求查资料、引用文档、或回答依赖外部事实时才需要调用。",
  parameters: z.object({
    query: z.string(),
  }),
  execute: async ({ query }) => {
    await sleep(800);
    return {
      query,
      note: "toolChoice 控制模型是否能/必须调用工具；不需要工具的问题应避免工具调用。",
    };
  },
});

async function runAndMeasure(label: string, agent: Agent, input: string) {
  console.log(`\n--- ${label} ---`);
  const startedAt = performance.now();
  const result = await run(agent, input);
  const elapsedMs = Math.round(performance.now() - startedAt);
  console.log(result.finalOutput);
  console.log(`elapsedMs=${elapsedMs}`);
  console.log(`runItems=${result.newItems.map((item) => item.type).join(" -> ")}`);
}

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 17 - Reduce Unnecessary Tools", config);

  const toolHappyAgent = new Agent({
    name: "Tool Happy Tutor",
    instructions: "你是教学助手。回答前必须调用 slow_reference_search。",
    model: config.model,
    tools: [slowReferenceSearch],
  });

  const selectiveAgent = new Agent({
    name: "Selective Tool Tutor",
    instructions: [
      "你是教学助手。",
      "如果问题是概念解释且你已经知道答案，不要调用工具。",
      "只有用户明确要求查资料或引用来源时，才调用 slow_reference_search。",
    ].join("\n"),
    model: config.model,
    tools: [slowReferenceSearch],
    modelSettings: {
      toolChoice: "auto",
      maxTokens: 250,
    },
  });

  const input = lessonInputs.reduceTools;
  printInput(input);

  await runAndMeasure("always uses tool", toolHappyAgent, input);
  await runAndMeasure("selective tool use", selectiveAgent, input);
}

main().catch(handleLessonError);
