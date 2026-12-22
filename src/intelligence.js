/* Local index and retrieval. Book text stays in the browser. */
let indexMemory=new Map(),loadingBooks=false,searchGeneration=0,latestResults=[],lastQuery='',importReport=[];
const scanStatus=()=>document.querySelector('#scanStatus');
const safeCover=b=>typeof b?.cover==='string'&&/^data:image\/(jpeg|png|webp|gif);base64,[a-z0-9+/=]+$/i.test(b.cover)?b.cover:'';
function coverHTML(b,i){const cover=safeCover(b);return cover?'<img class=realcover alt="" src="'+esc(cover)+'">':'<div class=bookcover style="--cover:'+cv(i)+'"><span>'+esc((b.title||'?')[0].toUpperCase())+'</span></div>'}
async function getIndex(id){if(indexMemory.has(id))return indexMemory.get(id);if(!storageOK)return null;const entry=await txn('indexes','readonly',s=>s.get(id));return entry||null}
async function putIndex(idx){if(storageOK)await txn('indexes','readwrite',s=>s.put(idx));else indexMemory.set(idx.id,idx)}
async function deleteIndex(id){indexMemory.delete(id);if(storageOK)await txn('indexes','readwrite',s=>s.delete(id))}
function normalizeTitle(s){return norm(s).replace(/[^\p{L}\p{N}]+/gu,' ').replace(/^(the|a|an)\s+/,'').trim()}
function catalogueMatch(b){const t=normalizeTitle(b.title),a=normalizeTitle(b.author||'');if(!t)return -1;let exact=books.findIndex(x=>normalizeTitle(x[4])===t);if(exact>=0)return exact;return books.findIndex(x=>{let title=normalizeTitle(x[4]),author=normalizeTitle(x[3]);return title.length>10&&(t.includes(title)||title.includes(t))&&a&&author.split(' ').some(s=>s.length>3&&a.includes(s))})}
function ownedFor(i){return shelf.find(b=>b.catalogue===i)}
function matchLibrary(){for(const b of shelf)b.catalogue=catalogueMatch(b)}
async function hashBlob(f){if(!globalThis.crypto?.subtle)return 'book:'+f.name+':'+f.size;const bytes=await f.arrayBuffer(),d=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));return 'sha256:'+Array.from(d,x=>x.toString(16).padStart(2,'0')).join('')}
function fileLabel(f){return f.name.replace(/\.(epub|pdf|txt|md)$/i,'').replace(/_/g,' ').trim()}
function updateScan(s){const el=scanStatus();if(el)el.textContent=s;notice(s)}
async function pdfIndex(b,report){
 const lib=await pdfEngine(),data=new Uint8Array(await b.blob.arrayBuffer());const doc=await lib.getDocument({data,useWasm:false,isEvalSupported:false,enableXfa:false,disableFontFace:true}).promise;
 let pages=[],chars=0,title='',author='',subjects=[];
 try{
  try{const meta=(await doc.getMetadata()).info||{};title=typeof meta.Title==='string'?meta.Title.trim():'';author=typeof meta.Author==='string'?meta.Author.trim():'';subjects=typeof meta.Subject==='string'?[meta.Subject]:[]}catch{}
  for(let i=1;i<=doc.numPages;i++){if(i%15===1)report?.('Indexing '+b.title+' · '+i+'/'+doc.numPages);const p=await doc.getPage(i),ct=await p.getTextContent(),t=ct.items.map(x=>(x.str||'')+(x.hasEOL?'\n':' ')).join('').trim();chars+=t.length;if(chars>15_000_000){pages.push('');break}pages.push(t);p.cleanup()}
  return {title,author,subjects,pages,chapters:[],total:doc.numPages,partial:pages.length<doc.numPages,kind:'pdf'};
 }finally{await doc.destroy()}
}
async function buildIndex(b,report){b.indexRevision=Date.now();
 const parsed=b.kind==='epub'?await parseEpub(b.blob):b.kind==='pdf'?await pdfIndex(b,report):{pages:splitText(await b.blob.text()),chapters:[],kind:b.kind};
 if(parsed.title&&!b.manualTitle)b.title=parsed.title;if(parsed.author&&!b.manualAuthor)b.author=parsed.author;if(parsed.cover)b.cover=parsed.cover;if(parsed.subjects)b.subjects=parsed.subjects;if(parsed.description)b.description=typeof cleanDescription==='function'?cleanDescription(parsed.description):parsed.description;
 b.catalogue=catalogueMatch(b);b.indexStatus=parsed.pages.some(t=>t.trim())?(parsed.partial?'partial':'indexed'):'image-only';
 b.pageCount=parsed.total||parsed.pages.length;
 const idx={id:b.id,pages:parsed.pages,chapters:parsed.chapters||[],kind:b.kind,partial:!!parsed.partial,...(b.kind==='epub'?{imagePages:parsed.imagePages||{}}:{})};
 await putIndex(idx);return idx;
}
async function saveBookRecord(b){if(storageOK)await txn('books','readwrite',s=>s.put(b))}
async function scanFiles(files){
 if(loadingBooks){notice('A scan is already running.');return}
 const accepted=files.filter(f=>/\.(epub|pdf|txt|md)$/i.test(f.name));if(!accepted.length){notice('No EPUB, PDF, TXT or Markdown files found.');return}
 loadingBooks=true;importReport=[];let added=0,duplicates=0,errors=0;go('shelf');
 for(let i=0;i<accepted.length;i++){
  const f=accepted[i],kind=f.name.split('.').pop().toLowerCase();updateScan('Scanning '+(i+1)+'/'+accepted.length+' · '+f.name);
  try{
   const id=await hashBlob(f);
   if(shelf.some(b=>b.id===id||b.id==='book:'+f.name+':'+f.size)){duplicates++;continue}
   const b={id,title:fileLabel(f),author:'',kind,blob:f,updated:Date.now(),original:f.name,relativePath:f.webkitRelativePath||'',catalogue:-1,indexStatus:'pending'};
   try{await buildIndex(b,updateScan)}catch(e){b.indexStatus='failed';b.indexError=String(e.message||e).slice(0,250);importReport.push({name:f.name,error:b.indexError});errors++}
   await saveBookRecord(b);shelf.push(b);added++;if(page==='shelf')shelfList();
  }catch(e){errors++;importReport.push({name:f.name,error:String(e.message||e)})}
 }
 loadingBooks=false;state.lastScan=Date.now();persist();const msg=added+' added · '+duplicates+' already present · '+errors+' indexing/import issue'+(errors===1?'':'s');notice(msg);if(page==='shelf'){showShelf();if(scanStatus())scanStatus().textContent=msg} 
}
async function reindexOne(id){const b=findBook(id);if(!b||loadingBooks)return;loadingBooks=true;updateScan('Indexing '+b.title);try{await buildIndex(b,updateScan);delete b.indexError;await saveBookRecord(b);notice('Index ready: '+b.title)}catch(e){b.indexStatus='failed';b.indexError=String(e.message||e);await saveBookRecord(b).catch(()=>{});notice('Indexing failed: '+b.indexError)}finally{loadingBooks=false;draw()}}
async function indexMissing(){if(loadingBooks)return;loadingBooks=true;let pending=shelf.filter(b=>!b.indexStatus||b.indexStatus==='pending'||b.indexStatus==='failed'),ok=0;for(const b of pending){updateScan('Indexing '+b.title);try{await buildIndex(b,updateScan);delete b.indexError;await saveBookRecord(b);ok++}catch(e){b.indexStatus='failed';b.indexError=String(e.message||e);await saveBookRecord(b).catch(()=>{})}}loadingBooks=false;draw();notice(ok+' books indexed.')}
const stop=new Set('a an the and or but to in on at for this that than is are was were be been being by it of from as with what why how who when where which can could should would do does did not their its my your about into have has had them then they we you he she him her his out only some more these those over through between'.split(' '));
function terms(q){return [...new Set(norm(q).match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu)||[])].filter(x=>x.length>2&&!stop.has(x)).slice(0,12)}
function scoreText(text,q,ts){const n=norm(text),phrase=norm(q.trim()),exact=phrase.length>2&&n.includes(phrase);let score=exact?9:0,found=0,first=exact?n.indexOf(phrase):-1;for(const t of ts){const k=n.indexOf(t);if(k>=0){found++;score+=2+Math.min(3,n.split(t).length-2);if(first<0||k<first)first=k}}if(found===ts.length&&found)score+=4;if(!exact&&!found)return null;return {score,first:Math.max(0,first)}}
function snippet(text,first){const start=Math.max(0,first-120),end=Math.min(text.length,first+340);return (start?'…':'')+text.slice(start,end).trim()+(end<text.length?'…':'')}
async function retrieve(q,max=24,valid=()=>true){
 const ts=terms(q);if(!ts.length)return [];const hits=[];
 for(const b of shelf){if(!valid())return [];let idx;try{idx=await getIndex(b.id)}catch{continue}if(!idx)continue;let scores=[];
  for(let i=0;i<idx.pages.length;i++){const t=idx.pages[i],match=scoreText(t,q,ts);if(match)scores.push({...match,page:i+1,text:snippet(t,match.first)})}
  scores.sort((a,b)=>b.score-a.score);
  for(const m of scores.slice(0,3))hits.push({id:b.id,title:b.title,author:b.author,kind:b.kind,...m});
 }
 hits.sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title));return hits.slice(0,max)
}
function resultMarkup(h,i){return '<div class=result><small class=eyebrow>'+esc(h.kind==='pdf'?'PDF page '+h.page:'Reading page '+h.page)+'</small><button class="booktitle" data-result="'+i+'" onclick="openHit(Number(this.dataset.result))">'+esc(h.title)+'<small>'+esc(h.author||'Imported book')+'</small></button><blockquote>'+esc(h.text)+'</blockquote>'+btn('Open passage →','openHit('+i+')','quiet')+'</div>'}
async function runSearch(q=null){const el=$('#trailQuery');q=(q??el?.value??'').trim();if(!q){notice('Type a word, concept or short question.');return}if(el)el.value=q;lastQuery=q;const target=$('#libraryResults');if(!target)return;const gen=++searchGeneration;target.innerHTML='<p class=muted>Searching the text of your indexed books…</p>';latestResults=await retrieve(q,30,()=>gen===searchGeneration&&page==='trails');if(gen!==searchGeneration||page!=='trails')return;let count=new Set(latestResults.map(x=>x.id)).size;target.innerHTML=latestResults.length?'<div class=line><h2>'+count+' connected '+(count===1?'book':'books')+'</h2><small>Text matches</small></div><p class=muted mini>Actual passages from your library, ranked by matching words. Open a passage to keep reading from there.</p>'+latestResults.map(resultMarkup).join('')+'<div class=actions>'+btn('Save this trail','saveRetrievedTrail()','primary')+'</div>':'<div class=empty>No matching text found. Try a more specific word or index more books.</div>'}
function openHit(i){const h=latestResults[i];if(h)openBook(h.id,h.page)}
function saveRetrievedTrail(){if(!latestResults.length)return;state.trails.unshift({title:lastQuery,note:latestResults.slice(0,12).map(h=>h.title+' — '+(h.kind==='pdf'?'PDF p. ':'reading p. ')+h.page+'\n'+h.text).join('\n\n'),hits:latestResults.slice(0,12).map(h=>({id:h.id,page:h.page,title:h.title,text:h.text})),date:Date.now()});persist();notice('Trail saved with source references');showTrails()}
function exploreTerm(q){go('trails');runSearch(q)}
function showScanIssues(){modal.innerHTML='<h2>Scan issues</h2>'+(importReport.length?importReport.map(x=>'<p><strong>'+esc(x.name)+'</strong><br>'+esc(x.error)+'</p>').join(''):'<p>No new scan issues.</p>')+btn('Close','modal.close()');modal.showModal()}
function chapterList(){if(!selectedBook)return;const chapters=currentChapters||[];modal.innerHTML='<h2>Contents</h2>'+(chapters.length?chapters.map(c=>'<div class=wordrow>'+btn(esc(c.title)+' · '+c.page,'modal.close();jumpPage('+c.page+')','quiet')+'</div>').join(''):'<p class=muted>No chapter table available.</p>')+btn('Close','modal.close()');modal.showModal()}

function dailyOwnedRecommendation(last){
 const candidates=shelf.filter(b=>b.id!==last?.id);if(!candidates.length)return {book:shelf[0],reason:'From your personal library'};
 const prev=last?.catalogue>=0?books[last.catalogue]:null,subjects=(last?.subjects||[]).map(norm);
 const score=b=>{const rec=b.catalogue>=0?books[b.catalogue]:null;let n=progress(b.id).total?0:3;
 if(prev&&rec){if(prev[0]===rec[0])n+=5;if(prev[1]===rec[1])n+=5;if(prev[2]===rec[2])n+=2}
 if(last?.author&&norm(last.author)===norm(b.author))n+=5;
 n+=(b.subjects||[]).filter(x=>subjects.includes(norm(x))).length*3;
 return n}
 candidates.sort((a,b)=>score(b)-score(a));let top=score(candidates[0]),tied=candidates.filter(b=>score(b)===top),b=tied[day%tied.length];
 return {book:b,reason:top>3?'Related to your recent reading by author, catalogue theme or subject.':progress(b.id).total?'A different book from your shelf.':'An unread selection from your own shelf.'};
}
