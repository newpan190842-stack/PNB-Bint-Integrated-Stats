'use strict';
// Screenshot-backed values are reference counts. They are not labelled live unless a verified source fetch exists.
const fFallback = [{"artist":"PUINOON","platform":"X","handle":"Puinoonwrsr","profile_url":"https://x.com/Puinoonwrsr","display_count":"98,879","account_group":"artist","display_name":"Puinoon Phor Peem","source_kind":"screenshot","observed_at":null,"avatar":"./social/0.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"exact"},{"artist":"PUINOON","platform":"X","handle":"puinoonbehind","profile_url":"https://x.com/puinoonbehind","display_count":"4,964","account_group":"artist","display_name":"หลังบ้านปุยนุ่น","source_kind":"screenshot","observed_at":null,"avatar":"./social/1.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"exact"},{"artist":"PUINOON","platform":"Instagram","handle":"puinoon.wrsr","profile_url":"https://www.instagram.com/puinoon.wrsr/","display_count":"288K","account_group":"artist","display_name":"Warangsiri","source_kind":"screenshot","observed_at":null,"avatar":"./social/2.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"rounded"},{"artist":"PUINOON","platform":"TikTok","handle":"puinoon.wrsr","profile_url":"https://www.tiktok.com/@puinoon.wrsr","display_count":"367.8K","account_group":"artist","display_name":"ปุยนุ่นที่ขายพระ","source_kind":"screenshot","observed_at":null,"avatar":"./social/3.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"rounded"},{"artist":"PUINOON","platform":"Facebook","handle":"Puinoon.wrsr","profile_url":"https://www.facebook.com/share/1EEgTeq6Uy/?mibextid=wwXIfr","display_count":"40K","account_group":"artist","display_name":"Puinoon.wrsr","source_kind":"screenshot","observed_at":null,"avatar":"./social/4.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"rounded"},{"artist":"PUINOON","platform":"YouTube","handle":"puinoonwarangsiri","profile_url":"https://www.youtube.com/@puinoonwarangsiri","display_count":"14.3K","account_group":"artist","display_name":"Puinoon Warangsiri","source_kind":"screenshot","observed_at":null,"avatar":"./social/5.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"rounded"},{"artist":"PUINOON","platform":"Shopee","handle":"SASIRI","profile_url":"https://th.shp.ee/SY14E6Ci","display_count":"5.7K","account_group":"shop","display_name":"SASIRI · ปุยนุ่นที่ขายพระ","source_kind":"screenshot","observed_at":null,"avatar":"./social/6.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"rounded"},{"artist":"PUINOON","platform":"TikTok","handle":"nanathongsnacksth","profile_url":"https://www.tiktok.com/@nanathongsnacksth","display_count":"2,807","account_group":"shop","display_name":"Nana Thong Snacks","source_kind":"screenshot","observed_at":null,"avatar":"./social/7.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"exact"},{"artist":"PUINOON","platform":"X","handle":"Ohreally_co","profile_url":"https://x.com/ohreally_co","display_count":"9,457","account_group":"shop","display_name":"Ohreally","source_kind":"screenshot","observed_at":null,"avatar":"./social/8.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"exact"},{"artist":"PUINOON","platform":"Instagram","handle":"ohreally.co","profile_url":"https://www.instagram.com/ohreally.co/","display_count":"9,661","account_group":"shop","display_name":"Ohreally Official","source_kind":"screenshot","observed_at":null,"avatar":"./social/9.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"exact"},{"artist":"PUINOON","platform":"TikTok","handle":"ohreally_co","profile_url":"https://www.tiktok.com/@ohreally_co","display_count":"9,852","account_group":"shop","display_name":"Ohreally.co","source_kind":"screenshot","observed_at":null,"avatar":"./social/10.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"exact"},{"artist":"PUINOON","platform":"TikTok","handle":"mongkolchai082","profile_url":"https://www.tiktok.com/@mongkolchai082","display_count":"24.2K","account_group":"family","display_name":"มงคลชีวิต มู.เตลู","source_kind":"screenshot","observed_at":null,"avatar":"./social/11.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"rounded"},{"artist":"PUINOON","platform":"Facebook","handle":"โรงหล่อพระมงคลชัย","profile_url":"https://www.facebook.com/share/1AaGA6pY6Q/","display_count":"22K","account_group":"family","display_name":"โรงหล่อพระมงคลชัย","source_kind":"screenshot","observed_at":null,"avatar":"./social/12.jpg","checked_at":"2026-12-16T18:57:18.480722Z","count_precision":"rounded"},{"artist":"BINT","platform":"X","handle":"bintodes","profile_url":"https://x.com/bintodes","display_count":"137,459","account_group":"artist","display_name":"Bint Sireethorn","source_kind":"screenshot","observed_at":null,"avatar":"./social/13.jpg","checked_at":"2026-12-16T18:25:27.539379Z","count_precision":"exact"},{"artist":"BINT","platform":"Instagram","handle":"bintsireethorn","profile_url":"https://www.instagram.com/bintsireethorn/","display_count":"833K","account_group":"artist","display_name":"Bint Sireethorn","source_kind":"screenshot","observed_at":null,"avatar":"./social/14.jpg","checked_at":"2026-12-16T18:25:27.539379Z","count_precision":"rounded"},{"artist":"BINT","platform":"TikTok","handle":"bintsireethorn","profile_url":"https://www.tiktok.com/@bintsireethorn","display_count":"913.7K","account_group":"artist","display_name":"BINTO","source_kind":"screenshot","observed_at":null,"avatar":"./social/15.jpg","checked_at":"2026-12-16T18:25:27.539379Z","count_precision":"rounded"},{"artist":"BINT","platform":"Facebook","handle":"bintosireethorn","profile_url":"https://www.facebook.com/bintosireethorn","display_count":"260K","account_group":"artist","display_name":"Bint Sireethorn","source_kind":"screenshot","observed_at":null,"avatar":"./social/16.jpg","checked_at":"2026-12-16T18:38:26.769149Z","count_precision":"rounded"},{"artist":"BINT","platform":"YouTube","handle":"bintsireethornchannel","profile_url":"https://www.youtube.com/@bintsireethornchannel","display_count":"35.8K","account_group":"artist","display_name":"BINTO Channel","source_kind":"screenshot","observed_at":null,"avatar":"./social/17.jpg","checked_at":"2026-12-16T18:38:26.769149Z","count_precision":"rounded"},{"artist":"BINT","platform":"Instagram","handle":"leethorne11.11","profile_url":"https://www.instagram.com/leethorne11.11/","display_count":"19.8K","account_group":"shop","display_name":"Lee Thorne","source_kind":"screenshot","source_label":"ภาพโปรไฟล์ Instagram ที่ผู้ใช้ส่ง / Owner-supplied Instagram screenshot","observed_at":null,"checked_at":"2026-12-16T19:48:30.415567Z","count_precision":"rounded"},{"artist":"BINT","platform":"X","handle":"LeeThorneLT","profile_url":"https://x.com/LeeThorneLT","display_count":"12,103","account_group":"shop","display_name":"Lee Thorne","source_kind":"screenshot","source_label":"ภาพโปรไฟล์ X ที่ผู้ใช้ส่ง / Owner-supplied X screenshot","observed_at":null,"checked_at":"2026-12-16T19:48:30.415567Z","count_precision":"exact"},{"artist":"BINT","platform":"Instagram","handle":"mahira.skin","profile_url":"https://www.instagram.com/mahira.skin/","display_count":"8,549","account_group":"shop","display_name":"Mahira Skincare","source_kind":"screenshot","source_label":"ภาพโปรไฟล์ Instagram ที่ผู้ใช้ส่ง / Owner-supplied Instagram screenshot","observed_at":null,"checked_at":"2026-12-16T19:48:30.415567Z","count_precision":"exact"},{"artist":"BINT","platform":"Shopee","handle":"bintodes","profile_url":"https://shopee.co.th/bintodes","display_count":"11.2K","account_group":"shop","display_name":"Binto โกดังของดี","source_kind":"screenshot","source_label":"ภาพหน้าร้านที่ผู้ใช้ส่ง / Owner-supplied shop screenshot","observed_at":null,"checked_at":"2026-12-16T19:48:30.415567Z","count_precision":"rounded"},{"artist":"BINT","platform":"Instagram","handle":"bintohouse","profile_url":"https://www.instagram.com/bintohouse/","display_count":"2,355","account_group":"agency","display_name":"Bintohouse","source_kind":"screenshot","source_label":"ภาพโปรไฟล์ Instagram ที่ผู้ใช้ส่ง / Owner-supplied Instagram screenshot","observed_at":null,"checked_at":"2026-12-16T19:48:30.415567Z","count_precision":"exact"},{"artist":"BINT","platform":"TikTok","handle":"bintohouse","profile_url":"https://www.tiktok.com/@bintohouse","display_count":"14K","account_group":"agency","display_name":"Bintohouse","source_kind":"screenshot","source_label":"ภาพโปรไฟล์ TikTok ที่ผู้ใช้ส่ง / Owner-supplied TikTok screenshot","secondary_count":"144.8K","secondary_label":"Likes","observed_at":null,"checked_at":"2026-12-16T19:48:30.415567Z","count_precision":"rounded"},{"artist":"PUINOON","platform":"Weibo","handle":"PuinoonWarangsiri","profile_url":"https://m.weibo.cn/u/8466624999","display_count":"121K","observed_at":"2026-12-17T04:56:00+07:00","account_group":"artist","display_name":"PuinoonWarangsiri","source_kind":"screenshot","data_status":"baseline","count_precision":"rounded"},{"artist":"BINT","platform":"Weibo","handle":"BintSireethorn","profile_url":"https://m.weibo.cn/u/7796927092","display_count":"161K","observed_at":"2026-12-17T04:54:00+07:00","account_group":"artist","display_name":"BintSireethorn","source_kind":"screenshot","data_status":"baseline","count_precision":"rounded"}];
const fKey = r => [r.artist, r.platform, (r.handle || '').toLowerCase()].join('|');
let lastFollowers = fFallback;
let fBusy = false;
let realtimeState = 'connecting';

function fTimePair(v) {
  if (!v) return null;
  const d = new Date(v);
  if (!Number.isFinite(+d)) return null;
  return {
    th: new Intl.DateTimeFormat('th-TH', { timeZone:'Asia/Bangkok', day:'numeric', month:'short', year:'2-digit', hour:'2-digit', minute:'2-digit', hour12:false }).format(d) + ' ICT',
    en: new Intl.DateTimeFormat('en-GB', { timeZone:'Asia/Bangkok', day:'numeric', month:'short', year:'2-digit', hour:'2-digit', minute:'2-digit', hour12:false }).format(d) + ' ICT'
  };
}
function fCount(r) {
  if (r.count_precision === 'exact' && r.follower_count !== null && r.follower_count !== undefined && Number.isFinite(Number(r.follower_count))) {
    return Number(r.follower_count).toLocaleString('en-US');
  }
  return r.display_count || '—';
}
function fStatusKey(r) {
  if (r.data_status) return r.data_status;
  return r.source_kind === 'screenshot' ? 'baseline' : 'unknown';
}
function fNote(r) {
  const status = fStatusKey(r);
  if (status === 'live') return ['ตรวจสอบจากต้นทางแล้ว', 'Verified at source'];
  if (status === 'delayed') return ['แหล่งรอง · อาจล่าช้า', 'Secondary source · delayed'];
  if (status === 'needs_auth') return ['ยอดเดิม · ยังอ่านยอดใหม่ไม่ได้', 'Saved count · new count unavailable'];
  if (status === 'unsupported') return ['ยอดเดิม · ยังไม่รองรับการดึงอัตโนมัติ', 'Saved count · automatic retrieval unavailable'];
  if (status === 'error') return ['ดึงไม่สำเร็จ · คงยอดเดิม', 'Fetch failed · last saved'];
  if (status === 'baseline' || r.source_kind === 'screenshot') return ['ยอดอ้างอิงจากภาพเดิม', 'Saved screenshot reference'];
  return ['รอตรวจสอบแหล่งต้นทาง', 'Awaiting source verification'];
}
function fTimestampNote(r) {
  const sourceTime = fTimePair(r.observed_at);
  const successTime = fTimePair(r.last_success_at);
  const recordTime = fTimePair(r.checked_at);
  const attemptTime = fTimePair(r.last_attempt_at);
  if (sourceTime && successTime) {
    return ['ต้นทาง ' + sourceTime.th + ' · ดึงเข้าเว็บ ' + successTime.th, 'Source ' + sourceTime.en + ' · fetched ' + successTime.en];
  }
  if (sourceTime) return ['ต้นทาง ณ ' + sourceTime.th, 'Source time ' + sourceTime.en];
  if (successTime) return ['ดึงล่าสุด ' + successTime.th, 'Last fetched ' + successTime.en];
  if (recordTime && r.source_kind === 'screenshot') return ['บันทึก ' + recordTime.th + ' · เวลาในภาพไม่ระบุ', 'Saved ' + recordTime.en + ' · capture time unknown'];
  if (attemptTime) return ['ตรวจล่าสุด ' + attemptTime.th, 'Last checked ' + attemptTime.en];
  return ['ไม่ระบุเวลา', 'Time unavailable'];
}
function fSummaryNote(r) {
  const status = fNote(r);
  const timestamp = fTimestampNote(r);
  const attempt=fTimePair(r.last_attempt_at);
  const saved=fStatusKey(r)!=='live'&&fStatusKey(r)!=='delayed';
  const suffix=saved&&attempt&&!timestamp[1].startsWith('Last checked')?[' · ตรวจล่าสุด '+attempt.th,' · Last checked '+attempt.en]:['',''];
  return [status[0] + ' · ' + timestamp[0]+suffix[0], status[1] + ' · ' + timestamp[1]+suffix[1]];
}
function fNormalizeUrl(v) {
  try {
    const u = new URL(v);
    if (u.protocol !== 'https:' || u.username || u.password) return '';
    return (u.hostname || '').replace(/^www\./i, '').toLowerCase() + u.pathname.replace(/\/+$/, '').toLowerCase();
  } catch { return ''; }
}
function fMerge(rows) {
  const merged = new Map(fFallback.map(r => [fKey(r), { ...r, data_status: r.data_status || 'baseline' }]));
  for (const r of (Array.isArray(rows) ? rows : [])) {
    const k = fKey(r);
    merged.set(k, { ...(merged.get(k) || {}), ...r });
  }
  return [...merged.values()];
}
function fDual(parent, th, en, cls='channel-meta', dual=true) {
  const e = tr('small', cls, th, en, dual);
  if(cls.includes('channel-time')){
    const z=String(en).split(' · ').map(s=>{if(Object.prototype.hasOwnProperty.call(ZH,s))return chinese(s);return s.replace(/^Source time /,'来源时间 ').replace(/^Source /,'来源 ').replace(/^fetched /,'读取时间 ').replace(/^Last fetched /,'上次读取 ').replace(/^Last checked /,'上次检查 ').replace(/^Saved /,'保存于 ').replace(/^capture time unknown$/,'截图时间不明')}).join(' · ');
    e.dataset.zh=z;
  }
  parent.append(e);
  return e;
}
function drawFollowers(rows) {
  const merged = fMerge(rows);
  const byUrl = new Map();
  for (const r of merged) {
    const u = fNormalizeUrl(r.profile_url);
    if (u) byUrl.set(u, r);
  }
  const links = document.querySelectorAll('#puinoon a.channel, #bint a.channel');
  for (const a of links) {
    a.querySelectorAll('.channel-metric, .channel-meta').forEach(e => e.remove());
    const r = byUrl.get(fNormalizeUrl(a.href));
    if (!r) continue;

    const label = a.querySelector('.txt');
    if (label) {
      const note = fSummaryNote(r);
      fDual(label, note[0], note[1], 'channel-meta channel-time', false);
      if (r.last_error && fStatusKey(r) === 'error') {
        const err = tr('small', 'channel-meta channel-error', 'ยังตรวจสอบไม่ได้', 'Verification unavailable');
        label.append(err);
      }
    }

    const metric = text('span', 'channel-metric', '');
    metric.append(text('strong', '', fCount(r)));
    const unit = r.platform === 'YouTube' ? ['ผู้ติดตามช่อง','Subscribers'] : ['ผู้ติดตาม','Followers'];
    metric.append(tr('small', 'channel-unit', unit[0], unit[1], true));
    if (r.secondary_count) {
      const secLabel = r.secondary_label || 'Likes';
      metric.append(tr('small', 'channel-secondary', r.secondary_count + ' ถูกใจ', r.secondary_count + ' ' + secLabel, true));
    }
    if (r.follower_count !== null && r.follower_count !== undefined && Number.isFinite(Number(r.follower_count)) &&
        r.previous_count !== null && r.previous_count !== undefined && Number.isFinite(Number(r.previous_count)) && r.count_precision === 'exact') {
      const delta = Number(r.follower_count) - Number(r.previous_count);
      metric.append(text('small', delta > 0 ? 'channel-growth up' : delta < 0 ? 'channel-growth down' : 'channel-growth', `${delta > 0 ? '+' : ''}${delta.toLocaleString('en-US')}`));
    }
    const arrow = a.querySelector('.arrow');
    if (arrow) a.insertBefore(metric, arrow); else a.append(metric);
  }
  if (typeof language === 'function') language(currentLang || 'mix');
}
function setFollowerStatus(mode) {
  const status = document.getElementById('followers-status');
  if (!status) return;
  const messages = {
    realtime: ['ตรวจแหล่งข้อมูล 08:00 · รอบอัปเดต 12:00 / 16:00 / 22:00 น. (เวลาไทย)', 'Source check 08:00 · update rounds 12:00 / 16:00 / 22:00 ICT'],
    polling: ['ตรวจแหล่งข้อมูล 08:00 · รอบอัปเดต 12:00 / 16:00 / 22:00 น. (เวลาไทย)', 'Source check 08:00 · update rounds 12:00 / 16:00 / 22:00 ICT'],
    cached: ['เชื่อมฐานข้อมูลไม่ได้ · แสดงยอดอ้างอิงที่บันทึกไว้', 'Database unavailable · showing saved reference counts']
  };
  const m = messages[mode] || messages.polling;
  const rows=fMerge(lastFollowers);
  const confirmed=rows.filter(r=>['live','delayed'].includes(fStatusKey(r))&&r.last_success_at).length;
  const summary=confirmed===0?[' · ยังไม่มียอดใหม่ที่ยืนยันได้',' · No newly verified counts']:[' · มียอดที่ตรวจสอบแล้ว '+confirmed+'/'+rows.length+' บัญชี',' · Verified counts '+confirmed+'/'+rows.length+' accounts'];
  status.dataset.th = m[0]+summary[0];
  status.dataset.en = m[1]+summary[1];
  status.dataset.dual = '1';
  status.dataset.zh=(mode==='cached'?'无法连接数据库 · 显示已保存的参考人数':'08:00 核实来源 · 12:00／16:00／22:00 更新（泰国时间）')+(confirmed===0?' · 暂无新核实人数':' · 已核实 '+confirmed+'/'+rows.length+' 个账号');
  if (typeof language === 'function') language(currentLang || 'mix');
}
async function syncFollowers() {
  if (fBusy) return;
  fBusy = true;
  try {
    const res = await fetch(BASE + '/rest/v1/pnb_followers?select=*', {
      headers: { ...HEADERS, 'Cache-Control':'no-cache' }, cache:'no-store'
    });
    if (!res.ok) throw Error('HTTP ' + res.status);
    const data = await res.json();
    if (!Array.isArray(data) || !data.length) throw Error('No records');
    lastFollowers = data;
    drawFollowers(data);
    setFollowerStatus(realtimeState === 'connected' ? 'realtime' : 'polling');
  } catch (err) {
    drawFollowers(lastFollowers);
    setFollowerStatus('cached');
    console.warn('Followers:', err);
  } finally {
    fBusy = false;
  }
}

drawFollowers(lastFollowers);
syncFollowers();
if (window.supabase && typeof window.supabase.createClient === 'function') {
  const liveClient = window.supabase.createClient(BASE, KEY, { auth:{ persistSession:false, autoRefreshToken:false, detectSessionInUrl:false } });
  liveClient.channel('pnb-followers-live')
    .on('postgres_changes', { event:'*', schema:'public', table:'pnb_followers' }, () => syncFollowers())
    .on('postgres_changes', { event:'*', schema:'public', table:'pnb_follower_history' }, () => syncFollowers())
    .subscribe(state => {
      if (state === 'SUBSCRIBED') { realtimeState = 'connected'; setFollowerStatus('realtime'); }
      else if (state === 'CHANNEL_ERROR' || state === 'TIMED_OUT') { realtimeState = 'polling'; setFollowerStatus('polling'); }
    });
} else {
  realtimeState = 'polling';
}
setInterval(syncFollowers, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) syncFollowers(); });
