/* Power Breakers website content.
 * Events, team profiles and any text changed in the Team Hub (hub.html) are loaded from here and applied to the page.
 * If the server cannot be reached, the page keeps its built-in text and the last copy this browser saw. */
(function(){
'use strict';
if(window.__pbContent)return;window.__pbContent=1;
var API='https://breaker-vision-scorer.vercel.app';
try{if(/^localhost$/.test(location.hostname)&&localStorage.getItem('pb.api'))API=localStorage.getItem('pb.api')}catch(e){}
var DEFAULTS={"rev": 0, "season": "2025–26", "events": [{"id": "e0", "name": "Summer Build Season Kickoff", "date": "2026-06-28", "end": "", "location": "Team Workshop", "link": "", "note": ""}, {"id": "e1", "name": "OnShape CAD Workshop", "date": "2026-07-06", "end": "", "location": "Cornerstone Elem.", "link": "", "note": ""}, {"id": "e2", "name": "Discovery Green STEM Day", "date": "2026-07-18", "end": "", "location": "Houston, TX", "link": "", "note": ""}, {"id": "e3", "name": "Fall Fest Outreach Booth", "date": "2026-10-10", "end": "", "location": "Sugar Land", "link": "", "note": ""}, {"id": "e4", "name": "DECODE League Meet #1", "date": "2026-11-14", "end": "", "location": "Houston, TX", "link": "", "note": ""}, {"id": "lm2", "name": "League Meet 2", "date": "2027-01-16", "end": "", "location": "Dulles High School, Sugar Land", "link": "https://ftc-events.firstinspires.org/2026/USTXHOGM2", "note": ""}, {"id": "lm3", "name": "League Meet 3", "date": "2027-01-30", "end": "", "location": "James Reese Career & Technical Center, Sugar Land", "link": "https://ftc-events.firstinspires.org/2026/USTXHOGM3", "note": ""}, {"id": "lt", "name": "League Tournament", "date": "2027-02-06", "end": "", "location": "James Reese Career & Technical Center, Sugar Land", "link": "https://ftc-events.firstinspires.org/2026/USTXHOGLT", "note": ""}], "members": [{"id": "tanish", "name": "Tanish Gade", "year": "5th Year", "role": "Co-Captain · CAD Lead · OMF · Portfolio", "quote": "\"forgets to add tolerance on every machined part he designs\"", "photo": "assets/tm-tanish.jpg"}, {"id": "sowmith", "name": "Sowmith Kolla", "year": "5th Year", "role": "Co-Captain · Programming Lead", "quote": "if (velocity1 == velocity1)", "photo": "assets/tm-sowmith.jpg"}, {"id": "rishaan", "name": "Rishaan Chanana", "year": "3rd Year", "role": "OMF Co-Lead · CAD Team", "quote": "\"cerebral & motor function powered purely by the presence of food in the room\"", "photo": "assets/tm-rishaan.jpg"}, {"id": "vivaan", "name": "Vivaan Joshi", "year": "3rd Year", "role": "Portfolio Lead · Build · OMF", "quote": "\"every picture of him looks like it belongs on the front of a Vogue magazine\"", "photo": "assets/tm-vivaan.jpg"}, {"id": "pradhyun", "name": "Pradhyun Pola", "year": "3rd Year", "role": "OMF Co-Lead · Build Lead · CAD", "quote": "\"mood depends entirely on the presence of allen wrenches in the room\"", "photo": "assets/tm-pradhyun.jpg"}, {"id": "divisha", "name": "Divisha Kothapalli", "year": "4th Year", "role": "OMF · Build · Programming", "quote": "\"does not know who Mickey Mouse is and grew up without an iPad\"", "photo": "assets/tm-divisha.jpg"}, {"id": "aarav", "name": "Aarav Ancha", "year": "5th Year", "role": "Build Lead · OMF", "quote": "\"will personally hunt you down if any unwanted picture of him on the internet is traced back to you\"", "photo": "assets/tm-aarav.jpg"}, {"id": "liv", "name": "Liv Puchakayala", "year": "2nd Year", "role": "Build · OMF · Driver", "quote": "\"needs an entire court argument with evidence, rebuttals and counterarguments to convince his mom to let him attend sleepovers\"", "photo": "assets/tm-liv.jpg"}, {"id": "maahir", "name": "Maahir Shah", "year": "1st Year", "role": "OMF · Programming · Portfolio", "quote": "\"thought PLA was spray-paintable\" · veteran of other FTC teams", "photo": ""}, {"id": "aarin", "name": "Aarin Mehta", "year": "1st Year", "role": "OMF · CAD · Portfolio", "quote": "+ quote coming soon · veteran of other FTC teams", "photo": ""}], "coaches": [{"id": "sujan", "name": "Sujan Gade", "year": "", "role": "Nontechnical coach", "quote": "\"if AI can be used here, it will be used here\"", "photo": ""}, {"id": "vasu", "name": "Vasu Kolla", "year": "", "role": "Technical coach", "quote": "\"makes the greatest taquitos known to mankind\"", "photo": ""}], "texts": {}, "links": {}, "images": {}, "counts": {}};
var C=DEFAULTS,EDIT=location.hash==='#pb-edit';
var norm=function(s){return String(s).replace(/\s+/g,' ').trim()};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var photo=function(p){return !p?'':p.indexOf('hub:')===0?API+'/api/hub?op=img&id='+p.slice(4):p};
var file=decodeURIComponent(location.pathname.split('/').pop()||'index.html');
var PAGE=/^(index\.html|Home\.dc\.html)$/.test(file)?'Home':file.replace(/(\.dc)?\.html$/,'');
var SHARED='.pb-sidebar,.pb-topbar,a[href*="#events"][style*="fixed"]',OWN='.pb-ticker-track,[data-pb-own],#pb-ed,script,style,x-dc,noscript,title';
var scope=function(el){return el.closest(SHARED)?'*':PAGE};

/* the raw page template sits in <x-dc> until the site framework has read it: never touch that copy */
function live(q){return Array.prototype.filter.call(document.querySelectorAll(q),function(e){return !e.closest('x-dc')})}

/* ---- events: compared with today's real date ---- */
function upcoming(){
  var now=new Date();now.setHours(0,0,0,0);
  return (C.events||[]).filter(function(e){return e.date}).map(function(e){var d=new Date(e.date+'T00:00:00'),end=new Date((e.end&&e.end>e.date?e.end:e.date)+'T00:00:00');return{e:e,d:d,end:end,days:Math.round((d-now)/864e5)}}).filter(function(x){return x.end>=now}).sort(function(a,b){return a.d-b.d});
}
var fmt=function(d,o){return d.toLocaleDateString('en-US',o||{month:'short',day:'numeric'})};
var when=function(x){return x.days<0?'NOW':x.days===0?'TODAY':x.days===1?'TOMORROW':x.days<=14?'IN '+x.days+' DAYS':fmt(x.d).toUpperCase()};
var range=function(x){return fmt(x.d,{weekday:'short',month:'short',day:'numeric'})+(x.end>x.d?' to '+fmt(x.end,{weekday:'short',month:'short',day:'numeric'}):'')};
function once(el,sig){if(el.__pb===sig&&el.querySelector('[data-pb-own]'))return false;el.__pb=sig;return true}
/* React owns these elements: hide what it put there and add ours beside it. Removing its nodes crashes its next render. */
function fill(el,html){
  Array.prototype.slice.call(el.children).forEach(function(c){if(c.hasAttribute('data-pb-own'))c.remove();else c.style.display='none'});
  var t=document.createElement('template');t.innerHTML=html;el.appendChild(t.content);
}
function label(el,t){var n=el.firstChild;if(n&&n.nodeType===3&&n.nodeValue!==t)n.nodeValue=t}
function ticker(){
  var el=live('.pb-ticker-track')[0];if(!el)return;
  var all=upcoming(),soon=all.filter(function(x){return x.days<=14}),list=soon.length?soon:all.slice(0,3);
  if(!once(el,JSON.stringify(list)))return;
  var one=list.length?list.map(function(x){return '<span style="display:inline-flex;align-items:center;gap:9px;padding:0 26px;"><span style="font-family:\'JetBrains Mono\',monospace;font-size:10px;letter-spacing:.12em;background:#0a0908;color:#FAB601;padding:3px 7px;">'+when(x)+'</span>'+esc(x.e.name)+(x.e.location?' &nbsp;/&nbsp; '+esc(x.e.location):'')+'</span>'}).join(''):'<span style="padding:0 26px;">New events are posted here as they are scheduled</span>';
  var n=list.length?Math.max(1,Math.ceil(8/list.length)):4,half='';while(n--)half+=one;
  fill(el,'<div data-pb-own style="display:flex;">'+half+'</div><div data-pb-own style="display:flex;" aria-hidden="true">'+half+'</div>');
  el.style.animation=matchMedia('(prefers-reduced-motion:reduce)').matches?'none':'pbTicker '+Math.max(24,el.scrollWidth/2/60)+'s linear infinite';
}
function eventList(){
  live('[data-pb-events]').forEach(function(el){
    var list=upcoming();if(!once(el,JSON.stringify(list)))return;
    fill(el,'<div data-pb-own style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px;">'+(list.length?list.map(function(x){
      var u=/^(https?:\/\/|mailto:)/i.test(x.e.link||'')?x.e.link:'';
      return '<div style="border:1px solid rgba(255,255,255,.12);border-top:4px solid #FAB601;background:#0c0b09;padding:20px;"><div style="font-family:\'Saira Condensed\',sans-serif;font-weight:700;font-size:15px;color:#FAB601;">'+when(x)+'</div><h3 style="font-family:\'Saira Condensed\',sans-serif;font-weight:800;font-size:23px;line-height:1.05;margin:8px 0;color:#F4F1EA;">'+esc(x.e.name)+'</h3><div style="font-size:14px;line-height:1.5;color:#C3BDB2;">'+range(x)+(x.e.location?'<br>'+esc(x.e.location):'')+'</div>'+(x.e.note?'<p style="font-size:14px;line-height:1.55;color:#9A958C;margin:10px 0 0;">'+esc(x.e.note)+'</p>':'')+(u?'<a href="'+esc(u)+'" target="_blank" rel="noopener" style="display:inline-block;margin-top:12px;color:#FAB601;">Event details</a>':'')+'</div>'}).join(''):'<p style="font-size:16px;color:#C3BDB2;margin:0;">Nothing on the calendar right now. New events are posted here as they are scheduled.</p>')+'</div>');
  });
}

/* ---- team profiles ---- */
var MONO="font-family:'JetBrains Mono',monospace;",HEAD="font-family:'Saira Condensed',sans-serif;font-weight:800;text-transform:uppercase;margin:0;color:#F4F1EA;line-height:1;";
var face=function(m,css){return m.photo?'<img src="'+esc(photo(m.photo))+'" alt="'+esc(m.name)+'" loading="lazy" style="'+css+'object-fit:cover;object-position:50% 20%;background:#000;">':'<div aria-hidden="true" style="'+css+'display:flex;align-items:center;justify-content:center;background:#141210;font:800 64px \'Saira Condensed\',sans-serif;color:#4a443a;">'+esc(m.name.split(/\s+/).map(function(w){return w[0]}).slice(0,2).join(''))+'</div>'};
var quote=function(m,css){return m.quote?'<p style="font-size:13.5px;line-height:1.55;color:#9A958C;'+css+'border-top:1px solid rgba(255,255,255,.08);padding-top:12px;font-style:italic;">'+esc(m.quote)+'</p>':''};
function people(){
  live('[data-pb-members]').forEach(function(el){
    if(!once(el,JSON.stringify(C.members)))return;
    fill(el,(C.members||[]).map(function(m,i){return '<div class="tm-card" data-pb-own>'+face(m,'width:100%;aspect-ratio:4/5;')+'<div style="padding:20px;display:flex;flex-direction:column;gap:10px;flex:1;"><div style="display:flex;justify-content:space-between;align-items:center;"><span style="'+MONO+'font-size:10px;letter-spacing:.14em;color:#8E887E;">'+String(i+1).padStart(2,'0')+'</span>'+(m.year?'<span style="'+MONO+'font-size:10px;letter-spacing:.1em;color:#FAB601;border:1px solid rgba(250,182,1,.35);padding:4px 9px;text-transform:uppercase;">'+esc(m.year)+'</span>':'')+'</div><h3 style="'+HEAD+'font-size:25px;">'+esc(m.name)+'</h3><div style="'+MONO+'font-size:10.5px;line-height:1.6;color:#C9A24B;">'+esc(m.role)+'</div>'+quote(m,'margin:6px 0 0;')+'</div></div>'}).join(''));
  });
  live('[data-pb-coaches]').forEach(function(el){
    if(!once(el,JSON.stringify(C.coaches)))return;
    fill(el,(C.coaches||[]).map(function(m){return '<div class="tm-card" data-pb-own style="flex-direction:row;align-items:stretch;">'+face(m,'width:150px;min-height:190px;flex-shrink:0;')+'<div style="padding:22px;display:flex;flex-direction:column;gap:10px;flex:1;min-width:0;"><span style="'+MONO+'font-size:10px;letter-spacing:.1em;color:#FAB601;text-transform:uppercase;">'+esc(m.role)+'</span><h3 style="'+HEAD+'font-size:27px;">'+esc(m.name)+'</h3>'+quote(m,'margin:auto 0 0;')+'</div></div>'}).join(''));
  });
  var s=(C.members||[]).length,c=(C.coaches||[]).length,w=function(n,a){return n+' '+a+(n===1?'':a==='COACH'?'ES':'S')};
  live('[data-pb-headcount]').forEach(function(el){var t=w(s,'ENGINEER')+' / '+w(c,'COACH');label(el,t)});
  live('[data-pb-season]').forEach(function(el){var t='POWER BREAKERS / '+(C.season||'').toUpperCase()+' ROSTER';label(el,t)});
}

/* ---- any other text, link, number or picture: matched by its original wording ---- */
var orig=new WeakMap();
function origText(n){var o=orig.get(n);if(!o||(n.nodeValue!==o.now)){o={was:n.nodeValue,now:n.nodeValue};orig.set(n,o)}return o}
function attr(el,name){var k='__pb_'+name,o=el[k];var v=el.getAttribute(name);if(!o||v!==o.now)o=el[k]={was:v,now:v};return o}
function imgKey(i){return scope(i)+'|'+(norm(i.getAttribute('alt')||'')||(attr(i,'src').was||'').split('/').pop())}
function swap(){
  if(!document.body)return;
  var T=C.texts||{},K=C.links||{},I=C.images||{},N=C.counts||{},w=document.createTreeWalker(document.body,4),n,p,o,key,v;
  while((n=w.nextNode())){p=n.parentElement;if(!p||!norm(n.nodeValue)||p.closest(OWN)||p.hasAttribute('data-count-to'))continue;
    o=origText(n);key=scope(p)+'|'+norm(o.was);v=key in T?o.was.match(/^\s*/)[0]+T[key]+o.was.match(/\s*$/)[0]:o.was;if(n.nodeValue!==v){o.now=v;n.nodeValue=v}}
  live('a[href]').forEach(function(a){if(a.closest(OWN))return;var o=attr(a,'href'),k=scope(a)+'|'+o.was,v=K[k]||o.was;if(a.getAttribute('href')!==v&&!/^\s*javascript:/i.test(v)){o.now=v;a.setAttribute('href',v)}});
  live('img').forEach(function(i){if(i.closest(OWN))return;var o=attr(i,'src'),v=I[imgKey(i)]?photo(I[imgKey(i)]):o.was;if(v&&i.getAttribute('src')!==v){o.now=v;i.setAttribute('src',v)}});
  live('[data-count-to]').forEach(function(el){var k=countKey(el),v=N[k];if(v===undefined||el.__pbN===v)return;el.__pbN=v;el.setAttribute('data-count-to',parseFloat(v));setTimeout(function(){if(parseFloat(el.textContent.replace(/[^\d.]/g,''))>0)showCount(el)},2200)});
}
function countKey(el){if(!el.__pbWas)el.__pbWas=el.getAttribute('data-count-to');var l=el.nextElementSibling||el.parentElement;return PAGE+'|'+el.__pbWas+'|'+norm(l&&l!==el.parentElement?(l.firstChild&&orig.get(l.firstChild)?orig.get(l.firstChild).was:l.textContent):'').slice(0,80)}
function showCount(el){var v=(el.getAttribute('data-count-prefix')||'')+Math.round(parseFloat(el.getAttribute('data-count-to'))).toLocaleString()+(el.getAttribute('data-count-suffix')||'');if(el.firstChild&&el.firstChild.nodeType===3)el.firstChild.nodeValue=v;else el.textContent=v}

/* ---- team link in the menu ---- */
function menu(){
  var nav=live('.pb-sidebar nav')[0];if(!nav||nav.querySelector('[data-pb-hub]'))return;
  var a=document.createElement('a');a.href='hub.html';a.setAttribute('data-pb-hub','');a.setAttribute('data-pb-own','');a.textContent='Team Hub';
  a.style.cssText="display:block;margin-top:12px;padding:10px 12px;border:1px solid rgba(250,182,1,.4);font-family:'Saira Condensed',sans-serif;font-weight:700;font-size:15px;letter-spacing:.05em;text-transform:uppercase;color:#FAB601;text-decoration:none;";nav.appendChild(a);
}
var busy=false,queued=false;
function apply(){queued=false;busy=true;try{menu();ticker();eventList();people();swap()}catch(e){console.error('site content',e)}mo.takeRecords();busy=false}
var mo=new MutationObserver(function(){if(!busy&&!queued){queued=true;requestAnimationFrame(apply)}});
mo.observe(document,{childList:true,subtree:true,characterData:true});
function use(c){if(c&&c.rev>=0){C=Object.assign({},DEFAULTS,c);apply()}}
try{use(JSON.parse(localStorage.getItem('pb.content')))}catch(e){}
fetch(API+'/api/hub?op=content'+(EDIT?'&t='+Date.now():'')).then(function(r){return r.json()}).then(function(j){if(j.content){use(j.content);try{localStorage.setItem('pb.content',JSON.stringify(j.content))}catch(e){}}}).catch(function(){});
setInterval(function(){if(document.visibilityState==='visible')ticker()},6e4);
apply();

/* ---- click to edit, only after signing in at hub.html. The server checks the password on every save. ---- */
if(!EDIT)return;
var ed,pass='',code='';
try{pass=sessionStorage.getItem('pb.edit')||'';code=JSON.parse(localStorage.getItem('bvs.pit.code')||'""')}catch(e){}
if(!pass||!code){location.replace('hub.html#site');return}
function post(op,body){var by='';try{by=JSON.parse(localStorage.getItem('bvs.pit.name')||'""')}catch(e){}
  return fetch(API+'/api/hub?op='+op,{method:'POST',headers:{'content-type':'application/json','x-team-code':code,'x-edit-code':pass},body:JSON.stringify(Object.assign({by:by},body))}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error);return j})})}
