import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("both privacy pages disclose live audio, transfers, retention and device storage", () => {
  const de = read("src/app/datenschutz/page.tsx");
  const en = read("src/app/en/privacy/page.tsx");
  for (const fact of [/während des Gesprächs an OpenAI/, /nicht auf die EU beschränkt/, /spätestens sechs Monate/, /unverschlüsselte Sicherungskopie/]) assert.match(de, fact);
  for (const fact of [/transmitted to OpenAI while/, /not limited to the EU/, /no later than six months/, /unencrypted backup copy/]) assert.match(en, fact);
  assert.equal((de.match(/title: `\d+\./g) ?? []).length, (en.match(/\[`\d+\./g) ?? []).length);
});
