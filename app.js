'use strict';
let currentLang='mix', currentFilter='all';
const $$=(q,r=document)=>Array.from(r.querySelectorAll(q));
const text=(tag,cls,txt)=>{let e=document.createElement(tag);if(cls)e.className=cls;e.textContent=txt||'';return e};
const tr=(tag,cls,th,en,short=false)=>{let e=text(tag,cls,th||en);e.dataset.th=th||en||'';e.dataset.en=en||th||'';if(short)e.dataset.dual='1';return e};
function language(l){currentLang=l;document.documentElement.lang=l==='en'?'en':'th';$$('[data-th][data-en]').forEach(e=>{let t=e.dataset.th,n=e.dataset.en;e.textContent=l==='mix'?(t===n?t:(e.dataset.dual==='1'||e.matches('.mode,.artist,.toolbar button span,nav span,.month span,.access,.info')?t+' / '+n:t)):e.dataset[l]});$$('.lang button').forEach(e=>{e.classList.toggle('active',e.id===l);e.setAttribute('aria-pressed',String(e.id===l))})}
function isConfirmation(...fields){return /ยืนยันสิทธิ์|ยืนยันสิทธิ|ส่งใบเสร็จ|(?:rights?|eligibility|participation|prize|reserve)[\s_-]+confirmation|confirmation[\s_-]+deadline|confirm[\s_-]+(?:rights?|eligibility|participation|prize)|(?:^|[\s_-])confirmation(?:$|[\s_-])/i.test(fields.filter(Boolean).join(' '))}
function isResult(...fields){return /ประกาศ(?:\s*ผล|\s*รางวัล|\s*อันดับ|\s*รายชื่อ|\s*ผู้โชคดี|\s*ผู้ได้รับสิทธิ)|ผล(?:การโหวต|โหวต|คะแนน)|(?:winner|winners|award|awards|prize|prizes|ranking)[\s_-]+(?:announcement|results?)|(?:announcement|results?)[\s_-]+(?:of[\s_-]+)?(?:winners?|awards?|prizes?)|(?:^|[\s_-])(?:results?|ranking[\s_-]+round|winner[\s_-]+announcement)(?:$|[\s_-])/i.test(fields.filter(Boolean).join(' '))}
function isVoting(...fields){return /โหวต|ลงคะแนน|คะแนนโหวต|คะแนนสะสมโหวต|(?:^|[^a-z])(?:vote|votes|voting|ballot|poll|polling|vote[\s_-]+score|voting[\s_-]+score)(?:$|[^a-z])/i.test(fields.filter(Boolean).join(' '))}
function scheduleVisible(v,past,artist,confirmation,result,voting){if(v==='past')return past;if(past)return false;if(v==='all'||v==='upcoming')return true;if(v==='confirmation')return confirmation;if(v==='results')return result;if(v==='voting')return voting;if(v==='vote_channels')return false;return artist===v}
function expirationCutoff(date){return new Date(Date.parse(date+'T00:00:00Z')-7*86400000).toISOString().slice(0,10)}
let votingChannelEvents=[];
const openedDetails=new Set();
function detailDisclosure(key,nodes){
  const items=nodes.filter(Boolean);if(!items.length)return null;
  const details=text('details','event-disclosure','');details.dataset.detailKey=key;
  const summary=document.createElement('summary');
  const label=tr('span','detail-label','กดอ่านรายละเอียด','Read details',true);
  const arrow=text('span','detail-arrow','⌄');arrow.setAttribute('aria-hidden','true');
  summary.append(label,arrow);details.append(summary);
  const content=text('div','detail-content','');content.append(...items);details.append(content);
  function updateLabel(){
    label.dataset.th=details.open?'ปิดรายละเอียด':'กดอ่านรายละเอียด';
    label.dataset.en=details.open?'Hide details':'Read details';
    label.textContent=currentLang==='mix'?label.dataset.th+' / '+label.dataset.en:label.dataset[currentLang];
  }
  details.open=openedDetails.has(key);updateLabel();
  details.addEventListener('toggle',()=>{if(details.open)openedDetails.add(key);else openedDetails.delete(key);updateLabel()});
  return details;
}
function renderVotingChannels(){
  let panel=document.getElementById('vote-channel-panel');
  if(!panel){panel=text('section','vote-channel-panel','');panel.id='vote-channel-panel';document.getElementById('empty').before(panel)}
  panel.replaceChildren();
  panel.append(tr('h3','','ช่องทางการโหวต','Voting links',true));
  panel.append(tr('p','fine','ตรวจเงื่อนไขจากผู้จัดก่อนโหวต ลิงก์บัญชีหรือประกาศไม่ใช่หน้าลงคะแนนโดยตรง','Check organizer rules before voting. Account and announcement links are not direct ballots.',true));
  const seen=new Set();
  for(const e of votingChannelEvents.filter(e=>e.date>=today()).sort((a,b)=>a.date.localeCompare(b.date))){
    if(seen.has(e.id))continue;seen.add(e.id);
    const card=text('div','vote-channel-card','');
    card.append(text('h4','',e.name||''));
    card.append(tr('p','fine','กำหนดปิด/รอบ: '+e.date+' · '+(e.time_th||'TBC'),'Deadline/round: '+e.date+' · '+(e.time_en||'TBC'),true));
    const details=detailDisclosure('vote:'+e.id,[tr('p','access',e.access_th||'รอยืนยันวิธีโหวต',e.access_en||'Voting method TBC',true),tr('p','fine',e.source_th||'',e.source_en||'',true)]);if(details)card.append(details);
    const links=text('div','source','');
    for(const pair of Array.isArray(e.links)?e.links:e.url?[['Source',e.url]]:[]){
      if(!Array.isArray(pair))continue;const url=http(pair[1]);if(!url)continue;
      const link=text('a','',pair[0]+' ↗');link.href=url;link.target='_blank';link.rel='noopener noreferrer';links.append(link);
    }
    if(!links.childElementCount)links.append(tr('p','fine','ยังไม่มีลิงก์ที่ยืนยันได้','No verified link yet',true));
    card.append(links);panel.append(card);
  }
  panel.classList.toggle('hidden',currentFilter!=='vote_channels');
  return seen.size;
}
function filter(v){
  currentFilter=v;
  $$('.toolbar button').forEach(e=>{const active=e.dataset.filter===v;e.classList.toggle('active',active);e.setAttribute('aria-pressed',String(active))});
  $$('nav a[data-schedule-filter]').forEach(a=>{if(a.dataset.scheduleFilter===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  let n=0;const now=today(),cutoff=expirationCutoff(now);
  $$('.event,.event-step').forEach(e=>{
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
  $$('.month').forEach(e=>e.classList.toggle('hidden',!$$('.event,.event-step').some(a=>a.dataset.month===e.dataset.month&&!a.classList.contains('hidden'))));
  $$('.event-group').forEach(g=>{const visible=new Set($$('.event-step',g).filter(a=>!a.classList.contains('hidden')).map(a=>a.dataset.id));g.classList.toggle('hidden',!visible.size);$$('[data-steps]',g).forEach(n=>{n.classList.toggle('hidden',!JSON.parse(n.dataset.steps).some(id=>visible.has(id)))})});
  const panel=document.getElementById('vote-channel-panel');if(panel)panel.classList.toggle('hidden',v!=='vote_channels');if(v==='vote_channels'){n=renderVotingChannels();language(currentLang)}const empty=document.getElementById('empty');empty.classList.toggle('hidden',n!==0);if(v==='voting'||v==='vote_channels'){empty.dataset.th='ยังไม่มีเวทีโหวตในตารางช่วงนี้';empty.dataset.en='No voting events in the current schedule';empty.textContent=currentLang==='en'?empty.dataset.en:currentLang==='mix'?empty.dataset.th+' / '+empty.dataset.en:empty.dataset.th}else{empty.dataset.th='ไม่มีกิจกรรมในหมวดนี้';empty.dataset.en='No events in this category';empty.textContent=currentLang==='en'?empty.dataset.en:currentLang==='mix'?empty.dataset.th+' / '+empty.dataset.en:empty.dataset.th}
}
function chooseScheduleFilter(key){
  const hash=key==='voting'?'#voting':key==='vote_channels'?'#vote-links':'#schedule';if(location.hash!==hash)history.replaceState(null,'',hash);
  filter(key);
  const schedule=document.getElementById('schedule');
  if(schedule)schedule.scrollIntoView({block:'start',behavior:'auto'});
}
function setupCategoryFilters(){
  const toolbar=document.getElementById('filters');
  if(toolbar){
    for(const [key,th,en] of [["all","ทั้งหมด","All"],["upcoming","งานถัดไป","Upcoming"],["PUINOON","ปุยนุ่น","Puinoon"],["BINT","บิ๊นท์","Bint"],["PNB","งานคู่","PuinoonBint"],["confirmation","ยืนยันสิทธิ์","Rights confirmation"],["results","ประกาศรางวัล / ผล","Awards & results"],["voting","ตารางโหวต","Voting schedule"],["vote_channels","ช่องทางโหวต","Voting links"],["past","ที่ผ่านมาแล้ว","Past"]]){
      let b=toolbar.querySelector('[data-filter="'+key+'"]');
      if(!b){b=text('button','','');b.type='button';b.dataset.filter=key;b.append(tr('span','',th,en,true));toolbar.append(b)}
      b.onclick=()=>chooseScheduleFilter(key);
    }
  }
  for(const link of $$('header nav a, #pnb-sticky-nav nav a')){
    const target=link.dataset.scheduleFilter||({'#schedule':'all','#puinoon':'PUINOON','#bint':'BINT'})[link.getAttribute('href')];
    if(target){const hash=target==='voting'?'#voting':'#schedule';link.dataset.scheduleFilter=target;link.setAttribute('href',hash);link.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();chooseScheduleFilter(target);
      if(location.hash!==hash)history.replaceState(null,'',hash);
    });}
  }
}
function zoom(el){const im=el.querySelector('img');if(!im)return;document.getElementById('large').src=im.src;document.getElementById('viewer').showModal()}
const staticPosters=new Map($$('.event').map(e=>[e.dataset.id,e.querySelector('.poster')?.getAttribute('src')]));
const today=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day};
const http=(v)=>{try{let u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}};
function rainbowCover(postersById){
  const valid=p=>typeof p==='string'&&/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(p);
  const live=postersById?.get('2027-01-06-rainbowelephant-live');
  return valid(live)?live:valid(window.PNB_PREVIEW?.cover)?window.PNB_PREVIEW.cover:null;
}
function photo(e,postersById){
  const valid=p=>typeof p==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p);
  if(valid(e.poster))return e.poster;
  if(typeof e.poster_ref==='string'&&postersById){const shared=postersById.get(e.poster_ref);if(valid(shared))return shared}
  if(/rainbowelephant/i.test(String(e.id||''))||e.campaign_id==='rainbowelephant'){const cover=rainbowCover(postersById);if(cover)return cover}
  if(e.poster===null||e.poster==='')return null;
  return staticPosters.get(e.id)||null
}
function campaign(e){
  const id=String(e.id||''),name=String(e.name||'').trim(),artist=String(e.artist||'');
  if(/rainbowelephant/i.test(id))return {key:'rainbowelephant',title:'RainbowElephant × PuinoonBint'};
  if(/happynoz-harbin/i.test(id))return {key:'happynoz-harbin',title:'Happy Noz × Bint · Exclusive Harbin Trip'};
  const explicit=String(e.campaign_id||e.event_group_id||'').trim();
  if(explicit)return {key:artist+'|'+explicit,title:e.campaign_title||name};
  const suffix=/\s*[—–]\s*(?:campaign (?:opens|closes|deadline)|ranking (?:round|update)|(?:rights )?confirmation|(?:official )?results|voting deadline|ticket sale|purchase deadline|winner announcement|video call session)\b/i;
  const prefix=name.split(suffix)[0].trim();
  return {key:artist+'|'+(prefix||id).toLowerCase(),title:prefix||name};
}
function groupSameDay(events){
  const groups=new Map(),byId=new Map(events.map(e=>[e.id,e]));
  for(const a of $$('.event')){
    const e=byId.get(a.dataset.id);if(!e)continue;
    const c=campaign(e),key=e.date+'|'+c.key;
    if(!groups.has(key))groups.set(key,{title:c.title,rows:[]});
    groups.get(key).rows.push({a,e});
  }
  for(const g of groups.values()){
    if(g.rows.length<2)continue;
    const startTime=e=>{const m=String(e.time_th||e.time_en||e.info||'').match(/\b([01]\d|2[0-3]):[0-5]\d\b/);return m?m[0]:'99:99'};
    const sorted=[...g.rows].sort((x,y)=>startTime(x.e).localeCompare(startTime(y.e)));
    const first=g.rows[0].a,group=text('article','event-group','');
    group.dataset.artist=first.dataset.artist;group.dataset.date=first.dataset.date;group.dataset.month=first.dataset.month;
    group.append(first.querySelector('.day').cloneNode(true));
    const visuals=text('div','group-visuals',''),seen=new Set(),buttons=[];
    for(const {a} of sorted)for(const b of $$('.poster-btn',a)){
      const url=b.querySelector('img')?.getAttribute('src');if(url&&!seen.has(url)){seen.add(url);buttons.push(b)}
    }
    if(buttons.length){visuals.append(buttons[0]);if(buttons.length>1){const more=document.createElement('details');more.className='group-more';more.append(tr('summary','','ภาพรายละเอียด '+(buttons.length-1)+' ภาพ','More posters ('+(buttons.length-1)+')',true));for(const b of buttons.slice(1))more.append(b);visuals.append(more)}}
    else visuals.append(tr('div','poster-pending','รอภาพ','Poster pending',true));
    group.append(visuals);
    const body=text('div','group-body','');
    body.append(tr('span','artist',first.dataset.artist==='BINT'?'บิ๊นท์':first.dataset.artist==='PUINOON'?'ปุยนุ่น':'ปุยนุ่น–บิ๊นท์',first.dataset.artist==='PNB'?'PUINOONBINT':first.dataset.artist));
    body.append(text('h3','group-title',g.title));
    const table=text('table','group-timetable',''),head=document.createElement('thead'),hr=document.createElement('tr');
    hr.append(tr('th','','เวลา (ไทย)','Time (ICT)',true),tr('th','','กำหนดการและรายละเอียด','Schedule & details',true));head.append(hr);table.append(head);
    const tbody=document.createElement('tbody');table.append(tbody);body.append(table);
    const shared=new Map(),linkMap=new Map();
    for(const {a,e} of sorted){
      const row=text('tr','event-step','');for(const [k,v] of Object.entries(a.dataset))row.dataset[k]=v;
      const t=document.createElement('td'),d=document.createElement('td');
      t.append(tr('span','step-time',e.time_th||e.info||'TBC',e.time_en||e.info||'TBC',true));
      d.append(tr('strong','step-title',e.mode_th||e.kind||e.name,e.mode_en||e.kind||e.name,true));
      for(const [kind,th,en] of [['venue',e.venue_th,e.venue_en],['access',e.access_th,e.access_en],['source',e.source_th,e.source_en]]){
        if(!th&&!en)continue;const key=JSON.stringify([kind,th||en,en||th]);if(!shared.has(key))shared.set(key,{kind,th:th||en,en:en||th,ids:[]});shared.get(key).ids.push(e.id);
      }
      for(const link of $$('.source a',a)){const url=link.getAttribute('href');if(url&&!linkMap.has(url))linkMap.set(url,{link:link.cloneNode(true),ids:[]});if(url)linkMap.get(url).ids.push(e.id);}
      row.append(t,d);tbody.append(row);
    }
    const common=text('div','group-common',''),detailNodes=[];
    for(const item of shared.values()){
      const p=tr('p','step-detail',item.th,item.en,true);p.dataset.steps=JSON.stringify(item.ids);if(item.ids.length===1){const step=sorted.find(x=>x.e.id===item.ids[0])?.e;if(step){const block=text('div','step-detail-block','');block.dataset.steps=JSON.stringify(item.ids);block.append(tr('strong','',step.mode_th||step.kind,step.mode_en||step.kind,true),p);detailNodes.push(block)}else detailNodes.push(p)}else detailNodes.push(p);
    }
    for(const {link,ids} of linkMap.values()){link.dataset.steps=JSON.stringify(ids);common.append(link);}
    const disclosure=detailDisclosure('group:'+first.dataset.date+':'+campaign(sorted[0].e).key,detailNodes);if(disclosure)body.append(disclosure);body.append(common);group.append(body);first.before(group);for(const {a} of g.rows)a.remove();
  }
}
function expandScheduleSteps(events){
  return events.flatMap(e=>{
    if(!Array.isArray(e.schedule_steps)||e.schedule_steps.length<2)return [e];
    return e.schedule_steps.map((step,i)=>({
      ...e,...step,poster:e.poster,poster_ref:undefined,
      poster_gallery:i===0?e.poster_gallery:[],poster_gallery_refs:i===0?e.poster_gallery_refs:[],
      schedule_steps:undefined
    }));
  });
}
function render(events){events=expandScheduleSteps(events);votingChannelEvents=events.filter(e=>isVoting(e.id,e.kind,e.name,e.mode_th,e.mode_en));const postersById=new Map(events.filter(e=>e&&typeof e.id==='string'&&typeof e.poster==='string'&&e.poster.startsWith('data:image/')).map(e=>[e.id,e.poster]));const empty=document.getElementById('empty');$$('.event-group,.event,.month').forEach(e=>e.remove());let month='';const now=today();for(const e of [...events].sort((a,b)=>String(a.date).localeCompare(String(b.date)))){if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||''))continue;let m=e.date.slice(0,7),d=new Date(e.date+'T12:00:00Z');if(m!==month){month=m;let h=text('div','month','');h.dataset.month=m;h.append(tr('span','',d.toLocaleDateString('th-TH',{month:'long',year:'numeric',timeZone:'UTC'}),d.toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'})));empty.before(h)}let a=text('article','event','');a.dataset.id=e.id;a.dataset.date=e.date;a.dataset.month=m;a.dataset.artist=e.artist==='PUINOONBINT'?'PNB':e.artist;a.dataset.past=String(e.date<now);a.dataset.confirmation=String(isConfirmation(e.id,e.kind,e.name,e.mode_th,e.mode_en));a.dataset.result=String(isResult(e.id,e.kind,e.name,e.mode_th,e.mode_en));a.dataset.voting=String(isVoting(e.id,e.kind,e.name,e.mode_th,e.mode_en));let day=text('div','day',e.date.slice(-2)),small=text('small','','');small.append(tr('span','',d.toLocaleDateString('th-TH',{weekday:'short',timeZone:'UTC'}),d.toLocaleDateString('en-GB',{weekday:'short',timeZone:'UTC'}).toUpperCase()));day.append(small);a.append(day);let p=photo(e,postersById);const gallery=[(/rainbowelephant/i.test(String(e.id||''))||e.campaign_id==='rainbowelephant')?rainbowCover(postersById):null,p,...(Array.isArray(e.poster_gallery_refs)?e.poster_gallery_refs.map(id=>postersById.get(id)):[]),...(Array.isArray(e.poster_gallery)?e.poster_gallery:[])].filter((url,i,all)=>typeof url==='string'&&all.indexOf(url)===i&&(url===p||/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(url)));if(gallery.length){const stack=text('div','poster-stack',''),more=gallery.length>1?document.createElement('details'):null;if(more){more.className='group-more';more.append(tr('summary','','ภาพรายละเอียด '+(gallery.length-1)+' ภาพ','More posters ('+(gallery.length-1)+')',true))}for(const [i,url] of gallery.entries()){let btn=text('button','poster-btn','');btn.type='button';btn.setAttribute('aria-label','View poster '+(i+1)+' / '+gallery.length);let img=text('img','poster','');img.loading='lazy';img.decoding='async';img.src=url;img.alt=(e.name||'Event poster')+' — '+(i+1);btn.append(img);btn.onclick=()=>zoom(btn);(i===0||!more?stack:more).append(btn)}if(more)stack.append(more);a.append(stack)}else a.append(tr('div','poster-pending',e.poster_deferred?'ภาพยังไม่โหลด':'รอภาพ',e.poster_deferred?'Poster not loaded yet':'Poster pending',true));let box=text('div','','');let artist=e.artist==='BINT'?['บิ๊นท์','BINT']:e.artist==='PUINOON'?['ปุยนุ่น','PUINOON']:['ปุยนุ่น–บิ๊นท์','PUINOONBINT'];box.append(tr('span','artist',...artist));if(e.date<now)box.append(text('span','fine',' · Past / ผ่านมาแล้ว'));box.append(text('h3','',e.name));box.append(tr('span','mode',e.mode_th||e.kind,e.mode_en||e.kind,true));box.append(tr('p','info',e.time_th||e.info,e.time_en||e.info));box.append(tr('p','info',e.venue_th,e.venue_en));const disclosure=detailDisclosure('event:'+e.id,[tr('p','access',e.access_th||'เงื่อนไขยังรอยืนยัน',e.access_en||'Access TBC'),tr('p','fine',e.source_th||'แหล่งข้อมูล / Source',e.source_en||'Source',true)]);if(disclosure)box.append(disclosure);let source=text('div','source','');for(const pair of Array.isArray(e.links)?e.links:e.url?[['Source',e.url]]:[]){if(!Array.isArray(pair))continue;let u=http(pair[1]);if(!u)continue;let link=text('a','',pair[0]+' ↗');link.href=u;link.target='_blank';link.rel='noopener noreferrer';source.append(link)}box.append(source);a.append(box);empty.before(a)}groupSameDay(events);language(currentLang);filter(currentFilter)}
let scheduleVersion=null,scheduleBusy=false,scheduleDay=today(),previewVersion=null;
const previewKey='pnb-schedule-preview-v1';
function showInitialPreview(){
  let saved=null;try{saved=JSON.parse(localStorage.getItem(previewKey)||'null')}catch{}
  const bundled=window.PNB_PREVIEW;
  const usable=x=>x&&Array.isArray(x.events)&&x.events.length&&Number.isFinite(Date.parse(x.updated_at));
  const p=usable(saved)&&(!usable(bundled)||Date.parse(saved.updated_at)>=Date.parse(bundled.updated_at))?saved:bundled;
  if(!usable(p))return;
  render(p.events);previewVersion=p.updated_at;
  document.getElementById('sync-status').textContent='Saved schedule · ตารางล่าสุดที่บันทึก '+new Date(p.updated_at).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT · checking live data';
}
function savePreview(r){
  try{const events=r.events.map(e=>{const x={...e};if(typeof x.poster==='string'&&x.poster.startsWith('data:image/')){delete x.poster;x.poster_deferred=true}delete x.poster_gallery;return x});localStorage.setItem(previewKey,JSON.stringify({updated_at:r.updated_at,events}))}catch{}
}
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
    render(r.events);scheduleVersion=r.updated_at;scheduleDay=today();savePreview(r);
    document.getElementById('sync-status').textContent='Live data · อัปเดต '+new Date(r.updated_at).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT'
  }catch(err){document.getElementById('sync-status').textContent=scheduleVersion?'Offline · แสดงตารางที่โหลดล่าสุด '+new Date(scheduleVersion).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT':previewVersion?'Offline · ตารางสำรอง '+new Date(previewVersion).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT':'Offline snapshot · เชื่อมฐานข้อมูลไม่ได้ (ข้อมูลสำรองอาจไม่ล่าสุด)';console.warn(err)}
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

    .event-group{display:grid;grid-template-columns:49px 122px minmax(0,1fr);gap:14px;padding:14px;background:var(--panel);border:1px solid var(--line);border-radius:16px;margin:10px 0}
    .event-group[data-artist="BINT"]{--accent:var(--wine)}.event-group[data-artist="PNB"]{--accent:var(--plum)}.event-group[data-artist="PUINOON"]{--accent:var(--blue)}
    .group-body,.group-visuals{min-width:0}.group-visuals{align-self:start}.group-visuals .poster-btn{width:100%;display:block}.group-more{margin-top:8px;font-size:11px;color:var(--gold)}.group-more summary{cursor:pointer;overflow-wrap:anywhere}.group-more .poster-btn{margin-top:6px}
    .group-title{font-size:18px;margin:0 0 8px;color:var(--accent)}.event.group-row{display:block;border:0;border-top:1px solid var(--line);border-radius:0;padding:10px 0;margin:0;background:transparent}.event.group-row h3{font-size:14px}.group-row .mode{margin:3px 0}.group-row .source{font-size:11px}.group-row .info,.group-row .access{margin:4px 0}
    @media(max-width:600px){.event-group{grid-template-columns:34px 86px minmax(0,1fr);gap:9px;padding:12px 9px}.group-title{font-size:16px}.group-row h3{font-size:13px}}
    @media print{.event-group.hidden,.event.group-row.hidden,.month.hidden{display:none!important}}
    .group-timetable{width:100%;border-collapse:collapse;table-layout:fixed;font-size:12px}.group-timetable th,.group-timetable td{vertical-align:top;text-align:left;padding:8px 5px;border-bottom:1px solid var(--line);overflow-wrap:anywhere}.group-timetable th:first-child{width:34%}.step-time{font-weight:600}.step-title{display:block}.step-detail{font-size:11px;line-height:1.45;margin:5px 0;color:var(--muted)}.group-common{font-size:11px;line-height:1.45;margin-top:8px;overflow-wrap:anywhere}.group-common a{display:inline-block;margin:3px 8px 3px 0}.event-step.hidden{display:none!important}
    @media(max-width:600px){.event-group{grid-template-columns:34px minmax(0,1fr)}.event-group .group-visuals{grid-column:2;grid-row:1;max-width:100px}.event-group .group-body{grid-column:1/-1}.group-timetable{font-size:12px}}
    .poster-stack{display:grid;gap:6px;min-width:0;align-self:start}.poster-stack .poster-btn{display:block;width:100%;min-width:0}.poster-stack .poster-btn:not(:first-child) .poster{height:84px}.poster-stack .fine{text-align:center;font-size:10px}
    .event-disclosure{margin:10px 0;border:1px solid #b8a4f2;border-radius:10px;overflow:hidden;min-width:0}.event-disclosure summary{cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px;padding:10px 12px;background:#d8c9ff;color:#22173b;font-size:14px;font-weight:750;line-height:1.3;list-style:none}.event-disclosure summary::-webkit-details-marker{display:none}.event-disclosure summary:focus-visible{outline:3px solid #fff;outline-offset:-4px}.detail-arrow{font-size:22px;line-height:1;flex-shrink:0}.event-disclosure[open] .detail-arrow{transform:rotate(180deg)}.detail-content{padding:10px 12px;overflow-wrap:anywhere}.detail-content p{margin:4px 0 8px}.step-detail-block{margin:8px 0}.step-detail-block strong{display:block;color:var(--text);font-size:12px}.event-disclosure .hidden{display:none!important}@media print{.event-disclosure:not([open])>.detail-content{display:block!important}}
    .vote-channel-panel{margin:12px 0}.vote-channel-card{border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:12px;margin:9px 0}.vote-channel-card h4{margin:0 0 8px;font-size:16px}.vote-channel-card .source a{overflow-wrap:anywhere}.vote-channel-panel.hidden{display:none!important}
    #filters button[data-filter="vote_channels"],#filters button[data-filter="voting"],#pnb-sticky-nav a[data-schedule-filter="voting"]{border-color:var(--plum);font-weight:700}#filters button[data-filter="voting"].active{outline:1px solid var(--plum)}
    #filters button{white-space:normal;min-width:0;line-height:1.25;min-height:36px;padding:7px 5px}
    @media(max-width:720px){#filters{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}#filters button{font-size:11.5px;min-height:38px}}
    @media(max-height:430px){#filters{position:static}}
    section[id],.profile[id]{scroll-margin-top:72px}
    @media print{#pnb-sticky-nav,#filters{display:none!important}}
  `;document.head.append(style);
}
setupCategoryFilters();setupStickyNavigation();language('mix');filter(location.hash==='#voting'?'voting':location.hash==='#vote-links'?'vote_channels':'all');showInitialPreview();if(location.hash==='#voting'||location.hash==='#vote-links')document.getElementById('schedule')?.scrollIntoView({block:'start'});sync();setInterval(sync,20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
