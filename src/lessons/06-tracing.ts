// 目标：给一次 agent workflow 命名，理解 tracing 对调试 agent 流程的作用。
import { Agent, run, tool, withTrace } from "@openai/agents";
import { z } from "zod";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

const inspectRun = tool({
  name: "inspect_run",
  description: "根据现象返回一个最小调试清单。",
  parameters: z.object({
    symptom: z.string().describe("用户描述的 agent 异常现象。"),
  }),
  execute: ({ symptom }) => {
    return {
      symptom,
      checklist: [
        "确认 instructions 是否要求模型使用工具结果",
        "检查 tool 名称和 description 是否清楚",
        "查看 run items 或 tracing 中是否真的发生 tool_called",
        "如果使用 baseURL，确认兼容服务支持 tool calling",
      ],
    };
  },
});

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 06 - Tracing", config);

  const agent = new Agent({
    name: "Agent Debug Coach",
    instructions: "你帮助开发者调试 agent 工作流。必须先调用 inspect_run，再给结论。",
    model: config.model,
    tools: [inspectRun],
  });

  const input = lessonInputs.tracing;
  printInput(input);

  const result = await withTrace(
    "Agents SDK Lesson 06",
    async () => {
      return run(agent, input);
    },
    {
      metadata: {
        lesson: "06-tracing",
        provider: config.baseURL ? "compatible" : "openai",
      },
    },
  );

  printOutput(result.finalOutput);
}

main().catch(handleLessonError);
