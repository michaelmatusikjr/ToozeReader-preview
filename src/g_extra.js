/* ---------- version and what's new ---------- */
const APP_VERSION='2026.11.30.3';
const WHATSNEW=[
  ['Bookmarks live in the text','The bookmark button now simply adds a bookmark, and it appears right in the text between words. Add two and they sit side by side. Press and hold one to drag it elsewhere (it moves from word to word), or tap it to change its colour (now with a colour picker) and the character inside it, or to remove it.'],
  ['Your own goal numbers','In Stats you can type any number of minutes for your daily goal, and any number of books for the year. A day also keeps the goal it had: if your goal was 15 and you read 17, that day stays “met” even after you raise the goal to 20.'],
  ['The keyboard stays out of the way','When the on-screen keyboard opens, the box you are typing in moves up above it.'],
  ['A simpler contents sheet','The list icon now opens one sheet with three on/off pills: Contents, Bookmarks and Notes. Turn on any one, two or all three. Search sits under the pills, and its filter button appears once you start typing and lists only the chapters that contain what you searched for. The pills and search stay put while the list scrolls. The Wheels option is gone.'],
  ['Six themes, and your pick for Match phone','Settings → Themes now holds up to six, with a new “Wild and crazy” one. Choose Match phone to pick which theme is used when your phone is in light mode and which in dark mode. Switch theme at night still wins. Switches also slide smoothly when settings redraw.'],
  ['Your own themes','Settings → Themes holds up to six themes. Tap one to use it, tap its pencil to change its page, text and accent colours (you see it change as you pick), or tap + to make a new one. Any theme can be changed or deleted. The whole app, not just the page, now takes on your theme. “Switch theme at night” is here too and picks from your themes.'],
  ['See and clear what’s stored','Settings → Storage lists everything Tooz keeps on your phone, biggest first: each book, each book’s saved audio and each voice. Swipe one to the left to delete it; Undo brings it back. A starter-shelf book keeps your notes and place and simply downloads again when you open it.'],
  ['A tidier Notes tab','Each book is now one row showing how many highlights and notes it has and the latest one. Tap a book to open it up. Once you have a few, a search at the top finds any highlight, note or bookmark across all your books.'],
  ['Mark your bookmarks','Tap a bookmark’s icon (in a book’s contents or in Notes) to put one letter, number or emoji inside it and give it a colour. “Bookmarked” now offers Mark to do it straight away.'],
  ['A goal circle you can trust','The small goal circle in a book only closes when you’ve actually reached your goal; before that a gap always shows.'],
  ['Small touches','Stats bars grow in when you see them, a book you delete or archive shrinks away from the library, and the bookmark button drops in when you tap it.'],
  ['Better EPUB import','Numbered lists keep their numbers, nested lists and indented poetry lines are indented, maths keeps its text, and printed page numbers, “↩” links and hidden hyphens no longer end up in the text. (For books you add from now on.)'],
  ['Your Bible’s own preferences','In Bibles with a Preferences page, like the ESV, the [Yes] / [No] choices work: red or black words of Christ, and cross-reference letters, footnote markers and verse numbers shown or hidden. Each Bible keeps its own choices. (For red letters in a Bible you added before, add it again.)'],
  ['Tap a Bible reference','In any book, references like “Isa. 26:8” have a faint dotted line under them. Tap one to read the verse from your Bible right there; Read it in context opens the Bible at that verse. Works with Bibles you add yourself, like an ESV EPUB. In a study Bible, tap a cross-reference letter, then any reference in the note.'],
  ['Back to where you were','After any jump within a book, “‹ Back to …” appears at the top (below the controls when they’re showing). Tap it to go back, or swipe it away; if it tucks itself away after a few minutes, showing the controls brings it back. The verses a reference took you to stay tinted until you go back. When a reference takes you into the Bible, a line under the header says “‹ <the book you came from>”; tap it to go back.'],
  ['Today’s goal','If you’ve set a daily reading goal, a small circle at the bottom right of the page fills as you read (with the controls hidden). Tap it to see your minutes today and your goal. When you reach the goal, the drop swells into a soft blob at the bottom of the page and stretches out to celebrate; tap the circle after that to see it again.'],
  ['Opens where you left off','If you leave Tooz from inside a book, it opens straight back into that book next time. Leave from the library and it opens the library.'],
  ['Exact quotes','Copied and shared quotes from the Bible now say “John 3:16–18 (KJV)”; from other books they name the part and chapter.'],
  ['Messages at the top','Little messages like “Bookmarked” now drop in at the top of the screen in your theme’s colours (in a book, the page’s colours), and you can flick them away up or to the side.'],
  ['Contents and notes in one place','The list icon at the top of a book opens one sheet with two tabs. Contents shows your bookmarks right where they fall between the chapters (switch between both, contents only or bookmarks only), searches the whole book, and the filter icon narrows it to one part. Notes holds this book’s highlights and notes with their own search. The separate notes and search buttons are gone, and the drop marks the chapter you’re in.'],
  ['Type a Bible reference','In a Bible, type a reference like “jn 3:16” or “rev 22 3” in the contents search and the first result takes you straight there.'],
  ['The drop','The accent colour is now one living drop. It rests on the tab bar under your current tab and slides to the next tab when you switch. In Pages and Scroll it is your progress in a book: with the controls up it is the scrubber’s handle, and when they hide it drips down to ride along the bottom edge. Leaving the book, it travels on to the tab you go to. Selected options in settings and in Aa flow from the old choice to the new one; theme swatches and fonts get a ring that slides across.'],
  ['Page info no longer covers text','With the controls hidden, the page number and time left at the bottom sit below the last line instead of on top of it.'],
  ['Where you left off, in Scroll','Whenever you leave a book in Scroll mode, even for a moment, the page shows a tear when you come back: what you’d read sits above it, marked Previously read, and the tear is in the middle of the screen so you can pick up right below it.'],
  ['One pause for an ellipsis','Three dots in a row (..., . . . or …) are read as a single pause instead of three.'],
  ['Delete bookmarks with a swipe','In Notes → Bookmarks, swipe a bookmark to the left and tap Delete. Undo brings it back.'],
  ['Shorter pauses between sentences','When a natural voice reads live, the only pause between sentences is the moment it takes to move to the next one. Saved audio (Listen offline) keeps a short, even pause.'],
  ['Supertonic voices removed','The Supertonic test voices were too slow on iPhone, so they’re gone and their download is deleted. The natural voices are the Piper voices again.'],
  ['Listen offline','Download a book’s audio with a natural voice (Voice → Listen offline). Saved audio keeps playing with the screen locked, with controls on the lock screen, and can be saved as one MP3 per chapter to play in other apps, even with Tooz closed.'],
  ['Smoother reading aloud','Natural voices now read one sentence at a time with even pauses: the same short pause after every sentence, a longer one between paragraphs and around headings. Long sentences break at a comma instead of mid-phrase, and the speed setting is given to the voice itself, so faster reading still sounds natural.'],
  ['Abbreviations read letter by letter','Read aloud now spells out initials like NIV, KJV, ESV, NASB, FBI and CIA, while words like NASA and FEMA are still said as words.'],
  ['Highlight up to a dash','Words joined by a dash, like “me—and”, are now separate words, and a highlight can stop just before the dash. Books you already have update the first time you open them; your place, highlights and bookmarks stay put.'],
  ['Pauses at dashes and semicolons','Read aloud pauses at a dash the way it does at a comma, and at a semicolon the way it does at the end of a sentence.'],
  ['Verse ranges','“Phil. 3:7–8” is read as “Philippians chapter 3 verses 7 through 8” again; number ranges are kept as one word again, including in Speed mode.'],
  ['References before a dash','Read aloud now says “Isaiah chapter 26 verse 8” even when the reference is followed straight away by a dash.']
];
function whatsNewSheet(){
  openSheet('What’s new in Tooz', `<p class="note" style="margin-top:0">Version ${APP_VERSION}</p>
    <div class="wn">${WHATSNEW.map(([h,t])=>`<div class="wn-i"><b>${h}</b><div class="small">${t}</div></div>`).join('')}</div>
    <button class="btn primary block" type="button" data-act="ok">Got it</button>`, { ok:closeSheet });
}
/* shown once after an update; never on the very first launch */
function checkUpdated(hadData){
  const seen=LS.get('seenVer','');
  LS.set('seenVer',APP_VERSION);
  if(hadData && seen!==APP_VERSION) setTimeout(()=>{ if($('#sheet').hidden && $('#v-reader').hidden) whatsNewSheet(); else toast('Tooz was updated', {label:'What’s new', fn:whatsNewSheet}, 8000); }, 900);
}

