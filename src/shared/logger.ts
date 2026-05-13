import type { AppConfig } from "./config.js";

export function printLessonHeader(title: string, config: AppConfig): void {
  console.log(`\n== ${title} ==`);
  console.log(`Provider: ${config.baseURL ? config.baseURL : "OpenAI API"}`);
  console.log(`Model: ${config.model}`);
  console.log("");
}

export function printInput(input: string): void {
  console.log("User input:");
  console.log(input);
  console.log("");
}

export function printOutput(output: unknown): void {
  console.log("Agent output:");
  if (typeof output === "string") {
    console.log(output);
    return;
  }

  console.log(JSON.stringify(output, null, 2));
}

export function handleLessonError(error: unknown): never {
  const message = error instanceof Error ? error.message : String(error);
  console.error("\nLesson failed:");
  console.error(message);
  process.exit(1);
}
