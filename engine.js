(function(root,factory){const v=factory(typeof module==='object'&&module.exports?require('./data.js'):root.FA_DATA);if(typeof module==='object'&&module.exports)module.exports=v;else root.FA_ENGINE=v})(typeof globalThis==='undefined'?this:globalThis,function(D){
'use strict';
const list=D.dishes,map=new Map(list.map(d=>[d.id,d])),ids=list.map(d=>d.id);
const dateKey=(ms=Date.now())=>new Date(ms+9*36e5).toISOString().slice(0,10);
function hash(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function shuffled(a,seed){let h=hash(seed);const r=()=>{h=(h+0x6D2B79F5)|0;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296};let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function daily(key){let n=Math.floor(Date.parse(key+'T00:00:00Z')/864e5);if(!Number.isFinite(n))n=Math.floor(Date.now()/864e5);let block=Math.floor(n/ids.length),i=((n%ids.length)+ids.length)%ids.length;return map.get(shuffled(ids,'FA daily v1 '+block)[i])}
const normalize=v=>String(v||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
function defaults(){return {region:'all',country:'all',type:'all',taste:'all',query:'',view:'all'}}
function cleanFilters(x){let f=defaults();if(!x||typeof x!=='object')return f;for(const k of ['region','country','type','taste','view']){const valid=k==='region'?D.regions:k==='country'?D.countries:k==='type'?D.types:k==='taste'?D.tastes:{saved:1,tried:1};if(x[k]==='all'||Object.prototype.hasOwnProperty.call(valid,x[k]))f[k]=x[k]}
if(f.country!=='all'&&f.region!=='all'&&D.countries[f.country].region!==f.region)f.country='all';
if(typeof x.query==='string')f.query=x.query.slice(0,100);return f}
function fresh(){return {v:1,saved:[],tried:[],recent:[],filters:defaults(),selected:''}}
const cleanIds=a=>Array.isArray(a)?[...new Set(a.filter(id=>map.has(id)))]:[];
function load(raw){try{const x=JSON.parse(raw);if(!x||x.v!==1)return fresh();return {v:1,saved:cleanIds(x.saved),tried:cleanIds(x.tried),recent:cleanIds(x.recent),filters:cleanFilters(x.filters),selected:map.has(x.selected)?x.selected:''}}catch{return fresh()}}
function filtered(s,filters=s.filters){const f=cleanFilters(filters),q=normalize(f.query),terms=q.split(' ').filter(Boolean);return list.filter(d=>{
 if(f.region!=='all'&&d.region!==f.region||f.country!=='all'&&d.country!==f.country||f.type!=='all'&&d.type!==f.type||f.taste!=='all'&&!d.tastes.includes(f.taste))return false;
 if(f.view==='saved'&&!s.saved.includes(d.id)||f.view==='tried'&&!s.tried.includes(d.id))return false;
 const c=D.countries[d.country],hay=normalize([d.name,d.local,c.name,D.regions[d.region],D.types[d.type],d.ingredients,d.desc,...d.tastes.map(t=>D.tastes[t])].join(' '));return terms.every(t=>hay.includes(t));
})}
function toggle(s,key,id){if(!['saved','tried'].includes(key)||!map.has(id))return false;let i=s[key].indexOf(id);if(i>=0){s[key].splice(i,1);return false}s[key].push(id);return true}
function pick(s,candidates=filtered(s),rng=Math.random){if(!candidates.length)return null;let pool=candidates.filter(d=>!s.recent.includes(d.id));if(!pool.length){const last=s.recent[s.recent.length-1];s.recent=s.recent.filter(id=>!candidates.some(d=>d.id===id));pool=candidates.length>1?candidates.filter(d=>d.id!==last):candidates.slice()}
 const i=Math.min(pool.length-1,Math.max(0,Math.floor(rng()*pool.length))),d=pool[i];s.recent=s.recent.filter(x=>x!==d.id);s.recent.push(d.id);s.selected=d.id;return d}
function groups(s,k='saved'){const result={};for(const id of s[k]||[]){const d=map.get(id);if(d)(result[d.country]??=[]).push(d)}return Object.entries(result).map(([id,dishes])=>({country:D.countries[id],dishes})).sort((a,b)=>a.country.name.localeCompare(b.country.name,'ko'))}
function stats(s){return {saved:s.saved.length,tried:s.tried.length,countries:groups(s,'tried').length,regions:new Set(s.tried.map(id=>map.get(id)?.region).filter(Boolean)).size}}
function wishlist(s){const g=groups(s,'saved');return 'WORLD FOOD ATLAS · 나의 미식 버킷리스트\n'+(g.length?g.map(x=>x.country.name+': '+x.dishes.map(d=>d.name).join(', ')).join('\n'):'저장한 음식 없음')}
return {dateKey,daily,normalize,defaults,cleanFilters,fresh,load,filtered,toggle,pick,groups,stats,wishlist,map};
});
