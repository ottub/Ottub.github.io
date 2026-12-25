/* トップと学習プリントで共通の部品。
   アプリは ../projects.js、更新の記録は ../updates.js、教科は下の SUBJECTS を直す */
const BASE=document.documentElement.dataset.base||'',IMG=BASE+'site/img/';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=$('#root'),APPS=[...window.IWANT_PROJECTS].sort((a,b)=>a.shelf-b.shelf).map(p=>({...p,live:!!p.url}));
const LIVE=APPS.filter(p=>p.live),ORDER=[...LIVE,...APPS.filter(p=>!p.live)],byId=Object.fromEntries(APPS.map(p=>[p.id,p]));
const SUBJECTS=[
 {dir:'jhs-math-print',level:'中学',short:'数学',name:'中学数学',app:'junior'},
 {dir:'jhs-sci-print',level:'中学',short:'理科',name:'中学理科',app:'junior-science',accent:'#007f73'},
 {dir:'sugoku-print',level:'高校',short:'数学',name:'高校数学',app:'sugoku'},
 {dir:'phys-print',level:'高校',short:'物理',name:'物理',app:'physics'},
 {dir:'chem-print',level:'高校',short:'化学',name:'化学',app:'chemistry'},
 {dir:'bio-print',level:'高校',short:'生物',name:'生物',app:'biology'},
 {dir:'joho-print',level:'高校',short:'情報',name:'情報',app:'informatics'},
 {dir:'eng-print',level:'高校',short:'英語',name:'英語',app:'english'},
 {dir:'kobun-print',level:'高校',short:'古典',name:'古典',app:'kobunzo'}];
const store={get:k=>{try{return sessionStorage.getItem(k)||''}catch(e){return''}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
let still=store.get('iwant-still')==='1';const moving=()=>!still&&!reduce.matches;
document.documentElement.classList.toggle('still',still);
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),nl=s=>s.replace(/\n/g,'<br>'),day=d=>d.replace(/-0?/g,'.');
const ext='target="_blank" rel="noopener noreferrer"';
const TONE={black:['#0b0b0b','#ffffff'],white:['#ffffff','#0b0b0b'],gray:['#d4d5d3','#0b0b0b']};
const vars=p=>{const[bg,ink]=TONE[p.tone]||TONE.white;return`--n:${p.name.length};--bg:${bg};--ink:${ink};--ac:${p.accent||'#0b0b0b'};--w:700;--face:'Zen Old Mincho',sans-serif`};
const icon=(p,c='')=>p.live&&p.icon?`<img class="icon ${c}" src="${IMG}${p.id}-icon.webp" alt="" width="192" height="192">`:'';
const printHref=()=>{const d=store.get('print-last');return BASE+(SUBJECTS.some(s=>s.dir===d)?d:'sugoku-print')+'/'};
const head=()=>`<header class="top"><a class="brand" href="${BASE||'#shelf'}" data-top>i want</a><nav aria-label="メニュー"><a href="${BASE}#shelf" data-to="shelf">本棚</a><a href="${printHref()}">学習プリント</a><a href="${BASE}#updates" data-to="updates">更新情報</a><a href="${BASE}#support" data-to="support">サポート</a></nav></header>`;
const foot=()=>`<footer><div class="wrap"><a class="brand" href="${BASE||'#shelf'}" data-top>i want</a><p>好奇心を、動く体験に。</p><nav><a href="https://www.instagram.com/iwant_develop" ${ext}>Instagram</a><a href="https://www.threads.com/@iwant_develop" ${ext}>Threads</a><button type="button" id="motion">${still?'画面の動きを再開する':'画面の動きを止める'}</button></nav><small>© 2026 i want</small></div></footer>`;
document.addEventListener('click',e=>{const t=e.target.closest('#motion');if(!t)return;still=!still;store.set('iwant-still',still?'1':'');t.textContent=still?'画面の動きを再開する':'画面の動きを止める';document.documentElement.classList.toggle('still',still)});

/* 文節の切れ目だけで折り返す（Safari も同じ所で折れる）。切れ目は breaks/ にある。登録の無い文は、句読点と空白で折り返す */
const BREAK=window.IWANT_BREAKS||{},BLOCK='p,h1,h2,h3,h4,b,a,li,button,summary,small,.copy',OPEN='「『（',SHUT='」』）',STOP='、。';
const breaks=el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),all=[];while(w.nextNode())if(w.currentNode.data.trim())all.push(w.currentNode);
 for(const n of all){const raw=n.data,t=raw.trim().replace(/^[①-⑳] /,'');const from=raw.indexOf(t),at=[];let p=from;
  for(const part of BREAK[t]?[t]:t.split(/(?<=[、。])/)){const b=BREAK[part]||BREAK[part.replace(/、$/,'')];if(p>from)at.push(p);let q=p;if(b)for(const k of b)at.push(q+=k);p+=part.length}
  for(const i of at.reverse()){n.splitText(i);n.after(document.createElement('wbr'))}}
 trim(el)};
/* 括弧と句読点の空きを詰める */
const trim=el=>{if(window.NOTRIM)return;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),all=[];while(w.nextNode())if(w.currentNode.data)all.push(w.currentNode);
 const box=all.map(n=>n.parentElement.closest(BLOCK)||n.parentElement),nx=all.map((n,i)=>box[i+1]===box[i]?all[i+1].data[0]:'');let prev='',last=null;
 all.forEach((n,i)=>{const s=n.data,e=n.parentElement;if(box[i]!==last){prev='';last=box[i]}
  const head=!!e.closest('h1,h2,h3,h4,b,.p-part,.v-sub,.v-mates'),d=document.createDocumentFragment();let buf='',hit=false;
  const mark=(c,k)=>{if(buf)d.append(buf);buf='';const x=document.createElement('x-k');x.className=k;x.textContent=c;d.append(x);hit=true};
  const glued=/flex|grid/.test(getComputedStyle(e).display);
  for(let k=0;k<s.length;k++){const c=s[k],f=s[k+1]||nx[i]||'';
   if(OPEN.includes(c)&&(head||!prev||(SHUT+STOP).includes(prev)))mark(c,'yo');
   else if((SHUT+STOP).includes(c)&&f&&(SHUT+STOP).includes(f))mark(c,'yc');
   else if(head&&SHUT.includes(c)&&f&&!OPEN.includes(f))mark(c,'yh');
   else buf+=c;
   if(SHUT.includes(c)&&/[^\s」』）、。「『（]/.test(s[k+1]||''))buf+='\u2060';
   if('〜～'.includes(c)&&/\S/.test(s[k+1]||''))buf+='\u2060';
   prev=c}
  if(hit||buf!==s){if(buf)d.append(buf);if(!glued)n.replaceWith(d)}})};
root.className='b t-mincho';