/* ---------- storage used ---------- */
const fmtBytes=n=>n<1024?Math.round(n)+' B':n<1048576?Math.round(n/1024)+' KB':n<1073741824?(n/1048576).toFixed(n<10485760?1:0)+' MB':(n/1073741824).toFixed(1)+' GB';
function sizeOf(x){
  if(x==null) return 0;
  if(x instanceof Blob) return x.size;
  if(ArrayBuffer.isView(x)) return x.byteLength;
  if(typeof x==='string') return x.length*2;
  if(Array.isArray(x)){ let n=0; for(const v of x) n+= typeof v==='string'? v.length*2+8 : typeof v==='number'? 8 : sizeOf(v); return n; }
  if(typeof x==='object'){ let n=0; for(const k in x) n+=sizeOf(x[k]); return n; }
  return 8;
}
async function bookBytes(id){
  const t=await Store.get('texts',id).catch(()=>null); if(!t) return 0;
  let n=0; for(const k of ['words','ends','blocks','wf','notes','breaks','chapters']) n+=sizeOf(t[k]);
  for(const f of (t.images&&t.images.files)||[]) n+= f.blob?f.blob.size:(f.data||'').length;
  for(const f of (t.font&&t.font.faces)||[]) n+= f.blob?f.blob.size:(f.data||'').length;
  return n;
}
async function storageSummary(el, short){
  el=el||$('#storeUse'); if(!el) return;
  try{
    if(navigator.storage&&navigator.storage.estimate){ const e=await navigator.storage.estimate(); el.innerHTML= short? `<b>${fmtBytes(e.usage||0)}</b> on this phone` : `Tooz is using <b>${fmtBytes(e.usage||0)}</b> on this device${e.quota?' (space allowed: about '+fmtBytes(e.quota)+')':''}.`; }
    else el.textContent='This browser doesn’t report how much space Tooz uses.';
  }catch(err){ el.textContent='Couldn’t read storage use.'; }
}
/* Storage: one list of everything kept on the phone, biggest first. Swipe a row left to delete it; the delete itself
   waits until the Undo toast is gone (STG.hide keeps the row out of the list meanwhile), so Undo can't lose anything. */
