'use strict';
let currentLang='mix', currentFilter='all';
const $$=(q,r=document)=>Array.from(r.querySelectorAll(q));
const text=(tag,cls,txt)=>{let e=document.createElement(tag);if(cls)e.className=cls;e.textContent=txt||'';return e};
const tr=(tag,cls,th,en,short=false)=>{let e=text(tag,cls,th||en);e.dataset.th=th||en||'';e.dataset.en=en||th||'';if(short)e.dataset.dual='1';return e};
const ZH={"All":"全部","Upcoming":"即将举行","Past":"已结束","Puinoon":"Puinoon","Bint":"Bint","PuinoonBint":"双人活动","PUINOONBINT":"Puinoon–Bint","BINT":"Bint","PUINOON":"Puinoon","Rights confirmation":"资格确认","Awards & results":"奖项及结果","Voting schedule":"投票日程","Voting links":"投票渠道","Voting & scores":"投票及票数","Schedule":"日程","Contact":"联系","Channels & followers":"社交平台及关注人数","Event calendar":"活动日历","Puinoon & Bint · Event calendar":"Puinoon 与 Bint · 活动日历","Bangkok time ICT (UTC+7) · Fan project · Check announcements before travelling":"曼谷时间 ICT（UTC+7）· 粉丝项目 · 出行前请核对官方公告","Read details":"展开详情","Hide details":"收起详情","Time (ICT)":"时间（泰国时间）","Schedule & details":"日程与详情","Poster pending":"海报待公布","Poster not loaded yet":"海报尚未加载","Access TBC":"参与条件待确认","Source":"来源","No events in this category":"本分类暂无活动","No events in this filter":"本分类暂无活动","No voting events in the current schedule":"当前暂无投票活动","Voting method TBC":"投票方式待确认","No verified link yet":"暂无已核实的链接","Check organizer rules before voting. Account and announcement links are not direct ballots.":"投票前请核对主办方规则。账号或公告链接并非直接投票入口。","Online":"线上","Time TBC":"时间待确认","TBC":"待确认","Online ticketing":"线上售票","Online · Google Drive":"线上 · Google Drive","Online · PHOTOPIA":"线上 · PHOTOPIA","Online · Google Form":"线上 · Google 表单","Online · Happy Noz":"线上 · Happy Noz","LINE Official · @radcosmetics":"LINE 官方账号 · @radcosmetics","Taobao · RainbowElephant彩虹小象 (online; Thailand meeting date TBC)":"淘宝 · RainbowElephant彩虹小象（线上；泰国线下见面会日期待定）","TikTok · @bintsireethorn":"TikTok · @bintsireethorn","Tmall / Douyin":"天猫／抖音","Channel 3 / WeTV":"泰国三台／WeTV","centralwOrld · Outdoor Square C":"centralwOrld · 户外广场 C","centralwOrld, Bangkok":"曼谷 centralwOrld","Grand Ballroom, Regal Airport Hotel · Hong Kong":"香港富豪机场酒店 · 大宴会厅","Bangkok · venue TBC":"曼谷 · 场地待定","Big C Ratchada, Bangkok":"曼谷 Big C Ratchada","GVmax, VivoCity · Singapore":"新加坡怡丰城 · GVmax","Online live":"线上直播","Private / live":"限定参加／直播","Broadcast":"播出","Private / ticketed":"限定参加／须购票","Surrounding-area access":"可在周边应援","Surrounding-area access / TBC":"可在周边应援／详情待确认","Ticketed fan meeting":"购票粉丝见面会","Ticketed / limited access":"购票／限额参加","Lucky fans only":"仅限中奖粉丝","Ticketed fan meeting / 18+":"购票粉丝见面会／18岁以上","Ticket sale":"开售","Benefits deadline":"福利领取截止","Preorder deadline":"预购截止","Winner announcement":"公布中奖名单","Confirmation deadline":"资格确认截止","Campaign opens":"活动开始","Ranking round 1":"第1轮排名","Ranking round 2":"第2轮排名","Ranking round 3":"第3轮排名","Ranking round 4":"第4轮排名","Ranking round 5":"第5轮排名","Round 6 cutoff / Campaign closes":"第6轮截单／活动结束","Final round 6: Top 1–30":"第6轮最终结果：前30名","Confirmation deadline (time requires verification)":"资格确认截止（时间待核实）","Voting deadline / verify organizer details":"投票截止／请核对主办方信息","Top Spender campaign opens":"消费排名活动开始","Video call package sale":"视频通话套餐开售","Signed Polaroid packages sale":"签名拍立得套餐开售","Top Spender ranking update":"消费排名更新","Final-day ranking updates":"最后一天排名更新","Top Spender deadline":"消费排名活动截止","Top 20 results":"公布前20名","Personalized Polaroid winners":"公布专属签名拍立得中奖名单","New Year live streaming":"新年直播","Video call for package holders":"套餐购买者视频通话","Hand-signed Polaroid winners":"公布亲签拍立得中奖名单","Social media":"社交媒体","Shop & brands":"商店与品牌","Family business":"家族企业","Fan community":"粉丝社区","Business & agency":"商业与经纪","Work enquiries":"工作联系","Profile reference":"账号参考","Agency on X":"经纪公司 X 账号","Subscribers":"订阅人数","Followers":"关注人数","Verification unavailable":"暂无法核实","Connecting to statistics database":"正在连接统计数据库","RainbowElephant × PuinoonBint":"RainbowElephant彩虹小象 × PuinoonBint","Happy Noz × Bint · Exclusive Harbin Trip":"Happy Noz × Bint · 哈尔滨专属之旅","Watch via TikTok; no in-person access announced.":"通过 TikTok 观看；未公布线下参与安排。","D-nee Live":"D-nee Live","Eligible guests only; surrounding-area access not confirmed.":"仅限符合资格的来宾；周边观看权限未确认。","Taokaenoi · Swap My Life, Steal My Heart":"Taokaenoi · Swap My Life, Steal My Heart","TV/online; duo appearance pending confirmation.":"电视／线上观看；两位艺人是否出场尚待确认。","UNSEEN EP.8":"UNSEEN EP.8","Ticket required; surrounding-area access unconfirmed. Check organizer for registration time.":"须购票；周边观看权限未确认。请向主办方核对登记时间。","The Spicy of Bint":"The Spicy of Bint","Agency schedule permits cheering around the event; no gathering/gifts; stage access not guaranteed.":"经纪公司日程允许在活动周边应援；不得聚集或赠送礼物；不保证进入舞台区域。","The Countdown Unfolds":"The Countdown Unfolds","Agency permits surrounding-area cheering; no gathering/gifts. Main event free; duo appearance details and time pending.":"经纪公司允许周边应援；不得聚集或赠送礼物。主活动免费；双人出场详情及时间待定。","centralwOrld Bangkok Countdown 2027":"centralwOrld Bangkok Countdown 2027","Ticket required; surrounding-area access not confirmed.":"须购票；周边观看权限未确认。","The Final Clue: LOVE":"The Final Clue: LOVE","VIP and video-call packages subject to organizer terms; surrounding access unconfirmed.":"VIP 及视频通话套餐以主办方条款为准；周边观看权限未确认。","Scoopify Vanilla With Bint":"Scoopify Vanilla With Bint","30 first-prize winners receive access; surrounding-area access unconfirmed.":"30名一等奖得主可参加；周边观看权限未确认。","Laurier × Big C":"Laurier × Big C","Ticket required; 18+ and end time reported by secondary source; surrounding access unconfirmed.":"须购票；18岁以上限制及结束时间来自二手来源；周边观看权限未确认。","Love Declassified":"Love Declassified","For the 20 Jan 2027 event. Latest purchase instructions list VIP THB 15,990 (30 slots), VDC THB 5,900 (10 slots). Availability not verified.":"适用于2027年1月20日活动。最新购票说明列出 VIP 15,990泰铢（30名）、VDC 5,900泰铢（10名）；余量未核实。","Scoopify Vanilla With Bint · Ticket sale":"Scoopify Vanilla With Bint · 开售","Download photos from the 9 Dec event by 21 Dec; access will close afterwards. Exact closing time not stated.":"请于12月21日前下载12月9日活动照片，之后将关闭访问权限；具体截止时间未公布。","KHOMKHLANG MARKET PLACE · Benefits download deadline":"KHOMKHLANG MARKET PLACE · 福利领取截止","Preorder window 9 Nov–31 Dec 2026; THB 990 per copy excluding shipping. Each copy earns one chance to win one of five 1-minute video calls. Closing hour not stated.":"预购期为2026年11月9日至12月31日，每本990泰铢（不含运费）。每本获得一次抽奖机会，共5个1分钟视频通话名额；截止时刻未公布。","The Florals of Enchante · Photobook preorder deadline":"The Florals of Enchante · 预购截止","Five winners of 1-minute video calls. Winners must contact LINE @photopia to confirm; confirmation deadline and video call date TBC.":"公布5名1分钟视频通话得主。中奖者须联系 LINE @photopia 确认；确认截止时间及通话日期待定。","The Florals of Enchante · Video Call winners announcement":"The Florals of Enchante · 公布中奖名单","Replacement winner confirmation following unclaimed eligibility. Historical record; deadline passed.":"原资格未领取后的递补中奖者资格确认。历史记录，已截止。","PAREUN · Close Up Scent reserve rights confirmation":"PAREUN · 资格确认截止","Seven winners must contact the brand by 14 Dec. Historical record; deadline passed. Exact time not stated.":"7名中奖者须于12月14日前联系品牌。历史记录，已截止；具体时刻未公布。","RAD × PuinoonBint · Prize rights confirmation":"RAD × PuinoonBint · 资格确认截止","Minimum THB 59,999 in one order, paid during campaign. Submit the official Google Form once per payment receipt, with evidence. Use the same name and phone number to combine eligible ranking purchases from LINE OA @happynoz.co.th and website. Form submission alone does not confer eligibility; company verification and email confirmation required. Brand will announce if 30 slots fill early. 5-day/3-night trip, travel dates TBC.":"活动期间单笔订单至少59,999泰铢并完成付款。每张付款凭证提交一次官方 Google 表单并附证明。使用同一姓名及电话号码，合并 LINE OA @happynoz.co.th 与官网的合格消费金额参与排名。提交表单不代表获得资格，须经公司核实并邮件确认。若30个名额提前满额，品牌将公告。行程5天3晚，出发日期待定。","Happy Noz × Bint · Exclusive Harbin Trip — Campaign opens":"Happy Noz × Bint · 哈尔滨之旅 · 活动开始","Top 1–30 ranking announcement per poster; follow official Happy Noz channels.":"按海报公布前30名排名；请关注 Happy Noz 官方渠道。","Happy Noz × Bint · Harbin Trip — Ranking round 4":"Happy Noz × Bint · 哈尔滨之旅 · 第4轮排名","Happy Noz × Bint · Harbin Trip — Ranking round 5":"Happy Noz × Bint · 哈尔滨之旅 · 第5轮排名","Happy Noz × Bint · Exclusive Harbin Trip — Campaign deadline":"Happy Noz × Bint · 哈尔滨之旅 · 第6轮截单／活动结束","Final results at 17:00 ICT. Ranking poster notes confirmation closure at 17:00, while receipt instructions specify 23:59. Confirm with organizer; act before 17:00 if possible. Travel dates TBC.":"泰国时间17:00公布最终结果。排名海报注明17:00关闭资格确认，而凭证说明注明23:59。请向主办方核实，尽可能在17:00前办理。出发日期待定。","Happy Noz × Bint · Exclusive Harbin Trip — Official results":"Happy Noz × Bint · 哈尔滨之旅 · 第6轮最终结果：前30名","The two posters give different confirmation times. Ask the brand and confirm before 17:00 if possible. Use only the company-designated link; confirmation form destination not verified.":"两张海报的确认时间不一致。请咨询品牌并尽可能在17:00前确认。仅使用公司指定链接；确认表单地址尚未核实。","Happy Noz × Bint · Harbin Trip — Rights confirmation":"Happy Noz × Bint · 哈尔滨之旅 · 资格确认截止（时间待核实）","Top 1–10 ranking announcement per poster; follow official Happy Noz channels.":"按海报公布前10名排名；请关注 Happy Noz 官方渠道。","Happy Noz × Bint · Harbin Trip — Ranking round 1":"Happy Noz × Bint · 哈尔滨之旅 · 第1轮排名","Happy Noz × Bint · Harbin Trip — Ranking round 2":"Happy Noz × Bint · 哈尔滨之旅 · 第2轮排名","Happy Noz × Bint · Harbin Trip — Ranking round 3":"Happy Noz × Bint · 哈尔滨之旅 · 第3轮排名","Puinoon and Bint, individual voting per PNB VotingHouse (15 Dec); deadline from AYA Official announcement. Individual nominee pages not independently verified.":"据 PNB VotingHouse（12月15日），Puinoon 与 Bint 分别参加个人投票；截止日期来自 AYA 官方公告。个人候选页面尚未独立核实。","AYA 2026 · Most Attractive Asian Artist — Voting deadline":"AYA 2026 · 投票截止／请核对主办方信息","Fanbase reports both actresses, couple, GL series, soundtrack and global-stage categories. Organizer states website and LINE TODAY each contribute 50%; LINE TODAY allows one free vote/day/category/account. Nominees not independently verified in ballot.":"粉丝站报道涉及两位女演员、搭档、GL 剧集、原声音乐及国际舞台等类别。主办方称官网与 LINE TODAY 各占50%；LINE TODAY 每账号每天每类别可免费投一次。投票页面候选名单尚未独立核实。","Thailand Box Office Awards 2026 · Voting deadline":"Thailand Box Office Awards 2026 · 投票截止／请核对主办方信息","Organizer states final voting is open and free every 24 hours. Fanbase reports Rising Star (both), Best Gut Wrenching Scene (Puinoon), Best Portrayal of Intimacy (pair) and six series categories; confirm nominee and deadline details with organizer.":"主办方称最终投票已开放，每24小时可免费投票。粉丝站报道包括新星奖（两人）、最揪心场景（Puinoon）、最佳亲密关系演绎（双人）及六个剧集类别；候选名单及截止时间请向主办方确认。","Sapphic Effect Fan Awards 2026 · Voting deadline (time TBC)":"Sapphic Effect Fan Awards 2026 · 投票截止／请核对主办方信息","Fanbases report Bint — Viral Icon of the Year and PuinoonBint — GL On-Screen Partnership of the Year. Nominee ballot not directly verified; confirm rules on organizer site. No stale scores.":"粉丝站报道 Bint 入围年度人气偶像、PuinoonBint 入围年度 GL 银幕搭档。候选投票页面尚未直接核实；请以主办方规则为准。不展示过期票数。","The Viral Hits Awards 2026 · Voting deadline":"The Viral Hits Awards 2026 · 投票截止／请核对主办方信息","¥520 package: 10 selfie photocards and two scented candles; top 20 by qualifying completed purchases receive offline benefits in Thailand (date/location TBC). Organizer poster states no refunds under campaign rules.":"520元套餐：10张自拍小卡及2盒香薰蜡烛；符合条件且交易完成的消费前20名获得泰国线下互动福利（日期及地点待定）。海报注明按活动规则不予退款。","RainbowElephant × PuinoonBint · Top Spender campaign opens":"RainbowElephant彩虹小象 × PuinoonBint · 消费排名活动开始","¥1,399, 20 packages; 2:1 two-minute video call with Chinese interpreter, 10 selfie photocards, 10 reproduction signed Polaroids, four scented candles.":"1399元，限量20份；2对1视频通话2分钟（配中文翻译）、10张自拍小卡、10张复刻亲签拍立得及4盒香薰蜡烛。","RainbowElephant × PuinoonBint · 2:1 video call package sale":"RainbowElephant彩虹小象 × PuinoonBint · 视频通话套餐开售","¥1,099 personalized signed Polaroid (5 Chinese or 10 English characters), 30 packages; ¥899 hand-signed Polaroid, 22 packages; both include 10 selfie cards, 10 reproduction signed Polaroids and four scented candles.":"1099元专属签名拍立得套餐（5个汉字或10个英文字母），限量30份；899元亲签拍立得套餐，限量22份。两款均含10张自拍小卡、10张复刻亲签拍立得及4盒香薰蜡烛。","RainbowElephant × PuinoonBint · Signed Polaroid packages sale":"RainbowElephant彩虹小象 × PuinoonBint · 签名拍立得套餐开售","Ranking published via organizer's Weibo per poster; not fan voting.":"按海报说明在主办方微博公布消费排名；并非粉丝投票。","RainbowElephant × PuinoonBint · Top Spender ranking update":"RainbowElephant彩虹小象 × PuinoonBint · 消费排名更新","Four final-day ranking updates per organizer poster.":"按主办方海报，最后一天更新排名4次。","RainbowElephant × PuinoonBint · Final-day Top Spender ranking updates":"RainbowElephant彩虹小象 × PuinoonBint · 最后一天排名更新","Top 20 qualifying purchase period closes; tie-breaking follows organizer's purchase timing rules.":"前20名消费排名活动截止；消费金额相同时按主办方付款时间规则排名。","RainbowElephant × PuinoonBint · Top Spender purchase deadline":"RainbowElephant彩虹小象 × PuinoonBint · 消费排名活动截止","Final Top 20 results; offline Thailand event date TBC.":"公布最终前20名；泰国线下活动日期待定。","RainbowElephant × PuinoonBint · Top 20 results announcement":"RainbowElephant彩虹小象 × PuinoonBint · 公布前20名","10 personalized signed Polaroid winners announced. Poster lists 50 prizes in total: 10 personalized signed Polaroids, 10 hand-signed Polaroids, 30 merchandise items randomly included in parcels. Promotional packages ¥299/¥199/¥99 include 3/2/1 entries respectively.":"公布10名专属签名拍立得得主。海报列出共50份奖品：10张专属签名、10张亲签拍立得及30份随机放入包裹的周边。299／199／99元套餐分别获得3／2／1次抽奖机会。","RainbowElephant × PuinoonBint · Personalized Polaroid winner announcement":"RainbowElephant彩虹小象 × PuinoonBint · 公布专属签名拍立得中奖名单","Search RainbowElephant彩虹小象 on Taobao; separate package benefits apply. Live date is 6 January per poster.":"在淘宝搜索 RainbowElephant彩虹小象；各套餐福利分别适用。海报注明1月6日直播。","RainbowElephant × PuinoonBint · 2027 New Year Live Streaming":"RainbowElephant彩虹小象 × PuinoonBint · 新年直播","For ¥1,399 video call package holders; estimated session window, not public live.":"仅限1399元视频通话套餐购买者；为预计通话时段，并非公开直播。","RainbowElephant × PuinoonBint · 2:1 video call session":"RainbowElephant彩虹小象 × PuinoonBint · 套餐购买者视频通话","10 hand-signed Polaroid winners announced. 30 merchandise items randomly placed in parcels; no separate winner date stated.":"公布10名亲签拍立得得主。30份周边随机放入包裹，未注明单独公布名单日期。","RainbowElephant × PuinoonBint · Hand-signed Polaroid winner announcement":"RainbowElephant彩虹小象 × PuinoonBint · 公布亲签拍立得中奖名单","User-supplied Chinese organizer-branded posters; original post not independently verified. Link is the platform homepage, not a product or checkout page.":"网站所有者提供的中文主办方海报；原帖尚未独立核实。链接为平台首页，并非商品或付款页面。","Happy Noz × Bint poster supplied by site owner; brand website found, campaign-specific page not independently verified":"网站所有者提供 Happy Noz × Bint 海报；已找到品牌官网，活动专页尚未独立核实。","Happy Noz × Bint announcement artwork supplied by site owner; original post not independently verified":"网站所有者提供 Happy Noz × Bint 公告海报；原帖尚未独立核实。","Artist time TBC · main event gates 17:00 ICT":"艺人出场时间待定 · 主活动泰国时间17:00开放入场","17:30 ICT / 18:30 HKT (organizer confirmation pending)":"泰国时间17:30／香港时间18:30（主办方待确认）","Event time TBC · sale 18 Dec, 12:00 ICT":"活动时间待定 · 12月18日泰国时间12:00开售","10:00 ICT · Until 30 Dec, 15:00 ICT":"泰国时间10:00起 · 至12月30日15:00","23:59 ICT per receipt instructions; round 6 poster notes confirmation closure at 17:00 ICT":"凭证说明注明泰国时间23:59；第6轮海报注明17:00关闭确认","23:59 ICT (fanbase; organizer confirms 5 Jan date)":"泰国时间23:59（粉丝站信息；主办方确认1月5日日期）","11:59 ICT per fanbase (organizer deadline TBC)":"泰国时间11:59（粉丝站信息；主办方截止时间待确认）","23:59 ICT per fanbase (organizer time TBC)":"泰国时间23:59（粉丝站信息；主办方时刻待确认）","19:00 ICT (show time)":"泰国时间19:00（演出开始）"};

