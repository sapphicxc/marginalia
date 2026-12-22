/* EPUB parsing. No external network requests, script execution, or DRM support. */
class EpubZip {
  constructor(bytes) {
    this.bytes=bytes;this.view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);this.files=new Map();
    const v=this.view,len=bytes.length;let end=-1;
    for(let p=len-22;p>=Math.max(0,len-65557);p--)if(v.getUint32(p,true)===0x06054b50&&p+22+v.getUint16(p+20,true)===len){end=p;break}
    if(end<0)throw Error('Invalid EPUB archive.');
    const count=v.getUint16(end+10,true);let off=v.getUint32(end+16,true);
    if(count===65535||off===0xffffffff)throw Error('ZIP64 EPUBs are not supported.');
    for(let i=0;i<count;i++){
      if(off+46>len||v.getUint32(off,true)!==0x02014b50)throw Error('Damaged EPUB directory.');
      const flags=v.getUint16(off+8,true),method=v.getUint16(off+10,true),packed=v.getUint32(off+20,true),size=v.getUint32(off+24,true),nl=v.getUint16(off+28,true),xl=v.getUint16(off+30,true),cl=v.getUint16(off+32,true),local=v.getUint32(off+42,true);
      const name=new TextDecoder().decode(bytes.subarray(off+46,off+46+nl));
      if(!name.endsWith('/'))this.files.set(name,{flags,method,packed,size,local});off+=46+nl+xl+cl;
    }
  }
  async get(path){
    const f=this.files.get(path);if(!f)throw Error('Missing EPUB entry: '+path);
    if(f.flags&1)throw Error('Encrypted EPUB entries are unsupported.');
    if(f.size>40*1024*1024)throw Error('EPUB entry exceeds 40 MB.');
    const v=this.view,p=f.local;if(p+30>this.bytes.length||v.getUint32(p,true)!==0x04034b50)throw Error('Damaged EPUB entry.');
    const start=p+30+v.getUint16(p+26,true)+v.getUint16(p+28,true);
    if(start+f.packed>this.bytes.length)throw Error('Truncated EPUB entry.');
    const packed=this.bytes.subarray(start,start+f.packed);
    if(f.method===0){if(packed.length!==f.size)throw Error('Invalid stored EPUB entry.');return packed}
    if(f.method!==8)throw Error('Unsupported ZIP compression method.');
    if(typeof DecompressionStream==='undefined')throw Error('Update to a modern Chrome, Edge, Firefox or Safari browser to open EPUBs.');
    const reader=new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();let n=0,parts=[];
    try{while(true){const {value,done}=await reader.read();if(done)break;n+=value.length;if(n>f.size||n>40*1024*1024)throw Error('Invalid EPUB decompression size.');parts.push(value)}}finally{reader.cancel().catch(()=>{})}
    if(n!==f.size)throw Error('Damaged EPUB compressed entry.');const out=new Uint8Array(n);let pos=0;for(const part of parts){out.set(part,pos);pos+=part.length}return out;
  }
  async text(path){return new TextDecoder().decode(await this.get(path))}
}
function resolveEpubPath(base,href){
  let path=String(href).split('#')[0].split('?')[0];if(/^[a-z][a-z0-9+.-]*:/i.test(path)||path.startsWith('//'))throw Error('External EPUB resources are disabled.');
  try{path=decodeURIComponent(path)}catch{}const all=(path.startsWith('/')?'':base.slice(0,base.lastIndexOf('/')+1))+path;
  const stack=[];for(const p of all.split('/')){if(p==='..'){if(!stack.length)throw Error('Invalid EPUB path.');stack.pop()}else if(p&&p!=='.')stack.push(p)}return stack.join('/');
}
function elements(doc,name){return [...doc.getElementsByTagName('*')].filter(x=>x.localName.toLowerCase()===name.toLowerCase())}
function parseXML(s){const doc=new DOMParser().parseFromString(s,'application/xml');if(elements(doc,'parsererror').length)throw Error('Malformed EPUB XML.');return doc}
function cleanBlockText(node){
 const skip=new Set(['script','style','noscript','svg','math','head','iframe','object','embed','nav','audio','video']);
 const breaks=new Set(['p','div','section','article','h1','h2','h3','h4','h5','h6','li','blockquote','pre','tr','figcaption','dd','dt','br','hr']);
 const walk=n=>{if(n.nodeType===3)return n.nodeValue.replace(/\s+/g,' ');if(n.nodeType!==1)return '';const name=n.localName.toLowerCase();if(skip.has(name))return '';if(name==='img')return n.getAttribute('alt')?' ['+n.getAttribute('alt')+'] ':'';const t=[...n.childNodes].map(walk).join('');return breaks.has(name)?'\n\n'+t+'\n\n':t};
 return walk(node).replace(/\r/g,'').replace(/[\t \u00a0]+/g,' ').replace(/ *\n */g,'\n').replace(/\n{3,}/g,'\n\n').trim();
}
async function parseEpub(blob){
 const zip=new EpubZip(new Uint8Array(await blob.arrayBuffer()));
 const container=parseXML(await zip.text('META-INF/container.xml')),root=elements(container,'rootfile')[0];if(!root)throw Error('EPUB package missing.');
 const opfPath=root.getAttribute('full-path'),opf=parseXML(await zip.text(opfPath));
 const metadata=elements(opf,'metadata')[0],m=metadata||opf;
 const title=elements(m,'title')[0]?.textContent?.trim()||'',author=elements(m,'creator').map(e=>e.textContent.trim()).filter(Boolean).join(', '),subjects=elements(m,'subject').map(e=>e.textContent.trim()).filter(Boolean).slice(0,15),description=elements(m,'description')[0]?.textContent?.trim()?.slice(0,1500)||'';
 const manifest=elements(opf,'manifest')[0],items=new Map(elements(manifest||opf,'item').map(e=>[e.getAttribute('id'),{href:e.getAttribute('href'),type:e.getAttribute('media-type'),props:e.getAttribute('properties')||''}]));
 const spine=elements(opf,'spine')[0],refs=elements(spine||opf,'itemref').map(e=>e.getAttribute('idref'));
 const metaCover=elements(m,'meta').find(e=>e.getAttribute('name')==='cover')?.getAttribute('content');
 let cover='',coverItem=[...items.values()].find(i=>i.props.split(/\s+/).includes('cover-image'))||items.get(metaCover);
 if(!coverItem)coverItem=[...items.values()].find(i=>/cover[^/]*\.(jpe?g|png|webp)$/i.test(i.href||''));
 if(coverItem&&/^image\/(jpeg|png|webp|gif)$/.test(coverItem.type||''))try{const bytes=await zip.get(resolveEpubPath(opfPath,coverItem.href));if(bytes.length<=3*1024*1024)cover=await fileToBase64(new Blob([bytes],{type:coverItem.type})).then(b=>'data:'+coverItem.type+';base64,'+b)}catch{}
 const pages=[],chapters=[],imagePages={};let chars=0;
 for(const id of refs){const item=items.get(id);if(!item?.href)continue;if(!/xhtml|html/i.test(item.type||'')&&!/\.x?html?$/i.test(item.href))continue;
  const sectionPath=resolveEpubPath(opfPath,item.href),str=await zip.text(sectionPath);const doc=parseXML(str)
  const body=elements(doc,'body')[0]||doc.documentElement,heading=elements(body,'h1')[0]||elements(body,'h2')[0]||elements(doc,'title')[0],name=heading?.textContent?.trim().slice(0,150)||'Section '+(chapters.length+1);
  const text=cleanBlockText(body);const images=[];
  for(const el of [...elements(body,'img'),...elements(body,'image')]){let href=el.getAttribute('src')||el.getAttribute('href')||el.getAttribute('xlink:href');if(!href)continue;try{const path=resolveEpubPath(sectionPath,href);if(zip.files.has(path)&&/\.(jpe?g|png|gif|webp|avif)$/i.test(path))images.push({path,alt:(el.getAttribute('alt')||'').slice(0,240)})}catch{}}
  if(!text){if(images.length){const attach=Math.max(1,pages.length);(imagePages[attach]??=[]).push(...images)}continue}chars+=text.length;if(chars>15_000_000)throw Error('EPUB exceeds the 15-million-character reading limit.');
  const first=pages.length+1,parts=splitText(text);chapters.push({title:name,page:first});pages.push(...parts);
  for(const image of images){const i=image.alt?parts.findIndex(p=>p.includes('['+image.alt+']')):-1;const at=first+Math.max(0,i);(imagePages[at]??=[]).push(image)}
 }
 if(!pages.length)throw Error('No readable text found. DRM or image-only EPUBs are not supported.');
 return {title,author,subjects,description,cover,pages,chapters,imagePages,kind:'epub'};
}