const STG={hide:new Set(), timers:{}};
async function stgItems(){
  const items=[];
  for(const d of LIB){ if(d.pending) continue; items.push({k:'book:'+d.id, kind:'Book', name:d.title, n:await bookBytes(d.id)}); }
  try{ const root=await navigator.storage.getDirectory(); const a=await root.getDirectoryHandle('audiobooks');
    for await (const [id,h] of a.entries()){ if(h.kind!=='directory') continue; let n=0; for await (const [,f] of h.entries()) if(f.kind==='file') n+=(await f.getFile()).size;
      const d=LIB.find(x=>x.id===id); items.push({k:'audio:'+id, kind:'Saved audio', name:d?d.title:'Removed book', n}); } }catch(e){}
  try{ const root=await navigator.storage.getDirectory(); const dir=await root.getDirectoryHandle('piper'); const sums={};
    for await (const [name,h] of dir.entries()){ const m=h.kind==='file' && name.match(/^(.+?)\.onnx(\.json)?$/); if(m) sums[m[1]]=(sums[m[1]]||0)+(await h.getFile()).size; }
    const known=PIP_VOICES.flatMap(g=>g[1]);
    for(const v in sums){ const kv=known.find(x=>x[0]===v); items.push({k:'voice:'+v, kind:'Voice', name:kv?kv[1]:v, n:sums[v]}); } }catch(e){}
  return items.filter(x=>!STG.hide.has(x.k)).sort((a,b)=>b.n-a.n);
}
async function storageSheet(again){
  if(!again) openSheet('Storage','<p class="note">Adding it up…</p>');
  const items=await stgItems();
  let other=0; try{ for(let k=0;k<localStorage.length;k++){ const key=localStorage.key(k); if(key.startsWith('rf.')) other+=(key.length+(localStorage.getItem(key)||'').length)*2; } }catch(e){}
  if($('#sheet').hidden) return;
  const row=(cls,inner)=>`<div class="li ${cls}" style="cursor:default"><span class="grow" style="min-width:0">${inner[0]}</span><span class="small" style="font-family:var(--f-mono);white-space:nowrap">${inner[1]}</span></div>`;
  openSheet('Storage', `
    <p class="note" style="margin-top:0" id="stgUse"></p>
    <div class="list" id="stgList">${items.map(x=>`<div class="swrow" data-k="${esc(x.k)}"><button class="swdel" type="button" tabindex="-1">Delete</button>${row('swfront',[`<b>${esc(x.name)}</b><span class="small" style="display:block">${x.kind}</span>`, fmtBytes(x.n)])}</div>`).join('')}${row('',['<b>Notes, highlights, settings and reading log</b>', fmtBytes(other)])}</div>`);
  storageSummary($('#stgUse'), true);
  swipeRows($('#stgList'), stgDelete);
}
/* Before a starter-shelf book's download is deleted, remember a few words at each saved place (reading position,
   highlights, bookmarks). If the book later downloads with a different word count (import rules changed since), the
   places are found again by those words (moveToAnchors in fetchShelfBook), so notes don't drift. */
