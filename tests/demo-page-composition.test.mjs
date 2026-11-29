import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const routes = ['demo-buchen', 'en/book-demo'];

test('demo pages use a focused invitation and explicit form region in both locales', () => {
  for (const route of routes) {
    const source = read(`src/app/${route}/page.tsx`);
    for (const hook of ['quinn-demo-page', 'quinn-demo-intro', 'quinn-demo-form-region', 'quinn-demo-details', 'quinn-demo-person']) assert.ok(source.includes(hook), hook);
    assert.match(source, /<main id="main-content" className="quinn-demo-main">/);
    assert.ok(source.indexOf('quinn-demo-intro') < source.indexOf('quinn-demo-form-region'));
    assert.ok(source.indexOf('quinn-demo-form-region') < source.indexOf('quinn-demo-details'));
    assert.doesNotMatch(source, /lg:pt-24|contents lg:block|order-3|Building2|Sparkles/);
    assert.match(source, /initialSegment=\{segment\}/);
    assert.match(source, /initialInterest=\{intentContent\?\.interest\}/);
    assert.match(source, /heading=\{intentContent\?\.heading\}/);
    assert.match(source, /demoContext=\{\{ intent, segment: segment \|\| "general" \}\}/);
    assert.match(source, /buildSeoAlternates/);
  }
});

test('demo hierarchy and responsive form order are explicitly scoped', () => {
  const css = read('src/app/demo.css');
  assert.match(css, /\.quinn-demo-page \.quinn-demo-points h2/);
  assert.match(css, /form > label, \.quinn-demo-form form > div > label \{ display: block/);
  assert.match(css, /\.quinn-demo-page \.quinn-demo-form h2/);
  assert.match(css, /grid-template-areas: "intro form" "details form"/);
  assert.match(css, /grid-template-areas: "intro" "form" "details"/);
  for (const route of routes) {
    const source = read(`src/app/${route}/demo-booking-tool.tsx`);
    assert.match(source, /className="quinn-demo-form"/);
    assert.match(source, /className="quinn-demo-form quinn-demo-success"/);
    assert.doesNotMatch(source, />CY<|justify-self-end/);
  }
});

test('visual promotion retains real production submission, audience persistence and consent contracts', () => {
  for (const [route, privacyPath] of [['demo-buchen', '/datenschutz'], ['en/book-demo', '/en/privacy']]) {
    const source = read(`src/app/${route}/demo-booking-tool.tsx`);
    assert.match(source, /fetch\("\/api\/demo-requests", \{/);
    assert.match(source, /method: "POST"/);
    assert.match(source, /interest: form\.segment \? `\[\$\{form\.segment === "care" \? "Pflege \/ Care" : "Medizin \/ Medicine"\}\] \$\{form\.interest\}` : form\.interest/);
    assert.match(source, /!response\.ok \|\| result\?\.ok !== true \|\| result\?\.staging === true/);
    assert.match(source, /onSubmit=\{submitDemo\} onInvalidCapture=\{trackValidationError\}/);
    assert.match(source, /type="email"[^\n]*autoComplete="email" required/);
    for (const autocomplete of ['given-name', 'family-name', 'organization']) assert.ok(source.includes(`autoComplete="${autocomplete}"`));
    assert.match(source, /type="checkbox" checked=\{form\.consent\}[^\n]*required/);
    assert.ok(source.includes(`href="${privacyPath}"`));
    assert.match(source, /role="alert"/);
    assert.match(source, /disabled=\{status === "submitting"\}/);
  }
  assert.match(read('src/app/demo-buchen/demo-booking-tool.tsx'), /Anfrage angekommen\.|Quinn mich zu dieser Demo-Anfrage kontaktiert/);
  assert.match(read('src/app/en/book-demo/demo-booking-tool.tsx'), /Request received\.|Quinn may contact me about this demo request/);
});

test('production demo composition excludes staging notices, synthetic restrictions and fabricated outcomes', () => {
  for (const route of routes) {
    const page = read(`src/app/${route}/page.tsx`);
    const form = read(`src/app/${route}/demo-booking-tool.tsx`);
    assert.doesNotMatch(`${page}\n${form}`, /StagingPrivacyNotice|staging-privacy-notice|Staging-Test|Staging-Vorschau|Staging preview|Staging test|staging test|example\.invalid|synthetic|synthetisch|Keine Kontaktaufnahme|No contact will follow|No contact or email/);
    assert.doesNotMatch(form, /pattern=|autoComplete="off"|data\?\.staging|setTimeout/);
  }
  assert.doesNotMatch(read('src/app/demo.css'), /quinn-demo-test-note|staging/i);
});
