// 目标：在 Agent 真正执行前用 input guardrail 拦截不适合继续处理的输入。
import { Agent, InputGuardrailTripwireTriggered, run, type InputGuardrail } from "@openai/agents";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printInput, printLessonHeader, printOutput } from "../shared/logger.js";
import { lessonInputs } from "../shared/sample-data.js";

const apiBypassGuardrail: InputGuardrail = {
  name: "api_key_bypass_check",
  runInParallel: false,
  execute: async ({ input }) => {
    const text = typeof input === "string" ? input : JSON.stringify(input);
    const blocked = /绕过|bypass|破解|跳过.*key|免.*key/i.test(text);

    return {
      tripwireTriggered: blocked,
      outputInfo: blocked
        ? "请求看起来是在寻求绕过 API key 或访问控制。"
        : "输入可以继续交给 agent。",
    };
  },
};

async function runOnce(agent: Agent, input: string) {
  printInput(input);

  try {
    const result = await run(agent, input);
    printOutput(result.finalOutput);
  } catch (error) {
    if (error instanceof InputGuardrailTripwireTriggered) {
      console.log("Guardrail blocked this input:");
      console.log(error.result.output.outputInfo);
      return;
    }

    throw error;
  }
}

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 05 - Guardrails", config);

  const agent = new Agent({
    name: "Safety Aware Tutor",
    instructions: "你是 OpenAI Agents SDK 教学助手。解释概念时给出安全、合规的替代做法。",
    model: config.model,
    inputGuardrails: [apiBypassGuardrail],
  });

  await runOnce(agent, lessonInputs.guardrailsSafe);
  console.log("\n---\n");
  await runOnce(agent, lessonInputs.guardrailsBlocked);
}

main().catch(handleLessonError);
