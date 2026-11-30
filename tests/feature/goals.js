// Goals (Nov 30, 2026): a past day keeps the goal it was read under; custom daily / yearly numbers.
const __E=require('../env');
const { chromium } = require('playwright');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0; const ok=(n,c,x)=>{ console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' '+JSON.stringify(x):'')); if(!c) fails++; };
(async()=>{
  const b=await chromium.launch({});
  const ctx=await b.newContext({viewport:{width:390,height:780}, serviceWorkers:'block', hasTouch:true, isMobile:true});
  await ctx.route(/cdnjs/,r=>r.fulfill({path:__E.NM+'jszip/dist/jszip.min.js',contentType:'application/javascript'}));
  await ctx.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1200);
  await pg.evaluate(()=>{
    const d=n=>{ const x=new Date(); x.setDate(x.getDate()-n); return dayKey(x); };
    LS.set('stats',{[d(1)]:{ms:17*60000,words:900,goal:15},[d(2)]:{ms:17*60000,words:900}});
    S.goalLegacy=15; S.goalMins=20; saveSettings(); showView('stats'); renderStats(); });
  await sleep(500);
  ok('yesterday read 17 under a 15 goal stays met after the goal becomes 20', await pg.evaluate(()=>{ const b=[...document.querySelectorAll('.bars .b i')]; return b[5].classList.contains('met'); }));
  ok('a day with no saved goal uses the goal in force when this shipped', await pg.evaluate(()=>[...document.querySelectorAll('.bars .b i')][4].classList.contains('met')));
  ok('streak counts both past days', await pg.evaluate(()=>[...document.querySelectorAll('.tile')].find(t=>/in a row/.test(t.textContent)).querySelector('.v').textContent==='2'));
  // custom daily goal
  await pg.fill('#goalCustom','25'); await pg.dispatchEvent('#goalCustom','change'); await sleep(400);
  ok('custom daily goal saved', await pg.evaluate(()=>S.goalMins===25 && $('#goalCustom').value==='25'));
  ok('past days unchanged by it', await pg.evaluate(()=>[...document.querySelectorAll('.bars .b i')][5].classList.contains('met')));
  // reading today stamps the goal on the day
  await pg.evaluate(()=>recordStats(60000,200)); 
  ok('today records its goal', await pg.evaluate(()=>LS.get('stats',{})[dayKey()].goal===25));
  await pg.evaluate(()=>setGoalMins(40));
  ok('changing the goal today updates the day\'s own stamp', await pg.evaluate(()=>LS.get('stats',{})[dayKey()].goal===40));
  // custom yearly goal
  await pg.evaluate(()=>renderStats()); await sleep(300);
  await pg.fill('#yearCustom','18'); await pg.dispatchEvent('#yearCustom','change'); await sleep(400);
  ok('custom year goal saved', await pg.evaluate(()=>S.yearGoal===18 && $('#yearCustom').value==='18'));
  ok('no page errors', !errs.length, errs);
  await b.close(); console.log(fails?'FAILED '+fails:'ALL PASS'); process.exit(fails?1:0);
})();
