(function(){
'use strict';
const D=window.FA_DATA,E=window.FA_ENGINE,C=window.FA_CONFIG,$=id=>document.getElementById(id),K='bv.food.atlas.v1';
let s,storageOK=true;try{s=E.load(localStorage.getItem(K))}catch{s=E.fresh();storageOK=false}
let page=0,day=E.dateKey(),selected=E.map.has(s.selected)?s.selected:'',shareFeedback='',listFeedback='',initialLink=false;
const PAGE=12,esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const info=d=>D.countries[d.country],img=(d,cls='',lazy=true)=>'<img class="'+cls+'" src="foods/'+d.id+'.webp" width="360" height="360" alt="'+esc(d.name)+' AI 표현 이미지" '+(lazy?'loading="lazy"':'fetchpriority="high"')+' decoding="async">';
const badge=d=>'<span class="country-badge">'+info(d).flag+' '+esc(info(d).name)+'</span>';
const tags=d=>d.tastes.map(t=>'<span class="taste">'+esc(D.tastes[t])+'</span>').join('');
function save(){try{localStorage.setItem(K,JSON.stringify(s));storageOK=true}catch{storageOK=false}$('storage-note').textContent=storageOK?'기록은 현재 브라우저에 저장됩니다.':'브라우저 저장이 제한되어 있어 페이지를 닫으면 기록을 잃을 수 있습니다.'}
function options(obj,all){return '<option value="all">'+all+'</option>'+Object.entries(obj).map(([id,name])=>'<option value="'+id+'">'+esc(typeof name==='string'?name:name.name)+'</option>').join('')}
function controls(){
 const f=s.filters;
 $('region-buttons').innerHTML=[['all','전 세계'],...Object.entries(D.regions)].map(([id,name])=>'<button type="button" class="pill '+(f.region===id?'selected':'')+'" data-region="'+id+'" aria-pressed="'+(f.region===id)+'">'+esc(name)+'</button>').join('');
 document.querySelectorAll('[data-view]').forEach(el=>{let on=f.view===el.dataset.view;el.classList.toggle('selected',on);el.setAttribute('aria-pressed',String(on))});
 const filtered=Object.fromEntries(Object.entries(D.countries).filter(([id,c])=>f.region==='all'||c.region===f.region).sort((a,b)=>a[1].name.localeCompare(b[1].name,'ko')));
 $('country').innerHTML=options(filtered,'전체 나라');$('country').value=f.country;
 $('type').value=f.type;$('taste').value=f.taste;if($('search').value!==f.query)$('search').value=f.query;
}
function stats(){let n=E.stats(s);$('saved-count').textContent=n.saved;$('tried-count').textContent=n.tried+' / '+D.dishes.length;$('country-count').textContent=n.countries+' / '+Object.keys(D.countries).length;$('region-count').textContent=n.regions+' / '+Object.keys(D.regions).length}
function daily(){
 const d=E.daily(day);$('daily-card').innerHTML='<div class="daily-photo">'+img(d,'',false)+'<span class="ai-label">AI 음식 예시</span></div><div class="daily-text"><span class="daily-label">오늘의 미식 · '+day+'</span><h2>'+esc(d.name)+'</h2>'+badge(d)+'<p>'+esc(d.desc)+'</p><div class="actions"><button type="button" class="pill gold" data-action="detail" data-id="'+d.id+'">음식 알아보기 →</button><button type="button" class="pill" data-action="saved" data-id="'+d.id+'" aria-pressed="'+s.saved.includes(d.id)+'">'+(s.saved.includes(d.id)?'♥ 저장됨':'♡ 저장')+'</button></div></div>';
}
function card(d){
 let isSaved=s.saved.includes(d.id),isTried=s.tried.includes(d.id);
 return '<article class="food-card"><button type="button" class="food-photo" data-action="detail" data-id="'+d.id+'" aria-label="'+esc(d.name)+' 상세 보기">'+img(d)+'<span class="ai-label">AI 예시</span></button><div class="food-info">'+badge(d)+'<h3><button type="button" class="food-title" data-action="detail" data-id="'+d.id+'">'+esc(d.name)+'</button></h3><small class="local">'+esc(d.local)+'</small><p>'+esc(d.desc)+'</p><div class="tastes">'+tags(d)+'</div><div class="card-actions"><button type="button" class="pill '+(isSaved?'saved':'')+'" data-action="saved" data-id="'+d.id+'" aria-pressed="'+isSaved+'" aria-label="'+esc(d.name)+' 먹고 싶은 음식 '+(isSaved?'해제':'저장')+'">'+(isSaved?'♥ 저장됨':'♡ 저장')+'</button><button type="button" class="pill '+(isTried?'tried':'')+'" data-action="tried" data-id="'+d.id+'" aria-pressed="'+isTried+'" aria-label="'+esc(d.name)+' 먹어본 음식 '+(isTried?'해제':'표시')+'">'+(isTried?'✓ 먹어봄':'먹어봤어요')+'</button></div></div></article>';
}
function grid(){
 const list=E.filtered(s),last=Math.max(0,Math.ceil(list.length/PAGE)-1);page=Math.min(last,Math.max(0,page));$('matched').textContent=list.length+'개 음식';$('random').disabled=!list.length;
 $('food-grid').innerHTML=list.length?list.slice(page*PAGE,(page+1)*PAGE).map(card).join(''):'<div class="empty"><h3>조건에 맞는 음식이 없어요</h3><p>검색어를 줄이거나 지역 및 맛 조건을 변경해 보세요.</p><button class="pill" type="button" data-action="reset">전체 음식 보기</button></div>';
 $('pagination').innerHTML=list.length?'<button type="button" class="pill small" data-action="prev" '+(page===0?'disabled':'')+'>‹ 이전</button><span>'+(page+1)+' / '+(last+1)+'</span><button type="button" class="pill small" data-action="next" '+(page===last?'disabled':'')+'>다음 ›</button>':'';
}
function detail(){
 const d=E.map.get(selected);$('detail').hidden=!d;if(!d){$('detail').innerHTML='';return}
 const c=info(d),saved=s.saved.includes(d.id),tried=s.tried.includes(d.id);
 $('detail').innerHTML='<div class="detail-head"><span class="daily-label">미식 노트</span><button type="button" class="pill small" data-action="close">닫기 ×</button></div><div class="detail-grid"><div class="detail-photo">'+img(d,'',false)+'<span class="ai-label">AI 음식 예시</span></div><div class="detail-text">'+badge(d)+'<h2>'+esc(d.name)+'</h2><span class="local">'+esc(d.local)+'</span><div class="tastes">'+tags(d)+'</div><p>'+esc(d.desc)+'</p><dl><dt>대표 재료</dt><dd>'+esc(d.ingredients)+'</dd><dt>미식 여행 포인트</dt><dd>'+esc(d.travel)+'</dd></dl><p class="note">지역·조리 방식에 따라 재료와 맛은 다를 수 있습니다.</p><div class="actions"><button class="pill '+(saved?'saved':'')+'" type="button" data-action="saved" data-id="'+d.id+'" aria-pressed="'+saved+'">'+(saved?'♥ 저장됨':'♡ 버킷리스트 저장')+'</button><button class="pill '+(tried?'tried':'')+'" type="button" data-action="tried" data-id="'+d.id+'" aria-pressed="'+tried+'">'+(tried?'✓ 먹어봄':'먹어봤어요')+'</button><button class="pill" type="button" data-action="share" data-id="'+d.id+'">공유</button></div><div class="detail-links"><a href="'+(d.country==='KR'?D.links.domestic:D.links.international)+'" target="_blank" rel="noopener noreferrer">여행지 탐색 ↗</a><a href="'+D.links.window+'#travel-window" target="_blank" rel="noopener noreferrer">여행 일정 계산 ↗</a>'+(d.source?'<a href="'+esc(d.source)+'" target="_blank" rel="noopener noreferrer">문화 참고 자료 ↗</a>':'')+'</div><div id="share-feedback" role="status"></div></div></div>';
 if(shareFeedback)$('share-feedback').textContent=shareFeedback;
}
function wishlist(){
 const g=E.groups(s),n=E.stats(s);
 $('wish-groups').innerHTML=g.length?g.map(({country:c,dishes})=>'<section class="wish-group"><div><b>'+c.flag+' '+esc(c.name)+'</b><span>'+dishes.length+'개</span></div><div class="wish-chips">'+dishes.map(d=>'<button class="pill small" type="button" data-action="detail" data-id="'+d.id+'">'+esc(d.name)+' →</button>').join('')+'</div></section>').join(''):'<div class="empty small-empty"><p>먹고 싶은 음식을 저장하면 이곳에 나라별로 모입니다.</p><a class="pill" href="#explore">음식 찾기 ↑</a></div>';
 $('copy-list').disabled=!g.length;
 $('region-track').innerHTML=Object.entries(D.regions).map(([id,name])=>{let total=D.dishes.filter(d=>d.region===id).length,count=s.tried.filter(x=>E.map.get(x)?.region===id).length;return '<div class="track"><span>'+name+'</span><div class="progress"><i style="width:'+count/total*100+'%"></i></div><b>'+count+' / '+total+'</b></div>'}).join('');
 $('list-feedback').textContent=listFeedback;
}
function render({controlsToo=true}={}){if(controlsToo)controls();stats();daily();grid();detail();wishlist();save();resize()}
function setFilters(changes){s.filters=E.cleanFilters({...s.filters,...changes});page=0;render()}
function open(id,scroll=true){if(!E.map.has(id))return;selected=id;s.selected=id;shareFeedback='';save();detail();resize();if(scroll)setTimeout(()=>$('detail').scrollIntoView({block:'start',behavior:'smooth'}),25)}
function link(id){if(C.postUrl){const u=new URL(C.postUrl);u.searchParams.set('fa',id);u.hash=C.anchor;return u.href}return C.repo+'index.html?fa='+encodeURIComponent(id)+'#explore'}
async function deliver(txt,el,allowShare=false){
 if(allowShare&&navigator.share){try{await navigator.share({title:'WORLD FOOD ATLAS',text:txt});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(txt);if(el)el.textContent='복사했습니다.';resize();return}catch{}
 if(el){el.innerHTML='<label>아래 내용을 복사해 공유하세요.</label><textarea readonly rows="4"></textarea>';const ta=el.querySelector('textarea');ta.value=txt;ta.focus();ta.select()}resize();
}
$('app').addEventListener('click',e=>{
 const target=e.target.closest('button');if(!target||target.disabled)return;
 if(target.dataset.region){let r=target.dataset.region;setFilters({region:r,country:'all'});return}
 if(target.dataset.view){setFilters({view:target.dataset.view});return}
 const a=target.dataset.action,id=target.dataset.id;
 if(a==='detail'){open(id);return}
 if(a==='saved'||a==='tried'){const was=E.toggle(s,a,id);shareFeedback='';listFeedback='';render();return}
 if(a==='close'){selected='';s.selected='';shareFeedback='';detail();save();resize();return}
 if(a==='reset'){reset();return}
 if(a==='prev'||a==='next'){page+=a==='prev'?-1:1;grid();resize();$('food-grid').scrollIntoView({block:'start',behavior:'smooth'});return}
 if(a==='share'&&E.map.has(id)){let d=E.map.get(id);deliver('WORLD FOOD ATLAS · '+info(d).name+' '+d.name+' ('+d.local+')\n'+link(id),$('share-feedback'),true)}
});
function reset(){s.filters=E.defaults();page=0;selected='';s.selected='';shareFeedback='';render()}
$('reset').addEventListener('click',reset);
$('country').addEventListener('change',e=>setFilters({country:e.target.value}));
$('type').addEventListener('change',e=>setFilters({type:e.target.value}));
$('taste').addEventListener('change',e=>setFilters({taste:e.target.value}));
$('search').addEventListener('input',e=>{s.filters.query=e.target.value.slice(0,100);page=0;grid();save();resize()});
$('random').addEventListener('click',()=>{const d=E.pick(s);if(d){open(d.id);save()}});
$('copy-list').addEventListener('click',()=>deliver(E.wishlist(s)+'\n'+(C.postUrl||C.repo+'index.html'),$('list-feedback')));
$('return-blog').href=C.postUrl||'https://www.bitevoyage.com/';
$('type').innerHTML=options(D.types,'전체 종류');$('taste').innerHTML=options(D.tastes,'모든 맛');
const query=new URLSearchParams(location.search),shareId=query.get('fa');if(shareId&&E.map.has(shareId)){selected=shareId;s.selected=shareId;initialLink=true}
const embed=query.get('embed')==='1',allowedHosts=['https://www.bitevoyage.com','https://bitevoyage.com'];let host=allowedHosts[0];try{const ref=new URL(document.referrer).origin;if(allowedHosts.includes(ref))host=ref}catch{}let pending=false,last=0;
function resize(){if(!embed||pending)return;pending=true;requestAnimationFrame(()=>{pending=false;let h=Math.ceil($('app').getBoundingClientRect().height+parseFloat(getComputedStyle(document.body).paddingTop||0)+parseFloat(getComputedStyle(document.body).paddingBottom||0));if(h>0&&Math.abs(h-last)>1){last=h;try{parent.postMessage({type:'bv-food-atlas:resize',height:h},host)}catch{}}})}
if(embed){document.body.classList.add('embed');if('ResizeObserver'in window)new ResizeObserver(resize).observe($('app'));window.addEventListener('message',e=>{if(e.source===parent&&allowedHosts.includes(e.origin)&&e.data&&e.data.type==='bv-food-atlas:request-height'){host=e.origin;last=0;resize()}})}else if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
window.addEventListener('resize',resize);window.addEventListener('load',resize);
function rollover(){let now=E.dateKey();if(now!==day){day=now;daily();resize()}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){rollover();resize()}});setInterval(rollover,30000);
render();if(initialLink)setTimeout(()=>$('detail').scrollIntoView({block:'start',behavior:'auto'}),250);
})();
