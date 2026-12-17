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
function expirationCutoff(date){return new Date(Date.parse(date+'T00:00:00Z')-7*86400000).toISOString().slice(0,10)}
function filter(v){
  currentFilter=v;
  $$('.toolbar button').forEach(e=>{const active=e.dataset.filter===v;e.classList.toggle('active',active);e.setAttribute('aria-pressed',String(active))});
  $$('nav a[data-schedule-filter]').forEach(a=>{if(a.dataset.scheduleFilter===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  let n=0;const now=today(),cutoff=expirationCutoff(now);
  $$('.event').forEach(e=>{
    const date=e.dataset.date||String(e.dataset.id||'').slice(0,10);
    if(/^\d{4}-\d{2}-\d{2}$/.test(date))e.dataset.past=String(date<now);
    const past=e.dataset.past==='true';
    const mode=e.querySelector('.mode');
    const fields=[e.dataset.id,e.querySelector('h3')?.textContent,mode?.dataset.th,mode?.dataset.en];
    const confirmation=e.dataset.confirmation===undefined?isConfirmation(...fields):e.dataset.confirmation==='true';
    const result=e.dataset.result===undefined?isResult(...fields):e.dataset.result==='true';
    const voting=e.dataset.voting===undefined?isVoting(...fields):e.dataset.voting==='true';
    const show=(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date>cutoff)&&scheduleVisible(v,past,e.dataset.artist,confirmation,result,voting);
    e.classList.toggle('hidden',!show);if(show)n++;
  });
  $$('.month').forEach(e=>e.classList.toggle('hidden',!$$('.event').some(a=>a.dataset.month===e.dataset.month&&!a.classList.contains('hidden'))));
  document.getElementById('empty').classList.toggle('hidden',n!==0)
}
function chooseScheduleFilter(key){
  filter(key);
  const schedule=document.getElementById('schedule');
  if(schedule)schedule.scrollIntoView({block:'start',behavior:'auto'});
}
function setupCategoryFilters(){
  const toolbar=document.getElementById('filters');
  if(toolbar){
    for(const [key,th,en] of [["all","ทั้งหมด","All"],["upcoming","งานถัดไป","Upcoming"],["PUINOON","ปุยนุ่น","Puinoon"],["BINT","บิ๊นท์","Bint"],["PNB","งานคู่","PuinoonBint"],["confirmation","ยืนยันสิทธิ์","Rights confirmation"],["results","ประกาศรางวัล / ผล","Awards & results"],["voting","โหวต / คะแนน","Voting & scores"],["past","ที่ผ่านมาแล้ว","Past"]]){
      let b=toolbar.querySelector('[data-filter="'+key+'"]');
      if(!b){b=text('button','','');b.type='button';b.dataset.filter=key;b.append(tr('span','',th,en,true));toolbar.append(b)}
      b.onclick=()=>chooseScheduleFilter(key);
    }
  }
  for(const link of $$('header nav a, #pnb-sticky-nav nav a')){
    const target=link.dataset.scheduleFilter||({'#schedule':'all','#puinoon':'PUINOON','#bint':'BINT'})[link.getAttribute('href')];
    if(target){link.dataset.scheduleFilter=target;link.setAttribute('href','#schedule');link.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();chooseScheduleFilter(target);
      if(location.hash!=='#schedule')history.replaceState(null,'','#schedule');
    });}
  }
}
function zoom(el){const im=el.querySelector('img');if(!im)return;document.getElementById('large').src=im.src;document.getElementById('viewer').showModal()}
const staticPosters=new Map($$('.event').map(e=>[e.dataset.id,e.querySelector('.poster')?.getAttribute('src')]));
const today=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day};
const http=(v)=>{try{let u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}};
function photo(e,postersById){
  const valid=p=>typeof p==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p);
  if(valid(e.poster))return e.poster;
  if(typeof e.poster_ref==='string'&&postersById){const shared=postersById.get(e.poster_ref);if(valid(shared))return shared}
  if(e.poster===null||e.poster==='')return null;
  return staticPosters.get(e.id)||null
}
function render(events){const postersById=new Map(events.filter(e=>e&&typeof e.id==='string'&&typeof e.poster==='string'&&e.poster.startsWith('data:image/')).map(e=>[e.id,e.poster]));const empty=document.getElementById('empty');$$('.event,.month').forEach(e=>e.remove());let month='';const now=today();for(const e of [...events].sort((a,b)=>String(a.date).localeCompare(String(b.date)))){if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||''))continue;let m=e.date.slice(0,7),d=new Date(e.date+'T12:00:00Z');if(m!==month){month=m;let h=text('div','month','');h.dataset.month=m;h.append(tr('span','',d.toLocaleDateString('th-TH',{month:'long',year:'numeric',timeZone:'UTC'}),d.toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'})));empty.before(h)}let a=text('article','event','');a.dataset.id=e.id;a.dataset.date=e.date;a.dataset.month=m;a.dataset.artist=e.artist==='PUINOONBINT'?'PNB':e.artist;a.dataset.past=String(e.date<now);a.dataset.confirmation=String(isConfirmation(e.id,e.kind,e.name,e.mode_th,e.mode_en));a.dataset.result=String(isResult(e.id,e.kind,e.name,e.mode_th,e.mode_en));a.dataset.voting=String(isVoting(e.id,e.kind,e.name,e.mode_th,e.mode_en));let day=text('div','day',e.date.slice(-2)),small=text('small','','');small.append(tr('span','',d.toLocaleDateString('th-TH',{weekday:'short',timeZone:'UTC'}),d.toLocaleDateString('en-GB',{weekday:'short',timeZone:'UTC'}).toUpperCase()));day.append(small);a.append(day);let p=photo(e,postersById);const gallery=[p,...(Array.isArray(e.poster_gallery_refs)?e.poster_gallery_refs.map(id=>postersById.get(id)):[]),...(Array.isArray(e.poster_gallery)?e.poster_gallery:[])].filter((url,i,all)=>typeof url==='string'&&all.indexOf(url)===i&&(url===p||/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(url)));if(gallery.length){const stack=text('div','poster-stack','');for(const [i,url] of gallery.entries()){let btn=text('button','poster-btn','');btn.type='button';btn.setAttribute('aria-label','View poster '+(i+1)+' / '+gallery.length);let img=text('img','poster','');img.loading='lazy';img.decoding='async';img.src=url;img.alt=(e.name||'Event poster')+' — '+(i+1);btn.append(img);btn.onclick=()=>zoom(btn);stack.append(btn)}if(gallery.length>1)stack.append(tr('small','fine','ภาพทั้งหมด '+gallery.length+' ภาพ','All '+gallery.length+' posters',true));a.append(stack)}else a.append(text('div','poster-pending','รอภาพ / Poster pending'));let box=text('div','','');let artist=e.artist==='BINT'?['บิ๊นท์','BINT']:e.artist==='PUINOON'?['ปุยนุ่น','PUINOON']:['ปุยนุ่น–บิ๊นท์','PUINOONBINT'];box.append(tr('span','artist',...artist));if(e.date<now)box.append(text('span','fine',' · Past / ผ่านมาแล้ว'));box.append(text('h3','',e.name));box.append(tr('span','mode',e.mode_th||e.kind,e.mode_en||e.kind,true));box.append(tr('p','info',e.time_th||e.info,e.time_en||e.info));box.append(tr('p','info',e.venue_th,e.venue_en));box.append(tr('p','access',e.access_th||'เงื่อนไขยังรอยืนยัน',e.access_en||'Access TBC'));let source=text('div','source','');source.append(tr('span','',e.source_th||'แหล่งข้อมูล / Source',e.source_en||'Source'));source.append(document.createElement('br'));for(const pair of Array.isArray(e.links)?e.links:e.url?[['Source',e.url]]:[]){if(!Array.isArray(pair))continue;let u=http(pair[1]);if(!u)continue;let link=text('a','',pair[0]+' ↗');link.href=u;link.target='_blank';link.rel='noopener noreferrer';source.append(link)}box.append(source);a.append(box);empty.before(a)}language(currentLang);filter(currentFilter)}
let scheduleVersion=null,scheduleBusy=false,scheduleDay=today();
async function scheduleFetch(fields,timeout){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
  try{const res=await fetch(ENDPOINT+'?id=eq.1&select='+fields,{headers:HEADERS,cache:'no-store',signal:controller.signal});if(!res.ok)throw Error('HTTP '+res.status);const rows=await res.json();if(!Array.isArray(rows)||!rows[0])throw Error('Missing data');return rows[0]}
  finally{clearTimeout(timer)}
}
async function sync(){
  if(scheduleBusy||document.hidden)return;
  scheduleBusy=true;
  try{
    if(scheduleVersion!==null){
      const meta=await scheduleFetch('updated_at',12000);
      if(meta.updated_at===scheduleVersion){
        if(scheduleDay!==today()){scheduleDay=today();filter(currentFilter)}
        document.getElementById('sync-status').textContent='Live data · อัปเดต '+new Date(scheduleVersion).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT';
        return
      }
    }
    const r=await scheduleFetch('events,updated_at',45000);
    if(!Array.isArray(r.events)||!r.updated_at||!Number.isFinite(Date.parse(r.updated_at)))throw Error('Invalid schedule');
    render(r.events);scheduleVersion=r.updated_at;scheduleDay=today();
    document.getElementById('sync-status').textContent='Live data · อัปเดต '+new Date(r.updated_at).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT'
  }catch(err){document.getElementById('sync-status').textContent=scheduleVersion?'Offline · แสดงตารางที่โหลดล่าสุด '+new Date(scheduleVersion).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT':'Offline snapshot · เชื่อมฐานข้อมูลไม่ได้ (ข้อมูลสำรองอาจไม่ล่าสุด)';console.warn(err)}
  finally{scheduleBusy=false}
}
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
    #filters{position:sticky;top:54px;z-index:40;background:var(--bg);border-bottom:1px solid var(--line);padding:7px 0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));overflow:visible}
    .poster-stack{display:grid;gap:6px;min-width:0;align-self:start}.poster-stack .poster-btn{display:block;width:100%;min-width:0}.poster-stack .poster-btn:not(:first-child) .poster{height:84px}.poster-stack .fine{text-align:center;font-size:10px}
    #filters button{white-space:normal;min-width:0;line-height:1.25;min-height:36px;padding:7px 5px}
    @media(max-width:720px){#filters{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}#filters button{font-size:11.5px;min-height:38px}}
    @media(max-height:430px){#filters{position:static}}
    section[id],.profile[id]{scroll-margin-top:72px}
    @media print{#pnb-sticky-nav,#filters{display:none!important}}
  `;document.head.append(style);
}
setupCategoryFilters();setupStickyNavigation();language('mix');filter('all');sync();setInterval(sync,20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
