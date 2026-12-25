/* 学習プリントの一覧（index.html）と1枚ずつの頁（view.html）。
   教科ごとの頁は SHEETS（教科の設定）・DATA（講義の目次）・COURSES（一覧の並び。一覧の頁だけ）を先に書く */
{
const MARK='①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳',WORD={problems:'問題',answers:'解答'};
const S=SHEETS,DIR=S.dir,SUB=SUBJECTS.find(s=>s.dir===DIR),APP=byId[SUB.app];
/* 目次：講義と、範囲ごとに分けた版（v）を id で引けるようにする */
const LEC={},IDS=[];
DATA.forEach(b=>b.c.forEach(c=>c.l.forEach(l=>{const put=o=>{LEC[o.id]=o;IDS.push(o.id)};put({id:l.id,no:l.no,t:l.t,b:b.name,p:l.p||[]});(l.v||[]).forEach(v=>put({id:v.id,no:l.no,t:v.t,b:b.name,s:v.s,of:l.id,p:v.p||[]}))})));
const link=(id,k)=>`view.html?id=${encodeURIComponent(id)}&k=${k}`;
const say=t=>t.split(/(?<=。)(?=[^」])|(?<=——)/).map((x,i,a)=>a.length>1?`<span class="say">${esc(x)}</span>`:esc(x)).join('');
const scope=l=>l.s?`（${l.s}の範囲）`:'',num=l=>l.no.replace('講義 ','講義');
store.set('print-last',DIR);

/* 一覧 */
if(typeof COURSES!=='undefined'){
 const no=(u,i)=>u.h||(u.n?`第${u.n}章`:String(i+1));
 const MODES=[{key:'c',label:S.mode,groups:COURSES.map(g=>({name:g.name,u:g.u.map((u,i)=>({h:no(u,i),t:u.t,l:u.l}))}))}];
 if(S.byLecture)MODES.push({key:'b',label:'講義の順',groups:DATA.map(b=>({name:b.name,u:b.c.map((c,i)=>({h:`第${i+1}章`,t:c.t,l:c.l.map(l=>l.id)}))}))});
 const norm=s=>s.trim().normalize('NFKC').toLowerCase(),m={m:0,g:0,q:''},KEY=DIR+'-list';
 const item=(l,open)=>{const n=l.p.length,name=esc(l.t+scope(l));
  return `<article class="p-item"><a class="p-thumb" href="${link(l.id,'problems')}" aria-label="${name}のまとめの問題を開く"><img alt="" loading="lazy" src="thumbs/${l.id}.png"></a>
 <div class="p-main"><p class="p-no">${esc(l.b)}　${esc(num(l))}${l.s?`（${esc(l.s)}の範囲）`:''}</p><h4>${say(l.t)}</h4>
 <p class="p-pair"><a href="${link(l.id,'problems')}" aria-label="${name}のまとめの問題">問題</a><a href="${link(l.id,'answers')}" aria-label="${name}のまとめの解答">解答</a></p></div>
 ${n?`<details ${open?'open':''}><summary><b>${S.part}ごと（${n}枚）</b><span>${l.p.map(p=>esc(p.t)).join('、')}</span></summary><ol>${l.p.map((p,i)=>`<li><i>${MARK[i]}</i><a class="p-part" href="${link(p.id,'problems')}"><span>${esc(p.t)}</span></a><a href="${link(p.id,'problems')}" aria-label="${esc(p.t)}の問題">問題</a><a href="${link(p.id,'answers')}" aria-label="${esc(p.t)}の解答">解答</a></li>`).join('')}</ol></details>`:''}</article>`};
 const spines=`<nav class="p-spines" aria-label="教科">${SUBJECTS.map(s=>`<a href="../${s.dir}/" ${s===SUB?'aria-current="page"':''} style="--ac:${s.accent||byId[s.app].accent||'#0b0b0b'}"><span>${s.name}</span></a>`).join('')}</nav>`;
 root.innerHTML=`${head()}<main class="p-page${DIR==='kobun-print'?' tate':''}"><section class="p-hero"><h1>学習プリント</h1><div class="p-shelf">${spines}<div class="p-about"><h2>${SUB.name}</h2><p>${esc(S.lede).replace(/「([^」]+)」/,(_,n)=>`「<a href="../#${APP.id}">${n}</a>」`)}</p><p>授業や家庭学習に無料で印刷できます。</p></div></div></section>
 <div class="p-body"><aside class="p-side"><div class="p-find"><input type="search" id="p-q" placeholder="${esc(innerWidth>900?S.ph2:S.ph)}" aria-label="プリントの題名で探す" autocomplete="off"></div><div class="p-tree"></div></aside><div class="p-list"></div></div></main>${foot()}`;
 breaks(root);
 const input=$('#p-q'),box=$('.p-list');
 const tree=()=>{const M=MODES[m.m];
  $('.p-tree').innerHTML=(MODES.length>1?`<div class="p-mode" role="group" aria-label="並び">${MODES.map((x,i)=>`<button type="button" data-m="${i}" aria-pressed="${i===m.m}">${x.label}</button>`).join('')}</div>`:'')+
  `<div class="p-groups" role="group" aria-label="科目">${M.groups.map((g,i)=>`<button type="button" data-g="${i}" aria-pressed="${i===m.g}">${g.name}</button>`).join('')}</div><nav class="p-units" aria-label="単元">${M.groups[m.g].u.map((u,i)=>`<button type="button" data-u="${i}">${u.t}</button>`).join('')}</nav>`;
  breaks($('.p-tree'));const c=$('.p-groups [aria-pressed=true]');c.parentElement.scrollLeft=c.offsetLeft-60};
 const mark=()=>{const us=$$('.p-unit');let n=0;us.forEach((u,i)=>{if(u.getBoundingClientRect().top<innerHeight*.35)n=i});$$('.p-units button').forEach((b,i)=>{const on=i===n&&us.length>0;if(on&&b.getAttribute('aria-current')!=='true'&&innerWidth<=900)b.parentElement.scrollTo({left:b.offsetLeft-60});b.setAttribute('aria-current',on)})};
 const body=()=>{const q=norm(m.q);$('.p-tree').classList.toggle('dim',!!q);
  if(q){const hit=IDS.map(i=>LEC[i]).filter(l=>!l.of&&(norm(l.t).includes(q)||l.p.some(p=>norm(p.t).includes(q))));
   box.innerHTML=hit.length?`<header class="p-head"><h2>「${esc(m.q.trim())}」の検索結果</h2><p>${hit.length}${S.unit}</p></header><div class="p-grid">${hit.map(l=>item(l,l.p.some(p=>norm(p.t).includes(q)))).join('')}</div>`:`<div class="p-none"><p>「${esc(m.q.trim())}」に一致するプリントは見つかりませんでした。別の言葉で探すか、検索を閉じて科目から選んでください。</p><button type="button" data-close>検索を閉じる</button></div>`}
  else{const g=MODES[m.m].groups[m.g];
   box.innerHTML=`<header class="p-head"><h2>${g.name}</h2></header>`+g.u.map((u,i)=>`<section class="p-unit" id="unit-${i}"><header><h3><small>${u.h}</small>${u.t}</h3>${u.l.some(id=>LEC[id].p.length)?`<button type="button" data-all>${S.part}ごとの一覧をすべて開く</button>`:''}</header><div class="p-grid">${u.l.map(id=>item(LEC[id])).join('')}</div></section>`).join('')+
   (MODES.length>1&&m.m===0?`<p class="p-note">2つ以上の科目や単元にまたがる講義は、範囲ごとに分けたプリントにして、それぞれの科目に入れています。</p>`:'')}
  breaks(box);mark()};
 const top=()=>{const y=$('.p-body').getBoundingClientRect().top+scrollY-$('.top').offsetHeight;if(scrollY>y)scrollTo({top:y,behavior:'instant'})};
 /* 並び・科目は #c0-u1 の形で番地に残す（前の頁と同じ形） */
 const keep=u=>history.replaceState(null,'','#'+MODES[m.m].key+m.g+(u==null?'':'-u'+u));
 const read=()=>{const h=location.hash.match(/^#([cb])(\d+)(?:-u(\d+))?$/),x=h?MODES.findIndex(x=>x.key===h[1]):-1;if(x<0||!MODES[x].groups[+h[2]])return null;m.m=x;m.g=+h[2];return h[3]!=null&&MODES[x].groups[m.g].u[+h[3]]?+h[3]:-1};
 const goto=(u,s)=>{const e=$('#unit-'+u);if(e)e.scrollIntoView({behavior:s&&moving()?'smooth':'instant'})};
 let saved={};try{saved=JSON.parse(store.get(KEY))||{}}catch(e){}
 const nav=(performance.getEntriesByType('navigation')[0]||{}).type,back=/reload|back_forward/.test(nav)||new RegExp(`/${DIR}/view(\\.html)?\\?`).test(document.referrer);
 let unit=read();
 if((unit===null||back)&&MODES[saved.m]&&MODES[saved.m].groups[saved.g]){m.m=saved.m;m.g=saved.g;if(back){m.q=saved.q||'';input.value=m.q}}
 tree();body();
 const c=$('.p-spines [aria-current]');c.parentElement.scrollLeft=c.offsetLeft-innerWidth/2;
 history.scrollRestoration='manual';
 const place=()=>{if(back)scrollTo({top:saved.y||0,behavior:'instant'});else if(unit>=0&&unit!==null)goto(unit)};place();
 addEventListener('pagehide',()=>store.set(KEY,JSON.stringify({m:m.m,g:m.g,q:m.q,y:Math.round(scrollY)})));
 addEventListener('hashchange',()=>{const u=read();if(u===null)return;m.q=input.value='';tree();body();u<0?top():goto(u)});
 addEventListener('scroll',mark,{passive:true});
 input.addEventListener('input',e=>{m.q=e.target.value;body()});
 $('.p-page').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.m||d.g||'close' in d){if(d.m){m.m=+d.m;m.g=0}if(d.g)m.g=+d.g;m.q=input.value='';tree();body();top();keep()}
  if(d.u){if(m.q){m.q=input.value='';body()}goto(d.u,true);keep(d.u)}
  if('all' in d){const ds=$$('details',b.closest('.p-unit')),o=!ds.every(x=>x.open);ds.forEach(x=>x.open=o)}});
 box.addEventListener('toggle',e=>{const u=e.target.closest('.p-unit'),b=u&&$('[data-all]',u);if(b)b.textContent=`${S.part}ごとの一覧をすべて${$$('details',u).every(x=>x.open)?'閉じる':'開く'}`},true);
}

