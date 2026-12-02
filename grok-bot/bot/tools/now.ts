import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";

export default defineTool({
  description:
    "Return the current time in UTC and Asia/Shanghai. Use when the user asks for the time or date.",
  inputSchema: z.object({}),
  effect: "read",
  async execute() {
    const instant = new Date();
    const utc = instant.toISOString();
    const shanghai = new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Shanghai",
      dateStyle: "full",
      timeStyle: "long",
    }).format(instant);
    return { utc, shanghai, label: "Asia/Shanghai" };
  },
});
