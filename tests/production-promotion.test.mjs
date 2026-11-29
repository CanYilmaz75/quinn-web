import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
import {createRequire} from 'node:module';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('complete presentation promotion preserves production isolation and indexing',()=>{
 const files=[];const walk=dir=>{for(const e of fs.readdirSync(new URL('../'+dir,import.meta.url),{withFileTypes:true})){const p=dir+'/'+e.name;if(e.isDirectory())walk(p);else if(/\.(tsx?|css)$/.test(p))files.push(p);}};walk('src');
 const source=files.map(read).join('\n');
 assert.doesNotMatch(source,/StagingPrivacyNotice|staging-receipts|quinn:staging-conversion|@example\.invalid|Zur Testumgebung|Test environment|Staging-Test|index: false/);
 assert.match(read('src/app/layout.tsx'),/<ConsentAwareAnalytics \/>/);
 assert.match(read('src/app/layout.tsx'),/editorial\.css/);
 assert.match(read('src/lib/marketing-proxy.ts'),/app\.quinnhealth\.de/);
 assert.match(read('src/lib/public-config.ts'),/https:\/\/quinnhealth\.de/);
 assert.match(read('src/app/robots.ts'),/allow: "\/"/);
 assert.doesNotMatch(read('next.config.ts'),/noindex/);
 assert.equal(fs.existsSync(new URL('../src/app/loading.tsx',import.meta.url)),false);
 assert.equal(fs.existsSync(new URL('../src/app/staging/page.tsx',import.meta.url)),false);
 for(const locale of ['de','en']){
  const path=locale==='de'?'src/app/demo-buchen/demo-booking-tool.tsx':'src/app/en/book-demo/demo-booking-tool.tsx';
  assert.match(read(path),/interest: form.segment \?/);
  assert.match(read(path),/result\?\.ok !== true/);
 }
});
function load(p){const compiledModule={exports:{}};const output=ts.transpileModule(read(p),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;new Function('require','module','exports',output)(createRequire(import.meta.url),compiledModule,compiledModule.exports);return compiledModule.exports;}
test('patched Zod preserves public validation and serialized issue contracts',()=>{
 const {demoRequestSchema}=load('src/schemas/demo-request.ts');
 const good={firstName:'QA',lastName:'Synthetic',email:' QA@EXAMPLE.COM ',organisation:'QA organisation',interest:'Pflegeaufnahme und SIS',consent:true,segment:'care'};
 const result=demoRequestSchema.safeParse(good);assert.equal(result.success,true);assert.equal(result.data.email,'qa@example.com');assert.equal(result.data.locale,'de');
 for(const changes of [{email:'invalid'},{consent:false},{interest:'a'},{website:'spam'},{segment:'unknown'}]){
  const result=demoRequestSchema.safeParse({...good,...changes});assert.equal(result.success,false);assert.ok(result.error.issues.length);assert.ok(JSON.parse(JSON.stringify(result.error.issues))[0].path.length);
 }
 const {newsletterSignupSchema}=load('src/schemas/newsletter.ts');assert.equal(newsletterSignupSchema.safeParse({email:'qa@example.com'}).success,true);assert.equal(newsletterSignupSchema.safeParse({email:'nope'}).success,false);
});