function ui(){
  ed=document.createElement('div');ed.id='pb-ed';
  ed.innerHTML='<style>#pb-ed{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#F4F1EA;color:#0a0908;border-top:4px solid #FAB601;padding:14px clamp(14px,3vw,32px);font:400 16px/1.45 Barlow,sans-serif;max-height:60vh;overflow:auto}#pb-ed button{font:600 16px Barlow,sans-serif;min-height:44px;padding:8px 16px;background:#fff;color:#0a0908;border:1px solid #0a0908;cursor:pointer}#pb-ed button.go{background:#0a0908;color:#F4F1EA}#pb-ed textarea,#pb-ed input{width:100%;box-sizing:border-box;font:400 16px/1.45 Barlow,sans-serif;padding:10px;border:1px solid #0a0908;background:#fff;color:#0a0908;margin:4px 0 10px}#pb-ed .r{display:flex;gap:10px;flex-wrap:wrap;align-items:center}#pb-ed label{display:block}#pb-ed :focus-visible{outline:3px solid #FAB601;outline-offset:2px}body{padding-bottom:90px!important}main *,.pb-sidebar *{cursor:pointer!important}.pb-hot{outline:2px dashed #FAB601!important;outline-offset:3px}</style><div data-b></div>';
  document.body.appendChild(ed);idle();
}
function idle(msg){ed.querySelector('[data-b]').innerHTML='<div class="r"><b>Editing '+esc(PAGE)+'</b><span role="status">'+esc(msg||'Click any text, number or picture. Changes go live when you save them.')+'</span><button data-x>Done</button></div>';ed.querySelector('[data-x]').onclick=function(){location.href='hub.html#site'}}
function form(html,save,reset){
  var b=ed.querySelector('[data-b]');b.innerHTML='<form>'+html+'<div class="r"><button class="go">Save</button><button type="button" data-c>Cancel</button>'+(reset?'<button type="button" data-o>Put the original back</button>':'')+'<span role="alert"></span></div></form>';
  var f=b.firstChild,go=function(p){f.querySelectorAll('button').forEach(function(x){x.disabled=true});f.querySelector('[role=alert]').textContent='Saving';
    Promise.resolve().then(p).then(function(patch){return post('content',{patch:patch})}).then(function(j){live('[data-count-to]').forEach(function(e){e.__pbN=null});use(j.content);try{localStorage.setItem('pb.content',JSON.stringify(j.content))}catch(e){}idle('Saved. Visitors see it within a minute.')}).catch(function(e){f.querySelectorAll('button').forEach(function(x){x.disabled=false});f.querySelector('[role=alert]').textContent=/password|bad_/.test(e.message)?'Your sign-in expired. Open the hub and sign in again.':'That did not save. Try again.'})};
  f.onsubmit=function(e){e.preventDefault();go(function(){return save(f)})};f.querySelector('[data-c]').onclick=function(){idle()};if(reset)f.querySelector('[data-o]').onclick=function(){go(reset)};
  var i=f.querySelector('textarea,input');if(i)i.focus();
}
var one=function(k,v){var o={};o[k]=v;return o};
function pick(e){
  var t=e.target;if(t.closest('#pb-ed'))return;
  if(t.closest('button,iframe')&&!t.closest('[data-pb-own]'))return;
  e.preventDefault();e.stopPropagation();
  if(t.closest('.pb-ticker-track,[data-pb-own]')||t.closest('[data-pb-headcount],[data-pb-season]')){idle('Events and profiles are edited as lists. Press Done to go there.');return}
  var c=t.closest('[data-count-to]');
  if(c){var k=countKey(c);return form('<label>Number<input name="v" type="number" step="any" value="'+esc(c.getAttribute('data-count-to'))+'"></label>',function(f){return{counts:one(k,f.elements.v.value)}},k in(C.counts||{})?function(){setTimeout(function(){c.setAttribute('data-count-to',c.__pbWas);showCount(c)},900);return{counts:one(k,null)}}:null)}
  if(t.tagName==='IMG'){var ik=imgKey(t);return form('<label>New picture<input name="p" type="file" accept="image/*" required></label>',function(f){return shrink(f.elements.p.files[0]).then(function(d){return post('img',{data:d})}).then(function(j){return{images:one(ik,j.photo)}})},ik in(C.images||{})?function(){return{images:one(ik,null)}}:null)}
  /* the piece of text under the pointer, or the first one inside what was clicked */
  var n=null,r=document.caretRangeFromPoint?document.caretRangeFromPoint(e.clientX,e.clientY):null;
  if(r&&r.startContainer.nodeType===3&&t.contains(r.startContainer)&&norm(r.startContainer.nodeValue))n=r.startContainer;
  if(!n){var w=document.createTreeWalker(t,4),x;if(t.textContent.length<600)while((x=w.nextNode()))if(norm(x.nodeValue)){n=x;break}}
  if(!n){idle('Nothing to edit there. Click directly on text, a number or a picture.');return}
  var key=scope(n.parentElement)+'|'+norm(origText(n).was),a=n.parentElement.closest('a[href]'),ak=a&&scope(a)+'|'+attr(a,'href').was;
  form('<label>Text<textarea name="v" rows="3">'+esc(norm(n.nodeValue))+'</textarea></label>'+(a?'<label>Where it links<input name="h" value="'+esc(a.getAttribute('href'))+'"></label>':''),function(f){var p={texts:one(key,norm(f.elements.v.value)||' ')};if(a&&f.elements.h.value!==a.getAttribute('href'))p.links=one(ak,f.elements.h.value||null);return p},key in(C.texts||{})||(a&&ak in(C.links||{}))?function(){var p={texts:one(key,null)};if(a)p.links=one(ak,null);return p}:null);
}
function shrink(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),i=new Image();i.onload=function(){var k=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=i.naturalWidth*k;c.height=i.naturalHeight*k;var g=c.getContext('2d');g.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);var d='';
  /* keep see-through logos see-through */
  if(/png|webp|svg/.test(file.type))d=c.toDataURL('image/png');if(!d||d.length>640000){g.globalCompositeOperation='destination-over';g.fillStyle='#0a0908';g.fillRect(0,0,c.width,c.height);[.85,.7,.55,.4].some(function(q){d=c.toDataURL('image/jpeg',q);return d.length<640000})}ok(d)};i.onerror=function(){no(new Error('image'))};i.src=u})}
var hot;document.addEventListener('mouseover',function(e){if(hot)hot.classList.remove('pb-hot');hot=null;var t=e.target;if(t.closest&&!t.closest('#pb-ed')&&t!==document.body&&(t.tagName==='IMG'||norm(t.textContent)&&t.textContent.length<600)){hot=t;t.classList.add('pb-hot')}});
document.addEventListener('click',pick,true);
var wait=setInterval(function(){if(document.querySelector('.pb-sidebar')){clearInterval(wait);ui()}},150);
})();
