import "dotenv/config";

import {
  setDefaultOpenAIClient,
  setDefaultOpenAIKey,
  setOpenAIAPI,
  setTracingDisabled,
} from "@openai/agents";
import { OpenAI } from "openai";

export type AppConfig = {
  apiKey: string;
  baseURL?: string;
  model: string;
  apiMode: "responses" | "chat_completions";
};

const DEFAULT_MODEL = "gpt-5.4-mini";

type ConfigureOpenAIOptions = {
  apiMode?: AppConfig["apiMode"];
  requireOfficialOpenAI?: boolean;
};

export function configureOpenAI(options: ConfigureOpenAIOptions = {}): AppConfig {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  const baseURL = process.env.OPENAI_BASE_URL?.trim();
  const model = process.env.OPENAI_MODEL?.trim() || DEFAULT_MODEL;
  const apiMode = options.apiMode ?? "chat_completions";
  const placeholderKey = !apiKey || /^(dummy|your-api-key|your-api-key-here|sk-\.\.\.)$/i.test(apiKey);

  if (!apiKey) {
    throw new Error(
      [
        "缺少 OPENAI_API_KEY。",
        "ChatGPT Plus 订阅不能替代 API key；SDK 需要 OpenAI API key，或 OpenAI-compatible 服务提供的 key。",
        "如果你的兼容服务不校验 key，可以在 .env 中写 OPENAI_API_KEY=dummy。",
      ].join("\n"),
    );
  }

  if (options.requireOfficialOpenAI && baseURL) {
    throw new Error(
      [
        "本课演示新的 Responses 风格，需要官方 OpenAI API。",
        "当前检测到 OPENAI_BASE_URL，说明你正在使用 OpenAI-compatible 服务。",
        "请临时移除 OPENAI_BASE_URL，并使用真实 OpenAI API key 后再运行本课。",
      ].join("\n"),
    );
  }

  if (baseURL) {
    const client = new OpenAI({ apiKey, baseURL });
    setDefaultOpenAIClient(client as unknown as Parameters<typeof setDefaultOpenAIClient>[0]);
    setOpenAIAPI("chat_completions");
    setTracingDisabled(true);
    return { apiKey, baseURL, model, apiMode: "chat_completions" };
  }

  if (placeholderKey) {
    throw new Error(
      [
        "当前是官方 OpenAI API 模式，但 OPENAI_API_KEY 看起来是占位值。",
        "ChatGPT Plus 订阅不能替代 API key；请填写真实 OpenAI API key。",
        "如果你使用兼容服务，请同时填写 OPENAI_BASE_URL，并按服务要求设置 OPENAI_MODEL。",
      ].join("\n"),
    );
  }

  setDefaultOpenAIKey(apiKey);
  setOpenAIAPI(apiMode);
  setTracingDisabled(false);
  return { apiKey, model, apiMode };
}

export function describeProvider(config: AppConfig): string {
  if (config.baseURL) {
    return `OpenAI-compatible: ${config.baseURL} (${config.apiMode}, model=${config.model})`;
  }

  return `OpenAI API (${config.apiMode}, model=${config.model})`;
}
