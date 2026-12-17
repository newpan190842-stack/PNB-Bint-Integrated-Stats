'use strict';
let currentLang='mix', currentFilter='all';
const $$=(q,r=document)=>Array.from(r.querySelectorAll(q));
const text=(tag,cls,txt)=>{let e=document.createElement(tag);if(cls)e.className=cls;e.textContent=txt||'';return e};
const tr=(tag,cls,th,en,short=false)=>{let e=text(tag,cls,th||en);e.dataset.th=th||en||'';e.dataset.en=en||th||'';if(short)e.dataset.dual='1';return e};
function language(l){currentLang=l;document.documentElement.lang=l==='en'?'en':'th';$$('[data-th][data-en]').forEach(e=>{let t=e.dataset.th,n=e.dataset.en;e.textContent=l==='mix'?(t===n?t:(e.dataset.dual==='1'||e.matches('.mode,.artist,.toolbar button span,nav span,.month span,.access,.info')?t+' / '+n:t)):e.dataset[l]});$$('.lang button').forEach(e=>{e.classList.toggle('active',e.id===l);e.setAttribute('aria-pressed',String(e.id===l))})}
function isConfirmation(...fields){return /ยืนยันสิทธิ์|ยืนยันสิทธิ|ส่งใบเสร็จ|(?:rights?|eligibility|participation|prize|reserve)[\s_-]+confirmation|confirmation[\s_-]+deadline|confirm[\s_-]+(?:rights?|eligibility|participation|prize)|(?:^|[\s_-])confirmation(?:$|[\s_-])/i.test(fields.filter(Boolean).join(' '))}
function isResult(...fields){return /ประกาศ(?:\s*ผล|\s*รางวัล|\s*อันดับ|\s*รายชื่อ|\s*ผู้โชคดี|\s*ผู้ได้รับสิทธิ)|ผล(?:การโหวต|โหวต|คะแนน)|(?:winner|winners|award|awards|prize|prizes|ranking)[\s_-]+(?:announcement|results?)|(?:announcement|results?)[\s_-]+(?:of[\s_-]+)?(?:winners?|awards?|prizes?)|(?:^|[\s_-])(?:results?|ranking[\s_-]+round|winner[\s_-]+announcement)(?:$|[\s_-])/i.test(fields.filter(Boolean).join(' '))}
function isVoting(...fields){return /โหวต|ลงคะแนน|คะแนนโหวต|คะแนนสะสมโหวต|(?:^|[^a-z])(?:vote|votes|voting|ballot|poll|polling|vote[\s_-]+score|voting[\s_-]+score)(?:$|[^a-z])/i.test(fields.filter(Boolean).join(' '))}
function scheduleVisible(v,past,artist,confirmation,result,voting){if(v==='past')return past;if(past)return false;if(v==='all'||v==='upcoming')return true;if(v==='confirmation')return confirmation;if(v==='results')return result;if(v==='voting')return voting;return artist===v}
function filter(v){
  currentFilter=v;
  $$('.toolbar button').forEach(e=>{const active=e.dataset.filter===v;e.classList.toggle('active',active);e.setAttribute('aria-pressed',String(active))});
  let n=0;const now=today();
  $$('.event').forEach(e=>{
    const date=e.dataset.date||String(e.dataset.id||'').slice(0,10);
    if(/^\d{4}-\d{2}-\d{2}$/.test(date))e.dataset.past=String(date<now);
    const past=e.dataset.past==='true';
    const confirmation=e.dataset.confirmation==='true'||isConfirmation(e.dataset.id,e.querySelector('h3')?.textContent,e.querySelector('.mode')?.textContent);
    const fields=[e.dataset.id,e.querySelector('h3')?.textContent,e.querySelector('.mode')?.textContent];
    const result=e.dataset.result==='true'||isResult(...fields);
    const voting=e.dataset.voting==='true'||isVoting(...fields);
    const show=scheduleVisible(v,past,e.dataset.artist,confirmation,result,voting);
    e.classList.toggle('hidden',!show);if(show)n++;
  });
  $$('.month').forEach(e=>e.classList.toggle('hidden',!$$('.event').some(a=>a.dataset.month===e.dataset.month&&!a.classList.contains('hidden'))));
  document.getElementById('empty').classList.toggle('hidden',n!==0)
}
function setupCategoryFilters(){
  const toolbar=document.getElementById('filters');if(!toolbar)return;
  for(const [key,th,en] of [['confirmation','ยืนยันสิทธิ์','Rights confirmation'],['results','ประกาศรางวัล / ผล','Awards & results'],['voting','โหวต / คะแนน','Voting & scores']]){
    if(toolbar.querySelector('[data-filter="'+key+'"]'))continue;
    const b=text('button','','');b.type='button';b.dataset.filter=key;
    b.append(tr('span','',th,en,true));b.onclick=()=>filter(key);
    const past=toolbar.querySelector('[data-filter="past"]');if(past)toolbar.insertBefore(b,past);else toolbar.append(b);
  }
}
function zoom(el){const im=el.querySelector('img');if(!im)return;document.getElementById('large').src=im.src;document.getElementById('viewer').showModal()}
const staticPosters=new Map($$('.event').map(e=>[e.dataset.id,e.querySelector('.poster')?.getAttribute('src')]));
const today=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day};
const http=(v)=>{try{let u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}};
function photo(e){if(typeof e.poster==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(e.poster))return e.poster;if(e.poster===null||e.poster==='')return null;return staticPosters.get(e.id)||null}
function render(events){const empty=document.getElementById('empty');$$('.event,.month').forEach(e=>e.remove());let month='';const now=today();for(const e of [...events].sort((a,b)=>String(a.date).localeCompare(String(b.date)))){if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||''))continue;let m=e.date.slice(0,7),d=new Date(e.date+'T12:00:00Z');if(m!==month){month=m;let h=text('div','month','');h.dataset.month=m;h.append(tr('span','',d.toLocaleDateString('th-TH',{month:'long',year:'numeric',timeZone:'UTC'}),d.toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'})));empty.before(h)}let a=text('article','event','');a.dataset.id=e.id;a.dataset.date=e.date;a.dataset.month=m;a.dataset.artist=e.artist==='PUINOONBINT'?'PNB':e.artist;a.dataset.past=String(e.date<now);a.dataset.confirmation=String(isConfirmation(e.id,e.kind,e.name,e.mode_th,e.mode_en));a.dataset.result=String(isResult(e.id,e.kind,e.name,e.mode_th,e.mode_en));a.dataset.voting=String(isVoting(e.id,e.kind,e.name,e.mode_th,e.mode_en));let day=text('div','day',e.date.slice(-2)),small=text('small','','');small.append(tr('span','',d.toLocaleDateString('th-TH',{weekday:'short',timeZone:'UTC'}),d.toLocaleDateString('en-GB',{weekday:'short',timeZone:'UTC'}).toUpperCase()));day.append(small);a.append(day);let p=photo(e);if(p){let btn=text('button','poster-btn','');btn.type='button';btn.setAttribute('aria-label','View poster');let img=text('img','poster','');img.src=p;img.alt=e.name||'Event poster';btn.append(img);btn.onclick=()=>zoom(btn);a.append(btn)}else a.append(text('div','poster-pending','รอภาพ / Poster pending'));let box=text('div','','');let artist=e.artist==='BINT'?['บิ๊นท์','BINT']:e.artist==='PUINOON'?['ปุยนุ่น','PUINOON']:['ปุยนุ่น–บิ๊นท์','PUINOONBINT'];box.append(tr('span','artist',...artist));if(e.date<now)box.append(text('span','fine',' · Past / ผ่านมาแล้ว'));box.append(text('h3','',e.name));box.append(tr('span','mode',e.mode_th||e.kind,e.mode_en||e.kind,true));box.append(tr('p','info',e.time_th||e.info,e.time_en||e.info));box.append(tr('p','info',e.venue_th,e.venue_en));box.append(tr('p','access',e.access_th||'เงื่อนไขยังรอยืนยัน',e.access_en||'Access TBC'));let source=text('div','source','');source.append(tr('span','',e.source_th||'แหล่งข้อมูล / Source',e.source_en||'Source'));source.append(document.createElement('br'));for(const pair of Array.isArray(e.links)?e.links:e.url?[['Source',e.url]]:[]){if(!Array.isArray(pair))continue;let u=http(pair[1]);if(!u)continue;let link=text('a','',pair[0]+' ↗');link.href=u;link.target='_blank';link.rel='noopener noreferrer';source.append(link)}box.append(source);a.append(box);empty.before(a)}language(currentLang);filter(currentFilter)}
async function sync(){try{const res=await fetch(ENDPOINT+'?id=eq.1&select=events,updated_at',{headers:HEADERS,cache:'no-store'});if(!res.ok)throw Error('HTTP '+res.status);let [r]=await res.json();if(!r||!Array.isArray(r.events))throw Error('Missing data');render(r.events);document.getElementById('sync-status').textContent='Live data · อัปเดต '+new Date(r.updated_at).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT'}catch(err){document.getElementById('sync-status').textContent='Offline snapshot · เชื่อมฐานข้อมูลไม่ได้ (ข้อมูลสำรองอาจไม่ล่าสุด)';console.warn(err)}}
function setupStickyNavigation(){
  const nav=document.querySelector('header nav'),header=document.querySelector('header'),toolbar=document.getElementById('filters');
  if(!nav||!header||document.getElementById('pnb-sticky-nav'))return;
  const bar=document.createElement('div');bar.id='pnb-sticky-nav';
  const inner=document.createElement('div');inner.className='wrap';bar.append(inner);inner.append(nav);header.after(bar);
  nav.setAttribute('aria-label','Main navigation / เมนูหลัก');
  if(toolbar){toolbar.setAttribute('role','group');toolbar.setAttribute('aria-label','Event categories / หมวดกิจกรรม');}
  const style=document.createElement('style');style.textContent=`
    #pnb-sticky-nav{position:sticky;top:0;z-index:50;background:var(--bg);border-bottom:1px solid var(--line);padding:0 12px}
    #pnb-sticky-nav nav{padding:6px 0;height:54px;align-items:center;overflow-x:auto;overflow-y:hidden;flex-wrap:nowrap}
    #pnb-sticky-nav nav a{flex:0 0 auto}
    #filters{position:sticky;top:54px;z-index:40;background:var(--bg);border-bottom:1px solid var(--line);padding:7px 0;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:thin}
    #filters button{white-space:nowrap;flex:0 0 auto}
    section[id],.profile[id]{scroll-margin-top:72px}
    @media print{#pnb-sticky-nav,#filters{display:none!important}}
  `;document.head.append(style);
}
setupCategoryFilters();setupStickyNavigation();language('mix');filter('all');sync();setInterval(()=>{filter(currentFilter);sync()},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
