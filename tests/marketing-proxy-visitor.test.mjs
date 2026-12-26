import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";

async function forward(env, headers) {
  const source = readFileSync(new URL("../src/lib/marketing-proxy.ts", import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const calls = [];
  const compiledModule = { exports: {} };
  vm.runInNewContext(compiled, {
    module: compiledModule, exports: compiledModule.exports, process: { env }, Response, AbortSignal, TextEncoder,
    fetch: async (url, options) => { calls.push({ url, headers: options.headers }); return new Response("{}", { status: 429 }); }
  });
  const request = new Request("https://quinnhealth.de/api/demo-requests", { headers });
  const response = await compiledModule.exports.forwardMarketingRequest("/api/demo-requests", {}, request);
  return { response, sent: calls[0].headers };
}

test("proxy forwards the visitor address together with the shared secret", async () => {
  const { response, sent } = await forward({ MARKETING_PROXY_SECRET: "secret" }, { "x-real-ip": "203.0.113.7" });
  assert.equal(sent["x-quinn-client-ip"], "203.0.113.7");
  assert.equal(sent["x-quinn-proxy-secret"], "secret");
  assert.equal(response.status, 429);
  assert.doesNotMatch(await response.text(), /secret/);
});

test("proxy sends no visitor headers without a configured secret and ignores client-supplied ones", async () => {
  const { sent } = await forward({}, { "x-real-ip": "203.0.113.7", "x-quinn-client-ip": "1.2.3.4", "x-quinn-proxy-secret": "x" });
  assert.equal(sent["x-quinn-client-ip"], undefined);
  assert.equal(sent["x-quinn-proxy-secret"], undefined);
});
