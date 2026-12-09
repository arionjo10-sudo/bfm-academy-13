# Intro fix (v5.6)

## What was wrong
1. `index.html` loaded three big CDN scripts (jsPDF, ExcelJS, QR) *before* `app.js`, so the page sat as an empty header until they finished. That was the blank flash before the intro.
2. The intro was rebuilt every time the app re-rendered (sign-in check, shared records), so the logo faded in, vanished and faded in again.
3. The intro drew three 60px-blurred moving blobs and a huge rotating ray layer, which is heavy on a large retina screen and made the page feel stuck.
4. A home-page announcement change in the previous version re-rendered Home repeatedly. It is fixed in the same update.

## Step 1: index.html
Put this just before `</head>`:
```html
<script>document.documentElement.classList.add("booting");setTimeout(function(){document.documentElement.classList.remove("booting")},6000);</script>
<style>html.booting{background:#070706}html.booting body{background:#070706}html.booting header.top,html.booting #app,html.booting #foot,html.booting #bnav,html.booting .skiplink{visibility:hidden}html.booting body::after{content:"";position:fixed;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:2px solid rgba(198,167,94,.25);border-top-color:#C6A75E;animation:bootspin .8s linear infinite}@keyframes bootspin{to{transform:rotate(360deg)}}</style>
```
Replace the script tags at the bottom with:
```html
<script async src="https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"></script>
<script async src="https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js"></script>
<script async src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js"></script>
<script>window.BFM_VERIFY_BASE = location.href.split('#')[0];</script>
<script defer src="js/config.js"></script>
<script defer src="js/backend.js"></script>
<script defer src="js/courses.js"></script>
<script defer src="js/app.js"></script>
```

## Step 2: css/styles.css (add at the very end)
```css
/* v5.6 intro: lighter on the graphics card, smoother entrance and exit */
html.booting{background:#070706}
html.booting body{background:#070706}
html.booting header.top,html.booting #app,html.booting #foot,html.booting #bnav,html.booting .skiplink{visibility:hidden}
html.booting body::after{content:"";position:fixed;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:2px solid rgba(198,167,94,.25);border-top-color:#C6A75E;animation:bootspin .8s linear infinite}
@keyframes bootspin{to{transform:rotate(360deg)}}
.intro{transition:opacity .3s ease,transform .3s ease;contain:layout paint;background:#070706}
.intro.leaving{opacity:0;transform:scale(1.015);pointer-events:none}
.intro-fx{background:radial-gradient(ellipse at 50% 40%,#17130B,#0A0907 70%)}
.intro-fx i{filter:none!important;opacity:1;background:radial-gradient(circle,rgba(198,167,94,.30),rgba(198,167,94,0) 62%);will-change:transform;animation:inDrift 26s ease-in-out infinite alternate}
.intro-bg::after{inset:-50%!important;height:auto!important;background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(198,167,94,0) 0deg 7deg,rgba(198,167,94,.05) 7deg 9deg)!important;will-change:transform;animation:ashspin 180s linear infinite!important;-webkit-mask:radial-gradient(closest-side,#000 18%,transparent 62%)!important;mask:radial-gradient(closest-side,#000 18%,transparent 62%)!important}
.intro-mark{position:relative;display:grid;place-items:center}
.intro-mark::before{content:"";position:absolute;inset:-14px;border-radius:50%;border:1px solid rgba(198,167,94,.55);opacity:0;animation:ring 3.6s ease-out calc(1.2s - var(--e,0s)) infinite;will-change:transform,opacity}
.intro-logo{box-shadow:0 0 60px rgba(198,167,94,.28)}
@keyframes ring{0%{transform:scale(.9);opacity:.7}100%{transform:scale(1.5);opacity:0}}
.it-1,.it-2,.it-3,.it-4{will-change:transform,opacity;animation:inUp .8s cubic-bezier(.2,.7,.2,1) both}
.it-1{animation-delay:calc(.2s - var(--e,0s))}.it-2{animation-delay:calc(.5s - var(--e,0s))}.it-3{animation-delay:calc(.8s - var(--e,0s))}.it-4{animation-delay:calc(1.1s - var(--e,0s))}
.intro.quick .it-1,.intro.quick .it-2,.intro.quick .it-3,.intro.quick .it-4{animation:none;opacity:1;transform:none;will-change:auto}
.intro.quick .intro-mark::before{animation-delay:0s}
.intro-tag span{display:inline-block}
.intro-foot{position:absolute;left:0;right:0;bottom:clamp(14px,3vh,28px);margin:0;text-align:center;font:600 .72rem/1 var(--fb);letter-spacing:.24em;text-transform:uppercase;color:rgba(246,241,228,.42);z-index:1}
@media (max-height:560px){.intro-foot{display:none}}
@media (prefers-reduced-motion:reduce){.intro-mark::before{animation:none}.intro-mark::before{display:none}}
```

