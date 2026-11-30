// Bookmarks live in the text (Nov 30, 2026): added between words, side by side, tap to edit, hold + drag by word.
const __E=require('../env');
const { chromium } = require('playwright');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0; const ok=(n,c,x)=>{ console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' '+JSON.stringify(x):'')); if(!c) fails++; };
(async()=>{
  const b=await chromium.launch({});
  const ctx=await b.newContext({viewport:{width:390,height:780}, serviceWorkers:'block', hasTouch:true, isMobile:true});
  await ctx.addInitScript(()=>{window.__toozKeepSample=true});
  await ctx.route(/cdnjs/,r=>r.fulfill({path:__E.NM+'jszip/dist/jszip.min.js',contentType:'application/javascript'}));
  await ctx.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1200);
  for(const mode of ['scroll','pages']){
    await pg.evaluate(()=>{ const m=LIB.find(x=>x.id==='shelf-gatsby'); if(m) m.bookmarks=[]; });
    await pg.evaluate(async m=>{ S.mode=m; await openDoc('shelf-gatsby'); R.meta.bookmarks=[]; await goTo(400,true); }, mode); await sleep(900);
    await pg.evaluate(()=>setChrome(true)); await sleep(300);
    ok(mode+': the button is a plain add (plus, never filled)', await pg.evaluate(()=>!$('#rMark').classList.contains('on') && !!$('#rMark svg path:nth-of-type(2)')));
    await pg.click('#rMark'); await sleep(500); await pg.click('#rMark'); await sleep(900);
    const n=await pg.evaluate(()=>({bm:R.meta.bookmarks.length, ibm:document.querySelectorAll('.ibm').length, same:R.meta.bookmarks[0].i===R.meta.bookmarks[1].i}));
    ok(mode+': two bookmarks sit side by side in the text', n.bm===2 && n.ibm===2 && n.same, n);
    ok(mode+': the button is still not filled', await pg.evaluate(()=>!$('#rMark').classList.contains('on')));
    const between=await pg.evaluate(()=>{ const m=document.querySelector('.ibm'); let n=m.nextElementSibling; while(n&&n.matches('.ibm')) n=n.nextElementSibling; return !!n && n.tagName==='W' && idxOf(n)===R.meta.bookmarks[0].i; });
    ok(mode+': markers sit right before their word', between);
    // tap: edit sheet with custom colour
    await pg.evaluate(()=>setChrome(false)); await sleep(200);
    const box=await pg.evaluate(()=>{ const r=document.querySelector('.ibm').getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; });
    await pg.mouse.click(box.x,box.y); await sleep(500);
    ok(mode+': tapping a bookmark opens its editor with a custom colour', await pg.evaluate(()=>!$('#sheet').hidden && !!$('#bmColor')));
    await pg.evaluate(()=>{ const i=$('#bmColor'); i.value='#112233'; i.dispatchEvent(new Event('input',{bubbles:true})); }); await sleep(500);
    ok(mode+': custom colour applies', await pg.evaluate(()=>R.meta.bookmarks.some(b=>b.c==='#112233')));
    await pg.evaluate(()=>closeSheet()); await sleep(600);
    // drag the first marker onto a later word
    const mv=await pg.evaluate(()=>{ const m=document.querySelectorAll('.ibm')[0]; const mr=m.getBoundingClientRect(); const ws=[...document.querySelectorAll('w')].filter(w=>{ const r=w.getBoundingClientRect(); return r.top>mr.bottom+20 && r.bottom<innerHeight-120 && r.left>20 && r.right<innerWidth-20; }); const w=ws[6]; const r=w.getBoundingClientRect(); return {sx:mr.x+mr.width/2, sy:mr.y+mr.height/2, tx:r.left+2, ty:r.y+r.height/2, want:idxOf(w), k:+m.dataset.k, k0:R.meta.bookmarks[+m.dataset.k].i}; });
    await pg.mouse.move(mv.sx,mv.sy); await pg.mouse.down(); await sleep(520);
    await pg.mouse.move((mv.sx+mv.tx)/2,(mv.sy+mv.ty)/2,{steps:4}); await pg.mouse.move(mv.tx,mv.ty,{steps:4}); await sleep(100);
    await pg.mouse.up(); await sleep(1200);
    const after=await pg.evaluate(k=>({i:R.meta.bookmarks.find(b=>b.c==='#112233')?.i, n:document.querySelectorAll('.ibm').length, dom:(()=>{ const m=[...document.querySelectorAll('.ibm')].find(m=>R.meta.bookmarks[+m.dataset.k].c==='#112233'); let n=m.nextElementSibling; while(n&&n.matches('.ibm')) n=n.nextElementSibling; return idxOf(n); })()}), mv.k);
    ok(mode+': dragged bookmark moved on by words, text and data agree', after.i>mv.k0 && after.i<=mv.want && after.n===2 && after.dom===after.i, [after,mv.want,mv.k0]);
    ok(mode+': never inside a word', await pg.evaluate(()=>[...document.querySelectorAll('.ibm')].every(m=>m.parentElement.tagName==='P'||m.parentElement.tagName.startsWith('H')||m.parentElement.tagName==='LI')));
    // remove from the editor
    await pg.evaluate(()=>{ const m=document.querySelector('.ibm'); bmEdit(R.meta,R.meta.bookmarks[+m.dataset.k]); }); await sleep(400);
    await pg.click('#sheet [data-act=bmrm]'); await sleep(900);
    ok(mode+': removing takes it out of the text', await pg.evaluate(()=>R.meta.bookmarks.length===1 && document.querySelectorAll('.ibm').length===1));
    await pg.evaluate(()=>closeReader&&closeReader()); await sleep(400);
  }
  ok('no page errors', !errs.length, errs);
  await b.close(); console.log(fails?'FAILED '+fails:'ALL PASS'); process.exit(fails?1:0);
})();
