import { benchmark } from "./public/retrieval.mjs";
import { readFileSync } from "node:fs";
const model = process.env.OLLAMA_MODEL;
async function generate(question, hits) {
  const context = hits.map((h) => "[" + h.id + "] " + h.text).join("\n");
  const res = await fetch("http://127.0.0.1:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      stream: false,
      options: { temperature: 0 },
      prompt:
        "Use only the supplied sources. Answer briefly and cite the correct bracketed ID.\n" +
        context +
        "\nQuestion: " +
        question,
    }),
    signal: AbortSignal.timeout(120000),
  });
  if (!res.ok) throw Error("Local inference failed: " + res.status);
  const body = await res.json();
  if (!body.response?.trim()) throw Error("Empty model response");
  return body.response;
}
const file = process.argv[2];
const suite = file ? JSON.parse(readFileSync(file, "utf8")) : {};
const result = await benchmark(
  model ? generate : undefined,
  suite.cases,
  suite.documents,
);
console.log(
  JSON.stringify({ model: model || "extractive", ...result }, null, 2),
);
if (result.recall3 < 0.9 || result.stats.Regressions > 0) process.exitCode = 1;
