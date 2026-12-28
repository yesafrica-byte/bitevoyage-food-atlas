(function(){
'use strict';
const root=document.getElementById('bv-food-atlas');if(!root)return;
const f=document.getElementById('fa-frame'),load=document.getElementById('fa-load');if(!f)return;
const origin=new URL(f.src).origin;let last=0;
window.addEventListener('message',e=>{if(e.origin!==origin||e.source!==f.contentWindow||!e.data||e.data.type!=='bv-food-atlas:resize')return;const h=Number(e.data.height);if(!Number.isFinite(h)||h<300||h>35000)return;const n=Math.ceil(h)+4;if(Math.abs(n-last)>1){last=n;f.style.height=n+'px'}if(load)load.hidden=true});
try{const q=new URLSearchParams(location.search).get('fa');if(q&&/^[a-z0-9-]{1,40}$/.test(q)){const u=new URL(f.src);u.searchParams.set('fa',q);f.src=u.href}}catch{}
const requestHeight=()=>{try{f.contentWindow.postMessage({type:'bv-food-atlas:request-height'},origin)}catch{}};f.addEventListener('load',()=>{requestHeight();if(last&&load)load.hidden=true});requestHeight();
const adNodes=Array.from(root.querySelectorAll('ins.adsbygoogle:not([data-adsbygoogle-status]):not([data-fa-pushed])'));
if(adNodes.length){if(!document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')){const script=document.createElement('script');script.async=true;script.crossOrigin='anonymous';script.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(adNodes[0].dataset.adClient);document.head.append(script)}
 for(const el of adNodes){el.dataset.faPushed='1';try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch{}}
}
})();
