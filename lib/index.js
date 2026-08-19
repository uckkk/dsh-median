import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "中位数";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "median",
    description: "计算一组数字的中位数。",
    parameters: {"numbers":{"type":"array","required":true,"items":{"type":"number"},"description":"数字数组"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const s = [...a.numbers].sort((x, y) => x - y); const m = s.length >> 1; return { output: s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2 }; })(args),
  }));
}

export { apply, inject, name };