/* 1枚ずつ */
else{
 const q=new URLSearchParams(location.search),k=q.get('k')==='answers'?'answers':'problems',o=k==='problems'?'answers':'problems',id=q.get('id');
 const FLAT=IDS.flatMap(i=>{const l=LEC[i];const parts=l.p.map((p,n)=>({l,id:p.id,t:p.t,n})),sum={l,id:l.id,t:'まとめ',n:-1};return S.sumFirst?[sum,...parts]:[...parts,sum]});
 const x=FLAT.find(y=>y.id===id);
 if(!x){root.innerHTML=`${head()}<main class="p-view"><div class="v-head" style="grid-column:1/-1"><a class="v-back" href="./">一覧へ戻る</a><p>プリントが見つかりませんでした。一覧から選び直してください。</p></div></main>${foot()}`;breaks(root)}
 else{
 const l=x.l,mates=FLAT.filter(y=>y.l===l),all=l.of?mates:FLAT.filter(y=>!y.l.of),n=all.indexOf(x);
 const part=y=>y.n<0?'まとめ':MARK[y.n]+' '+y.t,name=`${l.t} ${part(x)}（${WORD[k]}）`;
 const file=w=>`${S.title.replace(/ (学習|英文法|古典文法)プリント$/,'').replace(/ /g,'')}_${l.b}${l.no}_${l.s?l.s+'_':''}${(l.t+(x.n>=0?' '+part(x):l.p.length?' まとめ':'')).replace(/ /g,'_')}_${WORD[w]}.pdf`;
 const pdf=w=>`href="pdf/${x.id}-${w}.pdf" download="${esc(file(w))}"`;
 const go=(y,w)=>y?`<a href="${link(y.id,k)}"><small>${w}</small><b>${say(y.l.t)}</b><span>${esc(part(y))}</span></a>`:'<span></span>';
 root.innerHTML=`${head()}<main class="p-view"><div class="v-head"><a class="v-back" href="./">一覧へ戻る</a><p class="p-no">${esc(l.b)}　${esc(num(l))}</p><h1>${say(l.t)}</h1>${l.s?`<p class="p-scope">${esc(l.s)}の範囲</p>`:''}<p class="v-sub">${x.n<0?'まとめ':`<i>${MARK[x.n]}</i><span>${esc(x.t)}</span>`}</p>
 <nav class="v-seg" aria-label="問題と解答">${Object.keys(WORD).map(y=>`<a href="${link(id,y)}" ${y===k?'aria-current="page"':''}>${WORD[y]}</a>`).join('')}</nav>
 <p class="v-save"><a class="store" ${pdf(k)}>${WORD[k]}のPDFを保存</a><a ${pdf(o)}>${WORD[o]}のPDFを保存</a></p></div>
 <figure class="v-paper"><img src="pages/${x.id}-${k}.webp" alt="${esc(name)}のプリント" width="1240" height="1754"></figure>
 <div class="v-more">${mates.length>1?`<nav class="v-mates" aria-label="同じ${S.unit}のプリント"><h2>この${S.unit}のプリント</h2>${mates.map(y=>`<a href="${link(y.id,k)}" ${y===x?'aria-current="page"':''}>${y.n<0?'まとめ':`<i>${MARK[y.n]}</i><span>${esc(y.t)}</span>`}</a>`).join('')}</nav>`:''}
 <a class="v-app" href="open/${l.of||l.id}">${S.appText}</a><aside class="v-ad" aria-label="i want のアプリ"></aside></div>
 <nav class="v-next" aria-label="前後のプリント">${go(all[n-1],'前のプリント')}${go(all[n+1],'次のプリント')}</nav></main>${foot()}`;
 breaks(root);document.title=`${name}｜${S.title}`;
 const c=$('.v-mates [aria-current]');if(c&&innerWidth<=900)c.parentElement.scrollLeft=c.offsetLeft-40;
 const ad=$('.v-ad'),ADS=LIVE.filter(p=>p.screen);let i=Math.max(0,ADS.findIndex(a=>a.id===(SUB.app==='junior-science'?'junior':SUB.app))),hold=false;
 const show=()=>{const p=ADS[i%ADS.length];ad.innerHTML=`<a href="../#${p.id}"><img src="${IMG}${p.id}-screen.webp" alt="" width="600" height="1298"><span>${icon(p)}<b>${p.name}</b><span>${nl(p.headline)}</span></span></a>`;breaks(ad)};show();
 ad.onmouseenter=ad.onfocusin=()=>hold=true;ad.onmouseleave=ad.onfocusout=()=>hold=false;
 setInterval(()=>{if(hold||document.hidden||!moving())return;i++;show()},8000);
 }
}
}