async function keepAnchors(d){
  try{ const t=await Store.get('texts',d.id); if(!t||!t.words) return;
    const idx=new Set(); if(typeof d.pos==='number') idx.add(d.pos); const lp=LS.get('pos.'+d.id,null); if(lp&&typeof lp.pos==='number') idx.add(lp.pos);
    (d.highlights||[]).forEach(h=>{ idx.add(h.s); idx.add(h.e); }); (d.bookmarks||[]).forEach(b=>idx.add(b.i));
    const a={}; for(const i of idx) if(i>=0&&i<t.words.length) a[i]=t.words.slice(i,i+6).join(' ');
    d.reAnc={n:t.words.length, a}; }catch(e){}
}
function moveToAnchors(meta, words){
  const R0=meta.reAnc; delete meta.reAnc; if(!R0 || R0.n===words.length) return;
  const nz=w=>String(w||'').toLowerCase().replace(/[\u00ad]/g,'').replace(/[^\p{L}\p{N}]+/gu,'');
  const key=s=>String(s).split(' ').map(nz).filter(Boolean).slice(0,4).join(' ');
  const memo={};
  const M=i=>{ if(i in memo) return memo[i]; const s=R0.a[i]; const guess=Math.min(words.length-1, Math.round(i*words.length/R0.n)); if(!s) return memo[i]=guess;
    const k=key(s); const W=Math.max(300, Math.round(words.length*0.02)); let best=-1;
    for(let d=0; d<=W && best<0; d++) for(const j of d?[guess-d,guess+d]:[guess]){ if(j<0||j>=words.length) continue; const parts=[]; for(let q=j;q<words.length&&parts.length<4;q++){ const x=nz(words[q]); if(x) parts.push(x); if(q-j>8) break; } if(parts.join(' ')===k){ best=j; break; } }
    return memo[i]= best>=0?best:guess; };
  if(typeof meta.pos==='number') meta.pos=M(meta.pos);
  const lp=LS.get('pos.'+meta.id,null); if(lp && typeof lp.pos==='number'){ lp.pos=M(lp.pos); LS.set('pos.'+meta.id,lp); }
  if(Array.isArray(meta.highlights)) meta.highlights=meta.highlights.map(h=>Object.assign({},h,{s:M(h.s), e:Math.max(M(h.s),M(h.e))}));
  if(Array.isArray(meta.bookmarks)) meta.bookmarks=meta.bookmarks.map(b=>Object.assign({},b,{i:M(b.i)}));
}
function stgCollapse(row){
  if(!row) return; row.style.height=row.offsetHeight+'px'; row.style.transition='height .22s ease'; void row.offsetHeight; row.style.height='0';
  setTimeout(()=>row.remove(), 240);
}
function stgDelete(row){
  const k=row.dataset.k, type=k.slice(0,k.indexOf(':')), id=k.slice(k.indexOf(':')+1);
  let msg, undo, commit; const hide=[k];
  if(type==='book'){
    const d=LIB.find(x=>x.id===id); if(!d) return;
    if(R.meta&&R.meta.id===id&&R.mode) closeReader(true);
    if(d.source && SHELF.some(s=>s.id===id)){   /* starter-shelf book: only the download goes; places and notes stay */
      d.pending={src:d.source}; renderLibrary(); msg='Deleted download of '+d.title;
      undo=()=>{ d.pending=null; renderLibrary(); };
      commit=async()=>{ if(!d.pending) return; await keepAnchors(d); await Store.del('texts',id).catch(()=>{}); BK.cache.delete(id); FTX.delete(id); touch(d); };
    } else {                                    /* a book he added: gone from the library, with its saved audio */
      const at=LIB.indexOf(d); LIB.splice(at,1); renderLibrary(); hide.push('audio:'+id); msg='Deleted '+d.title;
      undo=()=>{ LIB.splice(Math.min(at,LIB.length),0,d); renderLibrary(); };
      commit=()=>removeBook(id);
    }
  } else if(type==='audio'){
    const d=LIB.find(x=>x.id===id); msg='Deleted audio'+(d?' for '+d.title:'');
    undo=()=>{};
    commit=async()=>{ if(TTS.on && TTS.ab && R.meta && R.meta.id===id) ttsStop(); await abDelete(id); };
  } else {
    const kv=PIP_VOICES.flatMap(g=>g[1]).find(x=>x[0]===id); msg='Deleted '+(kv?kv[1]:id)+' voice';
    undo=()=>{};
    commit=async()=>{ if(TTS.on && pipVoice()===id) ttsStop(); await pipRemove(id); };
  }
  for(const h of hide){ STG.hide.add(h); stgCollapse(h===k?row:document.querySelector('#stgList [data-k="'+h+'"]')); }
  STG.timers[k]=setTimeout(async()=>{ delete STG.timers[k]; try{ await commit(); }catch(e){} for(const h of hide) STG.hide.delete(h); }, 5400);
  toast(msg, {label:'Undo', fn:()=>{
    clearTimeout(STG.timers[k]); delete STG.timers[k]; undo(); for(const h of hide) STG.hide.delete(h);
    if(!$('#sheet').hidden && $('#stgList')) storageSheet(true);
  }});
}

