import { defineEval } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "The now tool returns UTC and Asia/Shanghai timestamps.",
  async test(t) {
    await t.send("What time is it right now? Use the now tool.");
    t.succeeded();
    t.calledTool("now");
  },
});
