import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('shared marketing chrome is no longer styled only on the homepage',()=>{
 const css=read('src/app/globals.css');
 assert.doesNotMatch(css,/\.taste-home \.quinn-site-(?:header|footer)/);
 assert.match(css,/\.quinn-site-header details:not\(\[open\]\)/);
 assert.match(read('src/app/editorial.css'),/\.quinn-editorial-page h1/);
 assert.match(css,/--site-margin:/);
});
test('product and solution families opt into shared editorial design',()=>{
 for(const p of ['solution-hub.tsx','product-pages.tsx'])assert.match(read('src/components/marketing/'+p),/quinn-editorial-page/);
});
test('all public route templates use editorial shell or the approved homepage',()=>{
 function walk(path){return readdirSync(new URL('../'+path,import.meta.url),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path+'/'+e.name):e.name==='page.tsx'?[path+'/'+e.name]:[])}
 for(const file of walk('src/app')){if(file==='src/app/staging/page.tsx')continue;assert.match(read(file),/quinn-editorial-page|EqualPillarLanding|SeoLandingPage|SolutionHub|ProductOverview|ProductReview|CareUseCase|GuideHub|GuideArticlePage/,file)}
 for(const file of ['src/app/demo-buchen/page.tsx','src/app/en/book-demo/page.tsx','src/app/demo-buchen/demo-booking-tool.tsx','src/app/en/book-demo/demo-booking-tool.tsx'])assert.doesNotMatch(read(file),/font-serif/);
});
test('journey intro has a shrinkable single mobile grid track',()=>{
 assert.match(read('src/app/ueber-uns/unsere-reise/page.tsx'),/grid min-w-0 grid-cols-1 gap-8/);
});
test('shared action component uses calm readable button styling',()=>{
 assert.match(read('src/components/ui/button.tsx'),/rounded-\[7px\]/);
 assert.doesNotMatch(read('src/components/ui/button.tsx'),/whitespace-nowrap rounded-xl/);
});
