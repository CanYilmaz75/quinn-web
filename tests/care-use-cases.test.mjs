import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import ts from 'typescript';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('care use cases retain existing SIS URLs and add paired handover pages',()=>{
 for(const [path,locale,kind] of [['anwendungen/sis-aufnahme','de','sis'],['en/use-cases/sis-intake','en','sis'],['anwendungen/schichtuebergabe','de','handover'],['en/use-cases/care-handover','en','handover']]){
  const source=read(`src/app/${path}/page.tsx`);assert.match(source,new RegExp(`<CareUseCase locale="${locale}" kind="${kind}"`));assert.match(source,/buildSeoAlternates/);
 }
 const content=read('src/content/public-site.ts');assert.match(content,/\["\/anwendungen\/schichtuebergabe", "\/en\/use-cases\/care-handover"\]/);
});
test('care use cases are discoverable without orphaning the new handover route',()=>{
 for(const file of ['src/components/layout/site-header.tsx','src/components/layout/site-footer.tsx','src/components/marketing/solution-hub.tsx']){
 const source=read(file);assert.match(source,/\/anwendungen\/schichtuebergabe/);assert.match(source,/\/en\/use-cases\/care-handover/);}
});
function render(locale,kind){
 const source=read('src/components/marketing/care-use-case.tsx');
 const output=ts.transpileModule(source,{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS}}).outputText;
 const local=createRequire(import.meta.url),loaded={exports:{}};
 function requireModule(name){
  if(name==='next/link')return {default:'a'};
  if(name.endsWith('.module.css'))return {default:new Proxy({},{get:(_,key)=>String(key)})};
  if(name.includes('site-header'))return {SiteHeader:()=>null};
  if(name.includes('site-footer'))return {SiteFooter:()=>null};
  if(name.includes('tracked-demo-link'))return {TrackedDemoLink:({children,href,...props})=>createElement('a',{href,'data-locale':props.locale},children)};
  if(name==='@/content/public-site')return {buildFaqJsonLd:items=>({'@type':'FAQPage',mainEntity:items})};
  return local(name);
 }
 new Function('require','module','exports',output)(requireModule,loaded,loaded.exports);
 return renderToStaticMarkup(createElement(loaded.exports.CareUseCase,{locale,kind}));
}
test('all use cases render readable fictional source/draft, review boundaries and correct conversion context',()=>{
 for(const locale of ['de','en'])for(const kind of ['sis','handover']){
  const html=render(locale,kind);
  assert.match(html,locale==='de'?/Fiktives Beispiel/:/Fictional example/);
  assert.match(html,locale==='de'?/ungeprüft/:/unreviewed/);
  assert.equal((html.match(/<h1/g)||[]).length,1);
  assert.equal((html.match(/<details/g)||[]).length,5);
  assert.match(html,/lang="de"/);assert.match(html,/<blockquote/);assert.match(html,/<dl/);
  assert.match(html,new RegExp(`intent=${kind}&amp;segment=care`));
  assert.doesNotMatch(html,/<audio|<button|MediaRecorder|DSGVO-konform|garantierte Zeitersparnis/);
  if(kind==='handover')for(const heading of ['Anlass','Beobachtung','Angaben des Bewohners','Durchgeführte Maßnahmen','Reaktion / Verlauf','Weiteres Vorgehen'])assert.ok(html.includes(heading),heading);
 }
});
test('handover intent remains a controlled, localized demo choice',()=>{
 const source=read('src/lib/demo-intent.ts');assert.match(source,/handover/);assert.match(source,/interest: "Übergabe und fachliche Prüfung"/);assert.match(source,/interest: "Handoff and professional review"/);
});