## Step 3: js/app.js (add just before the last line, `render();fromHash();` and `})();`)
```js
/* ===== v5.6: smoother intro: no blank shell, no replay, quick exit ===== */
var INTRO_QUICK=false;try{INTRO_QUICK=!!sessionStorage.getItem('bfm-intro-seen');}catch(e){}
function welcomeView(){
  const g=guestOn();
  const vid=(window.BFM_CONFIG&&window.BFM_CONFIG.introVideo)||'';
  const poster=(window.BFM_CONFIG&&window.BFM_CONFIG.introPoster)||'';
  const quick=INTRO_QUICK?' quick':'';
  return '<section class="intro'+quick+'" aria-labelledby="intro-h">'+
    '<div class="intro-bg" aria-hidden="true">'+
      (vid?'<video class="intro-vid" src="'+esc(vid)+'"'+(poster?' poster="'+esc(poster)+'"':'')+' autoplay muted loop playsinline preload="auto"></video>':'<div class="intro-fx"><i></i><i></i><i></i></div>')+
      '<div class="intro-shade"></div></div>'+
    '<div class="intro-in">'+
      '<span class="intro-mark it-1"><img class="intro-logo" src="'+LOGO_B64+'" alt="Bushwick Family Ministries logo"></span>'+
      '<h1 id="intro-h" class="intro-h it-2">Welcome to BFM Academy</h1>'+
      '<p class="intro-tag it-3"><span>Reach.</span> <span>Teach.</span> <span>Equip.</span></p>'+
      '<div class="intro-cta it-4">'+
        '<button class="intro-btn p" data-act="acct-pub-in">Sign in / Create an account</button>'+
        '<button class="intro-btn s" data-act="acct-pub-guest">Continue as guest</button>'+
      '</div>'+
    '</div>'+
    '<p class="intro-foot">Bushwick Family Ministries</p></section>';
}
{const _r=render;render=function(){
  const old=document.querySelector('#app .intro');
  _r.apply(this,arguments);
  try{
    const nu=document.querySelector('#app .intro');
    if(nu){
      /* a re-render builds a fresh intro: start its animations where the last one was, so nothing restarts or flashes */
      if(old&&window.__introT0)nu.style.setProperty('--e',((performance.now()-window.__introT0)/1000).toFixed(3)+'s');
      else{window.__introT0=performance.now();try{sessionStorage.setItem('bfm-intro-seen','1');}catch(e){}}
    }else window.__introT0=0;
    document.body.classList.toggle('intro-on',!!nu);
    document.documentElement.classList.remove('booting');
  }catch(e){}
};}
/* fade the intro out, then go on */
document.addEventListener('click',function(ev){
  const b=ev.target&&ev.target.closest?ev.target.closest('.intro .intro-btn'):null;
  if(!b||b.__go)return;
  const it=b.closest('.intro');if(!it||it.classList.contains('leaving'))return;
  ev.preventDefault();ev.stopImmediatePropagation();
  it.classList.add('leaving');
  try{sessionStorage.setItem('bfm-intro-done','1');}catch(e){}
  setTimeout(()=>{b.__go=true;try{b.click();}finally{b.__go=false;}},300);
},true);

/* the intro plays once per visit: after you move past it, Home goes straight to sign-in (or the page) until the tab is closed */
{const _pg=pubGate;pubGate=function(n){
  let done=false;try{done=!!sessionStorage.getItem('bfm-intro-done');}catch(e){}
  if(done&&(n==='home'||n==='welcome')){return guestOn()?'':null;}
  return _pg.apply(this,arguments);
};}

/* ===== v5.6: reload keeps you on the same page ===== */
{const _go=go;go=function(n,a){
  const r=_go.apply(this,arguments);
  try{
    if(n&&n!=='verify'&&typeof history!=='undefined'&&history.replaceState){
      const seg=[n].concat(Array.isArray(a)?a:[]).map(x=>encodeURIComponent(String(x)));
      const h='#/'+seg.join('/');
      if(location.hash!==h)history.replaceState(null,'',location.pathname+location.search+h);
    }
  }catch(e){}
  return r;
};}
function fromHash(){
  let h='';try{h=(typeof location!=='undefined'&&location.hash||'').replace(/^#/,'');}catch(e){}
  if(h.indexOf('verify-')===0){go('verify',[h.slice(7)]);return true;}
  if(h.indexOf('/')===0){
    const p=h.slice(1).split('/').map(x=>{try{return decodeURIComponent(x);}catch(e){return x;}}).filter((x,i)=>i===0?!!x:true);
    if(p[0]&&p[0]!=='verify'&&/^[a-z][a-z0-9-]{0,30}$/i.test(p[0])&&(p[0]!==V.n||p.slice(1).join('/')!==(V.a||[]).join('/'))){go(p[0],p.slice(1));return true;}
  }
  return false;
}
```

Raise `CACHE` in `sw.js` (for example `bfm-academy-5.6.1`) so browsers fetch the update.
