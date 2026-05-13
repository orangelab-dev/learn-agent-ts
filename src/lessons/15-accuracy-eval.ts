// 目标：用一组小评测样例和本地断言，定位回答准确率不高的问题。
import { Agent, run } from "@openai/agents";

import { configureOpenAI } from "../shared/config.js";
import { handleLessonError, printLessonHeader } from "../shared/logger.js";

type EvalCase = {
  name: string;
  input: string;
  expectedKeywords: string[];
};

const evalCases: EvalCase[] = [
  {
    name: "tool-vs-agent",
    input: "function tool 和 agent as tool 有什么区别？",
    expectedKeywords: ["函数", "Agent", "主 Agent"],
  },
  {
    name: "handoff-boundary",
    input: "什么时候该用 handoff？",
    expectedKeywords: ["接手", "专家", "对话"],
  },
  {
    name: "latency-debug",
    input: "回答慢时先看哪些指标？",
    expectedKeywords: ["耗时", "工具", "token"],
  },
];

function scoreAnswer(answer: string, expectedKeywords: string[]) {
  const hits = expectedKeywords.filter((keyword) => answer.includes(keyword));
  return {
    hits,
    score: hits.length / expectedKeywords.length,
  };
}

async function main() {
  const config = configureOpenAI();
  printLessonHeader("Lesson 15 - Accuracy Eval", config);

  const agent = new Agent({
    name: "Eval Candidate Tutor",
    instructions: [
      "你是 OpenAI Agents SDK 教学助手。",
      "回答要准确、具体，不要只给泛泛定义。",
      "每次回答控制在 80 个中文字以内。",
    ].join("\n"),
    model: config.model,
    modelSettings: {
      temperature: 0.2,
    },
  });

  let total = 0;

  for (const testCase of evalCases) {
    console.log(`\nCase: ${testCase.name}`);
    console.log(`Input: ${testCase.input}`);

    const result = await run(agent, testCase.input);
    const answer = String(result.finalOutput ?? "");
    const { hits, score } = scoreAnswer(answer, testCase.expectedKeywords);
    total += score;

    console.log(`Answer: ${answer}`);
    console.log(`Expected keywords: ${testCase.expectedKeywords.join(", ")}`);
    console.log(`Hits: ${hits.join(", ") || "(none)"}`);
    console.log(`Score: ${score.toFixed(2)}`);
  }

  console.log(`\nAverage score: ${(total / evalCases.length).toFixed(2)}`);
}

main().catch(handleLessonError);