/* ---------- search inside every book ---------- */
const FTX=new Map(); /* id -> {s: lower-case text, o: word start offsets} */
async function ftIndex(d){
  if(FTX.has(d.id)) return FTX.get(d.id);
  const t=(R.meta&&R.meta.id===d.id&&R.text)||await Store.get('texts',d.id).catch(()=>null)||fetchText(d); if(!t||!t.words) return null;
  const o=new Int32Array(t.words.length); let s=''; const parts=[];
  let len=0; for(let k=0;k<t.words.length;k++){ o[k]=len; const w=(t.words[k]||'').toLowerCase(); parts.push(w); len+=w.length+1; }
  s=parts.join(' ');
  const x={s,o,t}; FTX.set(d.id,x); return x;
}
const normQ=q=>q.toLowerCase().replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim();
function wordAt(o,pos){ let lo=0,hi=o.length-1; while(lo<hi){ const m=(lo+hi+1)>>1; if(o[m]<=pos) lo=m; else hi=m-1; } return lo; }
const FT_PER_BOOK=25;
async function searchAllBooks(q){
  q=normQ(q); if(q.length<3) return;
  const books=LIB.filter(d=>!d.pending), skipped=LIB.length-books.length;
  openSheet('Search inside books', `<p class="note">Searching ${books.length} book${books.length===1?'':'s'} for “${esc(q)}”…</p>`);
  const res=[]; let total=0;
  for(const d of books){
    const x=await ftIndex(d); if(!x) continue;
    const s=x.s.replace(/[’‘]/g,"'").replace(/[“”]/g,'"'); /* same length as x.s */
    const hits=[]; let p=s.indexOf(q), n=0;
    while(p>=0){ n++; if(hits.length<FT_PER_BOOK) hits.push(wordAt(x.o,p)); p=s.indexOf(q,p+q.length); }
    if(n){ total+=n; res.push({d,x,hits,n}); }
    await new Promise(r=>setTimeout(r,0));
  }
  if($('#sheet').hidden) return;
  res.sort((a,b)=>b.n-a.n);
  const snipOf=(x,i)=>{ const a=Math.max(0,i-8), b=Math.min(x.t.words.length-1,i+14); return (a>0?'…':'')+esc(joinWords(x.t,a,b))+(b<x.t.words.length-1?'…':''); };
  const reEsc=x=>esc(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ /g,'\\s+');
  const rx=new RegExp(q.split("'").map(reEsc).join("(?:&#39;|[’‘])"),'gi');
  const mark=h=>h.replace(rx,m=>'<mark>'+m+'</mark>');
  openSheet('Search inside books', `
    <p class="note" style="margin-top:0">${total?`“${esc(q)}” appears ${total.toLocaleString()} time${total===1?'':'s'} in ${res.length} book${res.length===1?'':'s'}.`:`“${esc(q)}” doesn’t appear in any downloaded book.`}</p>
    ${res.map(r=>`<div class="nbook"><div class="nbook-h"><b>${esc(r.d.title)}</b><span class="small">${r.n.toLocaleString()} match${r.n===1?'':'es'}</span></div>${r.hits.map(i=>`<button class="hlrow ftrow" type="button" data-act="go" data-id="${r.d.id}" data-i="${i}"><span class="bar" style="background:var(--accent)"></span><div class="grow"><div class="t">${mark(snipOf(r.x,i))}</div><div class="where">${esc(chapterName(r.d,i))}${chapterName(r.d,i)?' · ':''}${pctOf(r.d,i)}%</div></div></button>`).join('')}${r.n>r.hits.length?`<p class="note" style="margin:4px 0 0">Showing the first ${r.hits.length} of ${r.n.toLocaleString()}. Open the book and use its search for the rest.</p>`:''}</div>`).join('')}
    ${skipped?`<p class="note">Not searched: ${skipped} book${skipped===1?'':'s'} on your shelf that ${skipped===1?'hasn’t':'haven’t'} been downloaded yet.</p>`:''}`, {
    go:async(b)=>{ closeSheet(); const id=b.dataset.id, i=+b.dataset.i; if(await openDoc(id)!==false){ R.returnTo='library'; goTo(i,true); } }
  });
}

