/* トップ：#（本棚）と #アプリの id（紹介）。#updates・#support などは本棚の下の段へ進む */
{
const UPDATES=window.IWANT_UPDATES;
const shot=p=>`<img class="shot" src="${IMG}${p.id}-screen.webp" alt="${p.screenAlt}" width="600" height="1298">`;
const near=(p,d)=>ORDER[(ORDER.indexOf(p)+d+ORDER.length)%ORDER.length];
const buy=p=>`<div class="buy">${p.live?`<a class="store" href="${p.url}" ${ext}>App Storeで見る</a>${p.page?`<a class="store full" href="${p.page}">紹介ページを見る</a>`:''}`:`<span class="soon">開発中</span>`}<p>${p.note}<br>${p.price}</p></div>`;
const feats=p=>p.features.length?`<ul class="feats">${p.features.map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>`:'';
const more=p=>{const u=UPDATES.find(u=>u.app===p.name);
 return `<div class="more">${u?`<article class="news"><h3>${nl(u.title)}</h3>${u.text?`<p>${u.text}</p>`:''}<small>${u.v}　${day(u.date)}</small></article>`:''}
 ${p.print?`<a class="sheet" href="${p.print}/"><img src="${IMG}${p.print}.webp" alt="" loading="lazy"><span><b>学習プリント</b>A4の問題と解答を、無料で印刷できます。</span></a>`:''}
 ${p.support?`<p class="links"><a href="${p.support}" ${ext}>サポート</a>${p.privacy?`<a href="${p.privacy}" ${ext}>プライバシーポリシー</a>`:''}</p>`:''}</div>`};
const lower=()=>`
<section class="prints" id="prints"><div class="wrap"><div class="lead"><h2><a href="${printHref()}">学習プリント</a></h2><p>アプリの講義に沿ったA4の練習問題です。問題と解答があり、授業や家庭学習に無料で印刷できます。</p></div>
<div class="sheets">${SUBJECTS.map(s=>`<a href="${s.dir}/"><img src="${IMG}${s.dir}.webp" alt="" loading="lazy"><b>${s.short}</b><small>${s.level}</small></a>`).join('')}</div></div></section>
<section class="updates" id="updates"><div class="wrap"><h2>更新の記録。</h2></div><div class="cards">${UPDATES.slice(0,8).map(u=>{const p=APPS.find(p=>p.name===u.app);return `<a href="#${p?p.id:''}" style="${p?vars(p):''}">${p?icon(p):''}<h3>${nl(u.title)}</h3><small>${u.app} ${u.v}　${day(u.date)}</small></a>`}).join('')}</div></section>
<section class="song" id="song"><div class="wrap"><a href="assets/q-lyric-video.mp4" data-play aria-label="数極のイメージソング「Q」のリリックビデオを再生する"><img src="${IMG}q.webp" alt="" width="1280" height="720" loading="lazy"><i aria-hidden="true"></i></a><div><h2>数極の<br>イメージソング「Q」。</h2><p>リリックビデオ　3:38</p></div></div></section>
<section class="about" id="about"><div class="wrap"><h2>「こんなものが、<br>あったら。」</h2><div><p>はじまりは、いつも小さな思いつき。<br>学びを面白く。教える毎日を軽やかに。<br>日常の中に、新しい選択肢を。</p><p>i wantは、その思いつきを<br>手に取れるアプリにしていきます。</p></div></div></section>
<section class="support" id="support"><div class="wrap"><div class="lead"><h2>困ったときも、<br>次の「ほしい」も。</h2><p>使い方のご質問、不具合のご連絡、ご意見は、各アプリのサポートページへ。</p></div><div class="helps">${APPS.filter(p=>p.support).map(p=>`<a href="${p.support}" ${ext}>${icon(p)||`<i class="ch">${p.ch}</i>`}${p.name}</a>`).join('')}</div></div></section>`;
const HT=[96,90,94,88,92,98,91,95,86,93,84,80,85,78,83,87,79,82];
const home=()=>`${head()}<main><section class="shelf" id="shelf"><h1>好奇心を、かたちに。</h1><div class="books">${ORDER.map((p,i)=>`<a class="book ${p.live?'':'blank'}" href="#${p.id}" data-hero="${p.id}" style="${vars(p)};--h:${HT[i%HT.length]}%;--i:${i}"><span class="t">${p.name}</span><span class="s">${nl(p.headline)}</span>${icon(p)||(p.live?'':'<em>開発中</em>')}</a>`).join('')}</div><div class="board"></div></section>${lower()}</main>${foot()}`;
const app=p=>`${head()}<main class="page" style="${vars(p)}"><section class="cover ${p.live?'':'blank'}" data-hero="${p.id}"><div class="face"><div class="title"><h1>${p.name}</h1><p>${nl(p.headline)}</p></div>
<div class="info">${icon(p)}<p class="fd">${p.field}</p><p class="copy">${nl(p.copy)}</p>${buy(p)}</div>${p.live&&p.screen?`<div class="shots">${shot(p)}</div>`:''}</div></section>
${[-1,1].map(d=>{const q=near(p,d);return `<a class="side ${d<0?'l':'r'} ${q.live?'':'blank'}" href="#${q.id}" style="${vars(q)}" aria-label="${d<0?'前':'次'}のアプリ ${q.name}"><span>${q.name}</span></a>`}).join('')}
<section class="detail"><div class="wrap">${feats(p)}${more(p)}</div></section></main>${foot()}
<nav class="mini" aria-label="ほかのアプリ"><a class="listall" href="#shelf">本棚へ</a><div>${ORDER.map(q=>`<a class="${q.live?'':'blank'}" href="#${q.id}" data-hero="${q.id}" style="${vars(q)}" ${q===p?'aria-current="page"':''} aria-label="${q.name}"><span>${q.short}</span></a>`).join('')}</div></nav>`;

const TITLE=document.title,PART=['prints','updates','song','about','support'];
const spot={get home(){return+store.get('top-y')||0},set home(y){store.set('top-y',y)}};let state=null,turn=0;
const parse=()=>{let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}return Object.hasOwn(byId,h)?{v:'app',id:h}:{v:'home',id:'',part:PART.includes(h)?h:''}};
const jumpTo=(y,s)=>scrollTo({top:y,behavior:s&&moving()?'smooth':'instant'});
const to=(el,s=true)=>el&&jumpTo(el.getBoundingClientRect().top+scrollY-$('.top').offsetHeight,s);
function route(){const next=parse(),prev=state,mine=++turn;
 if(prev&&prev.v==='home'){spot.home=scrollY;if(next.v==='home'){state=next;next.part?to($('#'+next.part)):jumpTo(0,true);return}}
 const back=!prev&&/reload|back_forward/.test((performance.getEntriesByType('navigation')[0]||{}).type);
 const hero=next.id||(prev&&prev.id),mark=()=>{const e=hero&&$(`[data-hero="${hero}"]`,root);if(e)e.style.viewTransitionName='hero';return e};
 const paint=()=>{if(mine!==turn)return;state=next;root.innerHTML=next.id?app(byId[next.id]):home();breaks(root);
  if(next.part&&!(back&&store.get('top-y')))to($('#'+next.part),false);else jumpTo(!next.id&&(prev||back)?spot.home:0);
  const c=$('.mini [aria-current]');if(c){const b=c.parentElement;b.scrollLeft=c.offsetLeft-b.offsetLeft-b.clientWidth/2+c.offsetWidth/2}
  $$('.mini a').forEach(a=>a.dataset.hero===next.id&&a.removeAttribute('data-hero'));
  $$('p',root).forEach(e=>e.childNodes.forEach(n=>{if(n.nodeType===3)n.data=n.data.replace(/マスター Pro (?=買)/g,'マスター\u00a0Pro\u00a0').replace(/(化学|基礎) (?=第\d)/g,'$1\u00a0')}));
  document.title=next.id?byId[next.id].name+'｜i want':TITLE};
 if(!document.startViewTransition||!moving()||!prev){paint();return}
 mark();let e2;const t=document.startViewTransition(()=>{paint();e2=mark()});t.ready.catch(()=>{});t.finished.catch(()=>{}).then(()=>{if(e2)e2.style.viewTransitionName=''});
}
addEventListener('hashchange',route);
addEventListener('pagehide',()=>{if(state.v==='home')spot.home=scrollY});
document.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;const t=e.target.closest('[data-to],[data-top],[data-play]');if(!t)return;
 if('play' in t.dataset){e.preventDefault();const v=document.createElement('video');Object.assign(v,{src:t.getAttribute('href'),poster:'assets/q-lyric-poster.jpg',controls:true,autoplay:true,playsInline:true,width:1280,height:720});v.setAttribute('aria-label','数極のイメージソング「Q」のリリックビデオ');t.replaceWith(v);v.focus();return}
 if(state.v==='home'){e.preventDefault();'top' in t.dataset?jumpTo(0,true):to($('#'+t.dataset.to))}
 else if('top' in t.dataset)spot.home=0});
addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];const now=parse();if(!d||now.v!=='app'||e.metaKey||e.ctrlKey||e.altKey)return;location.hash=near(byId[now.id],d).id});
let tx=null;addEventListener('touchstart',e=>{tx=e.target.closest('.mini,.cards')||e.touches.length>1?null:[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
addEventListener('touchend',e=>{if(!tx||state.v!=='app')return;const x=e.changedTouches[0].clientX-tx[0],y=e.changedTouches[0].clientY-tx[1];if(Math.abs(x)>70&&Math.abs(x)>2*Math.abs(y))location.hash=near(byId[state.id],x<0?1:-1).id},{passive:true});
history.scrollRestoration='manual';route();
}