Object.assign(ZH,{"IDEA LIVE, BRAVO BKK":"IDEA LIVE，BRAVO BKK","Artist's announcement and time correction supplied by owner":"网站所有者提供的艺人公告及时间更正。","Chinese poster and fanbase information":"中文海报及粉丝站信息。","Programme website and fan schedule":"节目网站及粉丝日程。","AllTicket screenshot supplied by owner and organizer website":"网站所有者提供的 AllTicket 截图及主办方网站。","Organizer poster and agency schedule":"主办方海报及经纪公司日程。","Agency schedule and main event organizer":"经纪公司日程及主活动主办方。","Organizer poster; time from HK fanbase":"主办方海报；时间来自香港粉丝站。","Summer Vibe announcement; some price posts conflict":"Summer Vibe 公告；部分价格信息不一致。","Owner-provided poster; latest changes unconfirmed":"网站所有者提供的海报；最新变更尚未核实。","Owner-provided FREEPLAY screenshot and secondary source; direct ticket page not verified":"网站所有者提供的 FREEPLAY 截图及二手来源；购票页面尚未核实。","Summer Vibe Thailand ticket instructions; HOW TO BUY A TICKET artwork supplied by site owner":"Summer Vibe Thailand 购票说明；网站所有者提供的购票指南海报。","Star Hunter Entertainment official account, archived post; temporary illustration: series logo supplied by site owner":"Star Hunter Entertainment 官方账号存档公告；暂用网站所有者提供的剧集标志。","PHOTOPIA official announcement, archived copy; temporary illustration: PHOTOPIA logo supplied by site owner":"PHOTOPIA 官方公告存档；暂用网站所有者提供的 PHOTOPIA 标志。","PHOTOPIA official posts, archived copies; temporary illustration: PHOTOPIA logo supplied by site owner":"PHOTOPIA 官方帖文存档；暂用网站所有者提供的 PHOTOPIA 标志。","PAREUN official account, archived post":"PAREUN 官方账号存档帖文。","RAD Cosmetics official account, archived post":"RAD Cosmetics 官方账号存档帖文。","AYA Official announcement (archived text) and fanbase report; no live scores":"AYA 官方公告存档及粉丝站报道；无实时票数。","TBO Awards announcement (archived text) and fanbase reports; exact time and nominee details partly secondary":"TBO Awards 公告存档及粉丝站报道；具体时间及部分候选信息来自二手来源。","Sapphic Effect award page (search index), organizer and fanbase posts; deadline time unconfirmed":"Sapphic Effect 奖项页面搜索索引及主办方、粉丝站帖文；截止时刻未确认。","Organizer site (search index) and multiple fanbase reports; live ballot not tested":"主办方网站搜索索引及多个粉丝站报道；实时投票入口未测试。","Verified at source":"已核实原始来源","Secondary source · delayed":"二手来源 · 可能延迟","Saved count · new count unavailable":"已保存人数 · 暂无法读取新数据","Saved count · automatic retrieval unavailable":"已保存人数 · 暂不支持自动读取","Fetch failed · last saved":"读取失败 · 保留上次数据","Saved screenshot reference":"已保存截图参考人数","Awaiting source verification":"等待核实来源","Time unavailable":"时间未提供","Warangsiri Tanajarusworaphat (Puinoon)":"Warangsiri Tanajarusworaphat（Puinoon）","Sireethorn Leearamwat":"Sireethorn Leearamwat","Secondary directory link · direct profile unverified":"二手目录链接 · 未核实直接账号地址","LEE THORNE 11.11 · Fashion":"LEE THORNE 11.11 · 时尚","MAHIRA · Skincare":"MAHIRA · 护肤","BINTOHOUSE · Livestream agency":"BINTOHOUSE · 直播机构","Binto โกดังของดี · Shopee store":"Binto โกดังของดี · Shopee 店铺","Facebook: Lee Thorne — direct link pending":"Facebook：Lee Thorne · 直接链接待确认","May · public work contact":"May · 公开工作联系方式","Bint · Work enquiries (X / TikTok)":"Bint · 工作联系（X／TikTok）","P’ Meme · ":"P’ Meme · "," · Weibo name reference":" · 微博名称参考","Weibo: direct profile link supplied by site owner; login may be required.":"微博：网站所有者提供的直接账号链接，可能需要登录。","Puinoon accounts from owner-provided screenshots and links; not every link has been tested.":"Puinoon 账号来自网站所有者提供的截图与链接；部分链接尚未测试。","Mahira First skin barrier shop appears in supplied screenshot; direct shop URL pending.":"提供的截图中显示 Mahira First skin barrier 店铺；直接店铺链接待确认。","Note: K values are abbreviated platform displays, not expanded into invented exact counts. The time shown is when the reference count was recorded in the database; the original screenshot capture time was not visible.":"K 为平台显示的缩写数值，不推算为未经证实的精确人数。显示时间为参考数据录入数据库的时间；原截图拍摄时间不可见。","Profile photos and brand logos cropped from owner-supplied account screenshots; no generated images. Direct Facebook / Threads URLs pending.":"头像及品牌标志取自网站所有者提供的账号截图，未使用生成图片。Facebook／Threads 直接链接待确认。","Public work contacts shown in Bint’s Instagram, X and TikTok screenshots; not the artist’s personal numbers. No specific division of booking responsibilities confirmed.":"Bint 的 Instagram、X 及 TikTok 截图中公开的工作联系方式，并非艺人私人号码。具体工作分工尚未确认。","PNB Schedule · Unofficial fan project, not affiliated with the artists or agency · Subject to change.":"PNB Schedule · 非官方粉丝项目，与艺人及经纪公司无隶属关系 · 信息可能变动。","Details may change · Organizer accounts and reference sources are labelled separately · Some platforms require login":"详情可能变动 · 主办方账号与参考来源分别标注 · 部分平台需要登录。","31 Dec uses the agency schedule, not a dedicated poster; Singapore uses the organizer website screenshot; UNSEEN image is the show poster, not guest confirmation.":"12月31日使用经纪公司日程图，并非活动专属海报；新加坡活动使用主办方网站截图；UNSEEN 为节目海报，并非嘉宾确认。","Connecting…":"正在连接…","Programme website":"节目官网","Programme account":"节目账号","Original announcement":"原始公告","Agency account":"经纪公司账号","Organizer account":"主办方账号","Ticket instructions":"购票说明","SG fanbase announcement (secondary)":"新加坡粉丝站公告（二手来源）","Preorder announcement":"预购公告","Schedule announcement":"日程公告","Official account":"官方账号","Official brand website":"品牌官网","Brand LINE SHOPPING":"品牌 LINE SHOPPING","Brand website":"品牌网站","Organizer voting announcement":"主办方投票公告","Organizer awards page":"主办方奖项页面","Organizer website":"主办方网站","Platform homepage":"平台首页","TikTok · Artist":"艺人 TikTok","X · Artist":"艺人 X","Fanbase · บ้านปุยนุ่น":"Puinoon 粉丝站","Fan schedule · แหล่งแฟนคลับ":"粉丝站日程","Organizer · IDEA LIVE":"主办方 · IDEA LIVE","Ticket platform · AllTicket":"售票平台 · AllTicket","Brand · Laurier":"品牌 · Laurier"});
function chinese(en){
  const v=String(en||'');if(!v)return '';
  if(Object.prototype.hasOwnProperty.call(ZH,v))return ZH[v];
  if(/^Deadline\/round: /.test(v)){const m=v.match(/^Deadline\/round: (\d{4}-\d{2}-\d{2}) · (.*)$/);if(m)return '截止／轮次：'+m[1]+' · '+chinese(m[2]);}
  if(/^More posters \(\d+\)$/.test(v))return '更多海报（'+v.match(/\d+/)[0]+'张）';
  if(/^(MON|TUE|WED|THU|FRI|SAT|SUN)$/.test(v))return ({MON:'周一',TUE:'周二',WED:'周三',THU:'周四',FRI:'周五',SAT:'周六',SUN:'周日'})[v];
  if(/^[A-Z][a-z]+ 20\d\d$/.test(v)){const d=new Date('1 '+v+' UTC');if(Number.isFinite(+d))return new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'long',timeZone:'UTC'}).format(d)}
  if(/^(?:Approx\. )?(?:Cutoff )?\d{2}:\d{2}/.test(v)&&!/[a-z]{4,}/i.test(v.replace(/Beijing|Results|Cutoff|Approx|ICT|CST|HKT|SGT/g,'')))return v.replace(/Approx\. /g,'约 ').replace(/Cutoff /g,'截单 ').replace(/Results /g,'公布结果 ').replace(/Beijing/g,'北京时间').replace(/ICT/g,'泰国时间').replace(/CST/g,'北京时间').replace(/HKT/g,'香港时间').replace(/SGT/g,'新加坡时间');
  return '英文原文：'+v;
}
function paintLanguage(e,l=currentLang){
  const t=e.dataset.th||'',n=e.dataset.en||t;
  if(l==='mix'&&t!==n){
    const a=text('span','pnb-th',t),b=text('span','pnb-en',n);a.lang='th';b.lang='en';e.replaceChildren(a,b);
  }else e.textContent=l==='zh'?(e.dataset.zh||chinese(n)):l==='en'?n:t;
}
function language(l){
  if(!['mix','th','en','zh'].includes(l))l='mix';
  currentLang=l;document.documentElement.lang=l==='zh'?'zh-Hans':l==='en'?'en':'th';document.documentElement.dataset.language=l;
  try{localStorage.setItem('pnb-language',l)}catch{}
  $$('[data-th][data-en]').forEach(e=>paintLanguage(e,l));
  $$('.lang button').forEach(e=>{e.classList.toggle('active',e.id===l);e.setAttribute('aria-pressed',String(e.id===l))});
}
function selectedLanguage(){try{const v=localStorage.getItem('pnb-language');return ['mix','th','en','zh'].includes(v)?v:'mix'}catch{return 'mix'}}
function syncLabel(th,en,zh){const e=document.getElementById('sync-status');if(!e)return;e.dataset.th=th;e.dataset.en=en;e.dataset.zh=zh;paintLanguage(e)}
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
  const label=tr('span','detail-label','เปิดตารางและรายละเอียด','View schedule & details',true);
  const arrow=text('span','detail-arrow','⌄');arrow.setAttribute('aria-hidden','true');
  summary.append(label,arrow);details.append(summary);
  const content=text('div','detail-content','');content.append(...items);details.append(content);
  function updateLabel(){
    label.dataset.th=details.open?'พับรายละเอียด':'เปิดตารางและรายละเอียด';
    label.dataset.en=details.open?'Hide details':'View schedule & details';
    label.dataset.zh=details.open?'收起详情':'展开详情';paintLanguage(label);
  }
  details.open=openedDetails.has(key);updateLabel();
  details.addEventListener('toggle',()=>{if(details.open)openedDetails.add(key);else openedDetails.delete(key);updateLabel()});
  return details;
}
function translatedLink(label){
  const s=String(label||'Source'),p=s.split(' / ');
  const map={'TikTok · Artist':'TikTok · ศิลปิน','X · Artist':'X · ศิลปิน','Fanbase · บ้านปุยนุ่น':'บ้านปุยนุ่น · แฟนคลับ','Fan schedule · แหล่งแฟนคลับ':'ตารางจากแฟนคลับ','Organizer · IDEA LIVE':'ผู้จัด · IDEA LIVE','Ticket platform · AllTicket':'แพลตฟอร์มจำหน่ายบัตร · AllTicket','Brand · Laurier':'แบรนด์ · Laurier'};
  const th=p.length>1?p[0]:(map[s]||s),en=p.length>1?p.slice(1).join(' / '):s==='Fanbase · บ้านปุยนุ่น'?'Puinoon fanbase':s==='Fan schedule · แหล่งแฟนคลับ'?'Fanbase schedule':s;
  const a=tr('a','',th,en);a.dataset.zh=chinese(p.length>1?en:s);return a;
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
    card.append(tr('h4','',e.name_th||e.name,e.name_en||e.name));
    card.append(tr('p','fine','กำหนดปิด/รอบ: '+e.date+' · '+(e.time_th||'TBC'),'Deadline/round: '+e.date+' · '+(e.time_en||'TBC'),true));
    const details=detailDisclosure('vote:'+e.id,[tr('p','access',e.access_th||'รอยืนยันวิธีโหวต',e.access_en||'Voting method TBC',true),tr('p','fine',e.source_th||'',e.source_en||'',true)]);if(details)card.append(details);
    const links=text('div','source','');
    for(const pair of Array.isArray(e.links)?e.links:e.url?[['Source',e.url]]:[]){
      if(!Array.isArray(pair))continue;const url=http(pair[1]);if(!url)continue;
      const link=translatedLink(pair[0]);link.href=url;link.target='_blank';link.rel='noopener noreferrer';links.append(link);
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
  const panel=document.getElementById('vote-channel-panel');if(panel)panel.classList.toggle('hidden',v!=='vote_channels');const controls=document.getElementById('schedule-detail-tools');if(controls)controls.hidden=v==='vote_channels'||n===0;if(v==='vote_channels'){n=renderVotingChannels();language(currentLang)}const empty=document.getElementById('empty');empty.classList.toggle('hidden',n!==0);if(v==='voting'||v==='vote_channels'){empty.dataset.th='ยังไม่มีเวทีโหวตในตารางช่วงนี้';empty.dataset.en='No voting events in the current schedule';paintLanguage(empty)}else{empty.dataset.th='ไม่มีกิจกรรมในหมวดนี้';empty.dataset.en='No events in this category';paintLanguage(empty)}
}
function chooseScheduleFilter(key){
  const hash=key==='voting'?'#voting':key==='vote_channels'?'#vote-links':'#schedule';if(location.hash!==hash)history.replaceState(null,'',hash);
  filter(key);
  const schedule=document.getElementById('schedule');
  if(schedule)schedule.scrollIntoView({block:'start',behavior:'auto'});
}
Object.assign(ZH,{"Expand all":"全部展开","Collapse all":"全部收起","View schedule & details":"展开日程与详情","Eligibility confirmation":"资格确认","Results & awards":"结果与奖项"});
function setupDisclosureControls(){
  const toolbar=document.getElementById('filters');
  if(!toolbar||document.getElementById('schedule-detail-tools'))return;
  const order=['all','upcoming','confirmation','results','voting','vote_channels','PUINOON','BINT','PNB','past'];
  for(const key of order){const b=toolbar.querySelector('[data-filter="'+key+'"]');if(b)toolbar.append(b)}
  const controls=text('div','schedule-detail-tools','');controls.id='schedule-detail-tools';
  for(const [open,th,en] of [[true,'ขยายทั้งหมด','Expand all'],[false,'พับทั้งหมด','Collapse all']]){
    const button=text('button','','');button.type='button';button.append(tr('span','',th,en,true));
    button.addEventListener('click',()=>{$$('.event-disclosure').forEach(d=>{if(d.closest('.event.hidden,.event-group.hidden,.vote-channel-panel.hidden'))return;d.open=open;if(open)openedDetails.add(d.dataset.detailKey);else openedDetails.delete(d.dataset.detailKey)})});
    controls.append(button);
  }
  toolbar.after(controls);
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
    body.append(tr('h3','group-title',g.title,g.title));
    const table=text('table','group-timetable',''),head=document.createElement('thead'),hr=document.createElement('tr');
    hr.append(tr('th','','เวลา (ไทย)','Time (ICT)',true),tr('th','','กำหนดการและรายละเอียด','Schedule & details',true));head.append(hr);table.append(head);
    const tbody=document.createElement('tbody');table.append(tbody);const earliest=startTime(sorted[0].e),known=earliest!=='99:99';const summary=tr('p','group-summary',sorted.length+' กำหนดการ'+(known?' · เริ่ม '+earliest+' น.':'')+' · กดเปิดดูรายละเอียด',sorted.length+' scheduled items'+(known?' · from '+earliest+' ICT':'')+' · expand for details');summary.dataset.zh='共'+sorted.length+'项日程'+(known?' · 泰国时间'+earliest+'起':'')+' · 展开查看详情';body.append(summary);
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
    const disclosure=detailDisclosure('group:'+first.dataset.date+':'+campaign(sorted[0].e).key,[table,...detailNodes,common]);if(disclosure)body.append(disclosure);group.append(body);first.before(group);for(const {a} of g.rows)a.remove();
  }
}
function expandScheduleSteps(events){
  return events.filter(e=>e&&typeof e.id==='string').flatMap(e=>{
    if(!Array.isArray(e.schedule_steps)||e.schedule_steps.length<2)return [e];
    return e.schedule_steps.filter(step=>step&&typeof step.id==='string').map((step,i)=>({
      ...e,...step,poster:e.poster||step.poster,poster_ref:e.poster_ref||step.poster_ref,
      poster_gallery:i===0?e.poster_gallery:[],poster_gallery_refs:i===0?e.poster_gallery_refs:[],
      schedule_steps:undefined
    }));
  });
}
function render(events){events=expandScheduleSteps(events);votingChannelEvents=events.filter(e=>isVoting(e.id,e.kind,e.name,e.mode_th,e.mode_en));const postersById=new Map(events.filter(e=>e&&typeof e.id==='string'&&typeof e.poster==='string'&&e.poster.startsWith('data:image/')).map(e=>[e.id,e.poster]));const empty=document.getElementById('empty');$$('.event-group,.event,.month').forEach(e=>e.remove());let month='';const now=today();for(const e of [...events].sort((a,b)=>String(a.date).localeCompare(String(b.date)))){if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||''))continue;let m=e.date.slice(0,7),d=new Date(e.date+'T12:00:00Z');if(m!==month){month=m;let h=text('div','month','');h.dataset.month=m;h.append(tr('span','',d.toLocaleDateString('th-TH',{month:'long',year:'numeric',timeZone:'UTC'}),d.toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'})));empty.before(h)}let a=text('article','event','');a.dataset.id=e.id;a.dataset.date=e.date;a.dataset.month=m;a.dataset.artist=e.artist==='PUINOONBINT'?'PNB':e.artist;a.dataset.past=String(e.date<now);a.dataset.confirmation=String(isConfirmation(e.id,e.kind,e.name,e.mode_th,e.mode_en));a.dataset.result=String(isResult(e.id,e.kind,e.name,e.mode_th,e.mode_en));a.dataset.voting=String(isVoting(e.id,e.kind,e.name,e.mode_th,e.mode_en));let day=text('div','day',e.date.slice(-2)),small=text('small','','');small.append(tr('span','',d.toLocaleDateString('th-TH',{weekday:'short',timeZone:'UTC'}),d.toLocaleDateString('en-GB',{weekday:'short',timeZone:'UTC'}).toUpperCase()));day.append(small);a.append(day);let p=photo(e,postersById);const gallery=[(/rainbowelephant/i.test(String(e.id||''))||e.campaign_id==='rainbowelephant')?rainbowCover(postersById):null,p,...(Array.isArray(e.poster_gallery_refs)?e.poster_gallery_refs.map(id=>postersById.get(id)):[]),...(Array.isArray(e.poster_gallery)?e.poster_gallery:[])].filter((url,i,all)=>typeof url==='string'&&all.indexOf(url)===i&&(url===p||/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(url)));if(gallery.length){const stack=text('div','poster-stack',''),more=gallery.length>1?document.createElement('details'):null;if(more){more.className='group-more';more.append(tr('summary','','ภาพรายละเอียด '+(gallery.length-1)+' ภาพ','More posters ('+(gallery.length-1)+')',true))}for(const [i,url] of gallery.entries()){let btn=text('button','poster-btn','');btn.type='button';btn.setAttribute('aria-label','View poster '+(i+1)+' / '+gallery.length);let img=text('img','poster','');img.loading='lazy';img.decoding='async';img.src=url;img.alt=(e.name||'Event poster')+' — '+(i+1);btn.append(img);btn.onclick=()=>zoom(btn);(i===0||!more?stack:more).append(btn)}if(more)stack.append(more);a.append(stack)}else a.append(tr('div','poster-pending',e.poster_deferred?'ภาพยังไม่โหลด':'รอภาพ',e.poster_deferred?'Poster not loaded yet':'Poster pending',true));let box=text('div','','');let artist=e.artist==='BINT'?['บิ๊นท์','BINT']:e.artist==='PUINOON'?['ปุยนุ่น','PUINOON']:['ปุยนุ่น–บิ๊นท์','PUINOONBINT'];box.append(tr('span','artist',...artist));if(e.date<now)box.append(tr('span','fine','ผ่านมาแล้ว','Past',true));box.append(tr('h3','',e.name_th||e.name,e.name_en||e.name));box.append(tr('span','mode',e.mode_th||e.kind,e.mode_en||e.kind,true));box.append(tr('p','info',e.time_th||e.info,e.time_en||e.info));box.append(tr('p','info',e.venue_th,e.venue_en));const disclosure=detailDisclosure('event:'+e.id,[tr('p','access',e.access_th||'เงื่อนไขยังรอยืนยัน',e.access_en||'Access TBC'),tr('p','fine',e.source_th||'แหล่งข้อมูล / Source',e.source_en||'Source',true)]);if(disclosure)box.append(disclosure);let source=text('div','source','');for(const pair of Array.isArray(e.links)?e.links:e.url?[['Source',e.url]]:[]){if(!Array.isArray(pair))continue;let u=http(pair[1]);if(!u)continue;let link=translatedLink(pair[0]);link.href=u;link.target='_blank';link.rel='noopener noreferrer';source.append(link)}box.append(source);a.append(box);empty.before(a)}groupSameDay(events);language(currentLang);filter(currentFilter)}
let scheduleVersion=null,scheduleBusy=false,scheduleDay=today(),previewVersion=null;
const previewKey='pnb-schedule-preview-v1';
function showInitialPreview(){
  let saved=null;try{saved=JSON.parse(localStorage.getItem(previewKey)||'null')}catch{}
  const bundled=window.PNB_PREVIEW;
  const usable=x=>x&&Array.isArray(x.events)&&x.events.length&&Number.isFinite(Date.parse(x.updated_at));
  const p=usable(saved)&&(!usable(bundled)||Date.parse(saved.updated_at)>=Date.parse(bundled.updated_at))?saved:bundled;
  if(!usable(p))return;
  render(p.events);previewVersion=p.updated_at;
  const stamp=new Date(p.updated_at).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT';syncLabel('ตารางล่าสุดที่บันทึก '+stamp+' · กำลังตรวจข้อมูลสด','Saved schedule '+stamp+' · checking live data','已保存日程 '+stamp+' · 正在检查实时数据');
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
        const stamp=new Date(scheduleVersion).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT';syncLabel('ข้อมูลล่าสุด · อัปเดต '+stamp,'Live data · updated '+stamp,'最新数据 · 更新于 '+stamp);
        return
      }
    }
    const r=await scheduleFetch('events,updated_at',45000);
    if(!Array.isArray(r.events)||!r.updated_at||!Number.isFinite(Date.parse(r.updated_at)))throw Error('Invalid schedule');
    render(r.events);scheduleVersion=r.updated_at;scheduleDay=today();savePreview(r);
    const stamp=new Date(r.updated_at).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT';syncLabel('ข้อมูลล่าสุด · อัปเดต '+stamp,'Live data · updated '+stamp,'最新数据 · 更新于 '+stamp)
  }catch(err){const stamp=scheduleVersion||previewVersion?new Date(scheduleVersion||previewVersion).toLocaleString('en-GB',{timeZone:'Asia/Bangkok'})+' ICT':'';syncLabel('เชื่อมฐานข้อมูลไม่ได้ · ตารางสำรอง '+stamp,'Offline · saved schedule '+stamp,'无法连接数据库 · 已保存日程 '+stamp);console.warn(err)}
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
setupCategoryFilters();setupDisclosureControls();setupStickyNavigation();language(selectedLanguage());filter(location.hash==='#voting'?'voting':location.hash==='#vote-links'?'vote_channels':'all');showInitialPreview();if(location.hash==='#voting'||location.hash==='#vote-links')document.getElementById('schedule')?.scrollIntoView({block:'start'});sync();setInterval(sync,20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});

