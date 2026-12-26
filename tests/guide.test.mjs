import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
function load(file) {
  const compiled = { exports: {} };
  const source = ts.transpileModule(read(file), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(source, { module: compiled, exports: compiled.exports, require: (id) => load(`src/${id.slice(2)}.ts`) });
  return compiled.exports;
}

const { guideArticles } = load("src/content/guide.ts");
const { forbiddenPublicClaims, siteUrl } = load("src/content/public-site.ts");
const textOf = (value) => typeof value === "string" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(textOf) : [];

test("guide articles have unique, search-ready metadata", () => {
  assert.ok(guideArticles.length >= 13);
  for (const key of ["slug", "metaTitle", "description", "title"]) {
    assert.equal(new Set(guideArticles.map((article) => article[key])).size, guideArticles.length, key);
  }
  for (const article of guideArticles) {
    assert.match(article.slug, /^[a-z0-9-]+$/);
    assert.ok(article.metaTitle.length <= 60, `${article.slug} title ${article.metaTitle.length}`);
    assert.ok(article.description.length >= 110 && article.description.length <= 160, `${article.slug} description ${article.description.length}`);
    assert.ok(!Number.isNaN(Date.parse(article.updated)) && article.updated >= article.published);
  }
});

test("guide articles carry real content, sources and working internal links", () => {
  const slugs = new Set(guideArticles.map((article) => article.slug));
  for (const article of guideArticles) {
    const words = textOf([article.answer, article.sections, article.faq]).join(" ").split(/\s+/).length;
    assert.ok(words >= 450, `${article.slug} has ${words} words`);
    assert.ok(article.sources.length > 0 && article.sources.every(([, url]) => url.startsWith("https://")), article.slug);
    assert.ok(article.related.length >= 3 && article.related.every((slug) => slugs.has(slug) && slug !== article.slug), article.slug);
    assert.ok(fs.existsSync(new URL(`../src/app${article.product.href}/page.tsx`, import.meta.url)), article.product.href);
    assert.match(article.demoHref, /^\/demo-buchen\?.*segment=(care|medicine)$/);
  }
  for (const slug of slugs) assert.ok(guideArticles.some((article) => article.related.includes(slug)), `${slug} is not linked from another article`);
});

test("guide copy keeps the public claim boundary", () => {
  const copy = textOf(guideArticles).join("\n");
  for (const claim of forbiddenPublicClaims) assert.ok(!copy.toLowerCase().includes(claim.toLowerCase()), claim);
  assert.doesNotMatch(copy, /\d+\s?(%|Prozent)|DSGVO-konform|garantiert|vollautomatisch/i);
});

test("guide is indexable and visible, but stays out of the main navigation", () => {
  const pages = [read("src/app/ratgeber/page.tsx"), read("src/app/ratgeber/[slug]/page.tsx"), read("src/components/marketing/guide-article.tsx"), read("src/components/marketing/guide-article.module.css")].join("\n");
  assert.doesNotMatch(pages, /noindex|index: false|display: none|visibility: hidden|sr-only/);
  assert.doesNotMatch(read("src/components/layout/site-header.tsx"), /ratgeber/i);
  assert.match(read("src/components/layout/site-footer.tsx"), /\["Ratgeber", "\/ratgeber"\]/);

  const urls = load("src/app/sitemap.ts").default().map((entry) => entry.url);
  assert.equal(new Set(urls).size, urls.length);
  for (const path of ["/ratgeber", ...guideArticles.map((article) => `/ratgeber/${article.slug}`)]) assert.ok(urls.includes(`${siteUrl}${path}`), path);
});
