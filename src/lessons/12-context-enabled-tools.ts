// 目标：根据 run context 动态决定哪些工具对 Agent 可见。
import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

type LearnerContext = {
  plan: "free" | "pro";
};

const EmptyInput = z.object({});
const ProResourcesInput = z.object({
  topic: z.string(),
});

const listFreeResources = tool<typeof EmptyInput, LearnerContext, string[]>({
  name: "list_free_resources",
  description: "列出免费学习资源。",
  parameters: EmptyInput,
  execute: () => ["README.md", "docs/00-setup.md", "docs/01-basic-agent.md"],
});

const listProResources = tool<typeof ProResourcesInput, LearnerContext, string[]>({
  name: "list_pro_resources",
  description: "列出 pro 学习资源，只对 pro 学习者开放。",
  parameters: ProResourcesInput,
  isEnabled: ({ runContext }) => runContext.context.plan === "pro",
  execute: ({ topic }) => [`${topic} 深度代码走读`, `${topic} 调试清单`, `${topic} 扩展练习`],
});

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 12 - Context Enabled Tools", config);

  const agent = new Agent<LearnerContext>({
    name: "Context Aware Tutor",
    instructions: [
      "你是学习资源推荐助手。",
      "先根据可用工具查询资源，再制定 2 步计划。",
      "不要声称能使用没有出现在工具结果里的资源。",
    ].join("\n"),
    model: config.model,
    tools: [listFreeResources, listProResources],
  });

  const input = lessonInputs.contextTools;
  printInput(input);

  const result = await run(agent, input, {
    context: { plan: "free" },
  });
  printOutput(result.finalOutput);
}

main().catch(handleLessonError);