/* PNB page opens: one non-blocking request per visible document, production only. */
(function pnbPageOpen(){
  if(location.origin!=='https://pnb-bint-integrated-stats.netlify.app')return;
  const footer=document.querySelector('footer');if(!footer)return;
  const label=tr('p','fine','จำนวนการเปิดเว็บสะสม: —','Total page opens: —');
  label.id='pnb-page-open-count';label.dataset.zh='累计网页访问次数：—';label.setAttribute('aria-live','polite');footer.prepend(label);paintLanguage(label);
  let attempted=false;
  function show(th,en,zh){label.dataset.th=th;label.dataset.en=en;label.dataset.zh=zh;paintLanguage(label)}
  async function record(){
    if(attempted||document.hidden)return;attempted=true;
    document.removeEventListener('visibilitychange',record);
    try{
      const r=await fetch(BASE+'/functions/v1/pnb-visit-counter',{method:'POST',body:'page-open',credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(4500)});
      if(!r.ok)throw Error('counter unavailable');
      const v=await r.json();
      if(!Number.isSafeInteger(v.total)||!Number.isSafeInteger(v.today)||v.today<0||v.total<v.today)throw Error('invalid count');
      const a=v.total.toLocaleString('en-US'),b=v.today.toLocaleString('en-US');
      show('จำนวนการเปิดเว็บสะสม '+a+' ครั้ง · วันนี้ '+b+' ครั้ง','Total page opens '+a+' · Today '+b+' (ICT)','累计网页访问 '+a+' 次 · 今日 '+b+' 次（泰国时间）');
    }catch{show('สถิติการเปิดเว็บยังไม่พร้อม','Page-open count unavailable','访问统计暂不可用')}
  }
  function start(){document.addEventListener('visibilitychange',record);void record()}
  if(document.readyState==='complete')start();else window.addEventListener('load',start,{once:true});
})();