/* ---------- export highlights, notes and bookmarks ---------- */
function exportSheet(src){
  openSheet('Export highlights and notes', `
    <p class="note" style="margin-top:0">Save every highlight, note and bookmark from “${esc(src.title)}” as a document.</p>
    <button class="btn primary block" type="button" data-act="html">Document for reading or printing (.html)</button>
    <button class="btn block" type="button" data-act="txt">Plain text (.txt)</button>
    <p class="note">The .html file opens in Safari or Files and can be printed or saved as a PDF from the share button. Plain text pastes cleanly into Notes or an email.</p>`, {
    html:()=>exportBook(src,'html'), txt:()=>exportBook(src,'txt')
  });
}
/* src is a library book or an archived record */
async function exportData(src){
  const arch=!!src.kept; const items=[];
  if(arch){
    for(const h of src.kept.highlights||[]) items.push({kind:'h', i:h.s, q:h.noteOnly?'':h.q, note:h.note||'', c:h.c, at:h.at});
    for(const b of src.kept.bookmarks||[]) items.push({kind:'b', i:b.i, q:b.q||'', name:b.name||'', at:b.at});
  } else {
    await bookSnips(src);
    for(const h of src.highlights||[]) items.push({kind:'h', i:h.s, q:snip(src,h.s,h.e), note:h.note||'', c:h.c, at:h.at});
    for(const b of src.bookmarks||[]) items.push({kind:'b', i:b.i, q:snip(src,b.i,b.i+11), name:b.name||'', at:b.at});
  }
  items.sort((a,b)=>a.i-b.i);
  const ch=i=>arch?'':chapterName(src,i);
  const groups=[]; for(const it of items){ const c=ch(it.i); if(!groups.length || groups[groups.length-1].c!==c) groups.push({c, L:[]}); groups[groups.length-1].L.push(it); }
  return {items, groups, pct:i=>src.count?pctOf(src,i):null};
}
async function exportBook(src, fmt){
  const {items, groups, pct}=await exportData(src);
  const nH=items.filter(x=>x.kind==='h'&&x.q).length, nN=items.filter(x=>x.note).length, nB=items.filter(x=>x.kind==='b').length;
  const day=new Date().toLocaleDateString([], {month:'long', day:'numeric', year:'numeric'});
  const sum=`${nH} highlight${nH===1?'':'s'}, ${nN} note${nN===1?'':'s'}, ${nB} bookmark${nB===1?'':'s'}`;
  const where=it=>{ const p=pct(it.i); return [p!=null?p+'%':'', it.at?fmtDay(it.at):''].filter(Boolean).join(' · '); };
  let out, type, ext;
  if(fmt==='txt'){
    const L=[src.title, src.author?'by '+src.author:'', 'Exported from Tooz eReader on '+day+' · '+sum, ''];
    for(const g of groups){ if(g.c) L.push('', '== '+g.c+' ==', '');
      for(const it of g.L){
        if(it.kind==='b') L.push('[Bookmark] '+(it.name||'Bookmark')+(it.q?' — '+it.q+'…':''));
        else { if(it.q) L.push('“'+it.q+'”'); if(it.note) L.push('Note: '+it.note); }
        const w=where(it); if(w) L.push('('+w+')'); L.push(''); } }
    out=L.filter((x,k)=>x!==''||L[k-1]!=='').join('\n'); type='text/plain'; ext='txt';
  } else {
    const body=groups.map(g=>(g.c?`<h2>${esc(g.c)}</h2>`:'')+g.L.map(it=> it.kind==='b'
      ? `<p class="bm">🔖 <b>${esc(it.name||'Bookmark')}</b>${it.q?' — '+esc(it.q)+'…':''}<span class="w">${esc(where(it))}</span></p>`
      : `<div class="h c${it.c||1}">${it.q?`<blockquote>${esc(it.q)}</blockquote>`:''}${it.note?`<p class="n"><b>Note:</b> ${esc(it.note)}</p>`:''}<span class="w">${esc(where(it))}</span></div>`).join('')).join('');
    out=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(src.title)} — highlights and notes</title><style>
body{font:17px/1.55 Georgia,serif;max-width:680px;margin:0 auto;padding:28px 20px;color:#222;background:#fff}h1{font-size:1.6em;margin:0 0 4px}.by{color:#555;margin:0}.meta{color:#777;font:13px system-ui,sans-serif;margin:6px 0 26px}
h2{font:600 15px system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#7a5a2f;margin:30px 0 10px;border-bottom:1px solid #e6dccb;padding-bottom:4px}
.h{border-left:4px solid #f2d26b;padding:2px 0 2px 14px;margin:0 0 18px;break-inside:avoid}.c2{border-color:#9fd39a}.c3{border-color:#9cc3ef}.c4{border-color:#f1a7c0}
blockquote{margin:0}.n{margin:6px 0 0;font-family:system-ui,sans-serif;font-size:15px}.w{display:block;color:#888;font:12px system-ui,sans-serif;margin-top:4px}.bm{font-family:system-ui,sans-serif;font-size:15px;margin:0 0 16px}
@media (prefers-color-scheme:dark){body{background:#151515;color:#ddd}.by{color:#aaa}h2{color:#d8b77d;border-color:#333}}
</style></head><body><h1>${esc(src.title)}</h1>${src.author?`<p class="by">${esc(src.author)}</p>`:''}<p class="meta">Exported from Tooz eReader on ${day} · ${sum}</p>${body||'<p>Nothing saved yet.</p>'}</body></html>`;
    type='text/html'; ext='html';
  }
  const name=(src.title||'Book').replace(/[^\w\s-]/g,'').replace(/\s+/g,' ').trim().slice(0,50)+' - highlights.'+ext;
  const file=new File([out], name, {type});
  closeSheet();
  try{ if(navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file]}); return; } }catch(err){ if(err&&err.name==='AbortError') return; }
  const a=document.createElement('a'); a.href=URL.createObjectURL(file); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast('Exported '+sum);
}

/* ---------- year in books ---------- */
function finishedRecords(){
  const seen=new Set(), out=[];
  const add=(id,title,author,at,rating)=>{ const k=id+'|'+new Date(at).toDateString(); if(seen.has(k)) return; seen.add(k); out.push({id,title,author,at,rating:rating||0}); };
  for(const a of ARCH.list()) if(a.status==='finished' && a.finishedAt) add(a.id,a.title,a.author,a.finishedAt,a.rating);
  let undated=0;
  for(const d of LIB){
    for(const h of d.history||[]) if(h.status==='finished' && h.finishedAt) add(d.id,d.title,d.author,h.finishedAt,h.rating);
    if(d.finished && d.kind!=='sample'){ if(d.finishedAt) add(d.id,d.title,d.author,d.finishedAt,0); else undated++; }
  }
  out.sort((a,b)=>b.at-a.at);
  return {list:out, undated};
}
function longestStreak(st, met){
  const keys=Object.keys(st).filter(met).sort(); let best=0, run=0, prev=null;
  for(const k of keys){ const t=new Date(k+'T12:00:00').getTime(); run= prev!=null && Math.round((t-prev)/86400000)===1 ? run+1 : 1; prev=t; if(run>best) best=run; }
  return best;
}
function yearHTML(st, met){
  const {list, undated}=finishedRecords(); const yr=new Date().getFullYear();
  const byYear=new Map(); for(const r of list){ const y=new Date(r.at).getFullYear(); if(!byYear.has(y)) byYear.set(y,[]); byYear.get(y).push(r); }
  const thisYear=(byYear.get(yr)||[]).length, goal=S.yearGoal||0;
  const start=new Date(yr,0,1), dayOfYear=Math.floor((Date.now()-start)/86400000)+1, daysIn=((yr%4===0&&yr%100!==0)||yr%400===0)?366:365;
  const pace=goal?Math.round(goal*dayOfYear/daysIn*10)/10:0;
  const best=longestStreak(st, met);
  const years=[...byYear.keys()].sort((a,b)=>b-a);
  return `<div class="chart" id="yearBox">
      <div class="topbar" style="padding:0"><h2>${yr} in books</h2><span class="val" style="font-family:var(--f-mono);color:var(--accent)">${thisYear}${goal?' / '+goal:''}</span></div>
      ${goal?`<p class="note" style="margin:6px 0 0">${thisYear} of ${goal} books finished${thisYear>=goal?' · goal reached':thisYear>=pace?' · on pace':' · '+Math.max(1,Math.ceil(pace-thisYear))+' behind pace'}</p><div class="goalbar"><i data-k="y" data-to="${Math.min(100,Math.round(100*thisYear/goal))}" style="width:${Math.min(100,Math.round(100*thisYear/goal))}%"></i></div>`:'<p class="note" style="margin:6px 0 0">Set a goal for the number of books to finish this year.</p>'}
      <div class="chips" id="yearChips" style="margin-top:10px">${[0,6,12,24,36,52].map(v=>`<button class="chip" type="button" data-ygoal="${v}" aria-pressed="${goal===v}">${v?v+' books':'Off'}</button>`).join('')}<input class="chip chipnum" id="yearCustom" type="number" inputmode="numeric" min="1" max="9999" placeholder="books" aria-label="Custom number of books"${[0,6,12,24,36,52].includes(goal)?'':' value="'+goal+'" aria-pressed="true"'}></div>
      <div class="tiles" style="margin-top:12px"><div class="tile"><div class="v">${best}</div><div class="k">Longest streak (days)</div></div><div class="tile"><div class="v">${list.length}</div><div class="k">Books finished, all time</div></div></div>
      ${years.length?years.map(y=>{ const L=byYear.get(y); return `<details class="tdet yr"${y===yr?' open':''}><summary>${y} <span>· ${L.length} book${L.length===1?'':'s'}</span></summary><div class="list">${L.map(r=>`<div class="li" style="cursor:default"><span class="grow" style="min-width:0"><b>${esc(r.title)}</b><span class="small" style="display:block">${r.author?esc(r.author)+' · ':''}${fmtDay(r.at)}${r.rating?' · <span style="color:var(--accent)">'+starsTxt(r.rating)+'</span>':''}</span></span></div>`).join('')}</div></details>`; }).join(''):'<p class="note">Books you finish, in your library or archive, are listed here by year.</p>'}
      ${undated?`<p class="note">Not counted by year: ${undated} book${undated===1?'':'s'} marked finished before Tooz recorded finish dates.</p>`:''}
    </div>`;
}

/* ---------- the keyboard never covers the field being typed into ----------
   --kb is how tall the on-screen keyboard is (sheets sit above it); a focused field is scrolled into the visible part. */
(function(){
  const vv=window.visualViewport; if(!vv) return;
  let t=0;
  const kb=()=>Math.max(0, Math.round(window.innerHeight-vv.height-vv.offsetTop));
  const isField=el=>el&&el.matches&&el.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),textarea,[contenteditable=true]');
  function reveal(){
    const el=document.activeElement; if(!isField(el)) return;
    const r=el.getBoundingClientRect(), bottom=vv.offsetTop+vv.height-10;
    if(r.bottom>bottom || r.top<vv.offsetTop){ try{ el.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){ el.scrollIntoView(); } }
  }
  function sync(){ const k=kb(); document.documentElement.style.setProperty('--kb', k>80? k+'px' : '0px'); if(k>80) reveal(); }
  vv.addEventListener('resize',()=>{ clearTimeout(t); t=setTimeout(sync,60); });
  vv.addEventListener('scroll',()=>{ clearTimeout(t); t=setTimeout(sync,60); });
  document.addEventListener('focusin',e=>{ if(isField(e.target)) setTimeout(reveal,350); });
})();
