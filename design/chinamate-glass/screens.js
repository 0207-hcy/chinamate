const icons = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  tasks: '<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4V2m6 2V2m-6 9 2 2 4-4m-6 8h6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6z"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/>',
  bell: '<path d="M5 17h14l-1.5-3V9a5.5 5.5 0 0 0-11 0v5zm5 3a2 2 0 0 0 4 0"/>',
  right:'<path d="m9 5 7 7-7 7"/>', down:'<path d="m5 9 7 7 7-7"/>', back:'<path d="m11 5-7 7 7 7m-7-7h16"/>', arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  check:'<path d="m5 12 4 4 10-10"/>', close:'<path d="m6 6 12 12m0-12L6 18"/>',
  plane:'<path d="m3 10 18-6-6 17-3-7zm9 4 9-10"/>',
  book:'<path d="M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3zm9 2v15"/>',
  doc:'<path d="M6 2h8l4 4v16H6zm8 0v5h4M9 12h6m-6 4h6"/>',
  key:'<circle cx="8" cy="8" r="5"/><path d="m12 12 8 8m-4-4 3-3"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 10h18"/>',
  spark:'<path stroke="none" fill="currentColor" d="M11 3c.4 4.6 2.5 6.7 7 7-4.5.4-6.6 2.5-7 7-.4-4.5-2.5-6.6-7-7 4.5-.3 6.6-2.4 7-7m8 10c.2 2.6 1.4 3.8 4 4-2.6.2-3.8 1.4-4 4-.2-2.6-1.4-3.8-4-4 2.6-.2 3.8-1.4 4-4m0-12c.2 1.9 1.1 2.8 3 3-1.9.2-2.8 1.1-3 3-.2-1.9-1.1-2.8-3-3 1.9-.2 2.8-1.1 3-3"/>',
  pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  sound:'<path d="M4 9h4l5-4v14l-5-4H4zm12 0a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
  train:'<rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 11h14M8 21l2-3m6 3-2-3M9 14h.1m6 0h.1"/>',
  food:'<path d="M3 11h18a9 9 0 0 1-18 0Zm4 10h10M8 8c-2-2 1-3 0-5m4 5c-2-2 1-3 0-5m4 5c-2-2 1-3 0-5"/>',
  wifi:'<path d="M3 8a14 14 0 0 1 18 0M6 11a9 9 0 0 1 12 0m-9 3a4 4 0 0 1 6 0m-3 3h.01"/>',
  more:'<path d="M5 12h.1m7 0h.1m7 0h.1" stroke-width="3"/>',
  battery:'<rect x="2" y="5" width="18" height="12" rx="3"/><path d="M22 9v4"/><rect x="5" y="8" width="12" height="6" rx="1" fill="currentColor" stroke="none"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const logo = '<img class="logo" src="assets/cm-logo.png" alt="ChinaMate CM">';
const pill = (text, kind='') => `<span class="pill ${kind}">${text}</span>`;
const planned = () => pill('Planned · 未来实现功能','planned');
const chips = (...items) => `<div class="pillbar">${items.join('')}</div>`;
const glass = (content, kind='') => `<div class="glass ${kind}">${content}</div>`;
const btn = (text, kind='', symbol='') => `<span class="btn ${kind}">${symbol ? icon(symbol) : ''}${text}</span>`;
const actions = (...list) => `<div class="actions mt">${list.join('')}</div>`;
const pict = (name, small=false) => `<span class="iconbox${small?' sm':''}">${icon(name)}</span>`;
const row = (name, title, note='', end='') => `<div class="row">${name?pict(name,true):''}<div class="rowtext"><b>${title}</b>${note?`<small>${note}</small>`:''}</div>${end?`<span class="end">${end}</span>`:''}</div>`;
const rows = (...list) => glass(list.join(''), 'rows');
const lead = (title, desc='', kicker='') => `<div class="lead">${kicker?`<span class="kicker">${kicker}</span>`:''}<h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div>`;
const title = (name, note='') => `<div class="sectionrow"><h2>${name}</h2>${note?`<span>${note}</span>`:''}</div>`;
const field = (label, value, symbol='down') => `<div class="field"><label>${label}</label><div class="value"><span>${value}</span>${icon(symbol)}</div></div>`;
const progress = value => `<div class="progress" style="--pct:${value}%"><span></span></div>`;
const stat = (num, label, kind) => glass(`<div class="number">${num}</div><div class="statlabel">${label}</div>`,kind);
const planNote = text => `<div class="note">${planned()}<div class="mt">${text}</div></div>`;
const photo = (tall=false) => `<div class="photo${tall?' tall':''}"><img src="assets/noodle-editorial.png" alt="示例菜品，青瓷碗里的牛肉面"><span class="pill photo-note">Illustrative image</span></div>`;
const back = `<span class="iconbtn back">${icon('back')}</span>`;
const nav = active => `<nav class="nav" aria-label="App navigation">${[['home','Home'],['tasks','Tasks'],['compass','Explore'],['person','Me']].map(([symbol,label]) => `<span class="tab${active===label?' active':''}">${icon(symbol)}${label}</span>`).join('')}</nav>`;
const status = `<div class="status"><span>9:41</span><span>${icon('wifi')}${icon('battery')}</span></div>`;
const checkRow = (checked, text, sub='') => `<div class="row"><span class="check ${checked?'yes':''}">${checked?icon('check'):''}</span><div class="rowtext"><b>${text}</b>${sub?`<small>${sub}</small>`:''}</div></div>`;
const onboarding = (step, name, desc, content, cta) => `<div class="stepstrip">${[1,2,3].map(n=>`<span class="${n<=step?'done':''}"></span>`).join('')}</div>${lead(name,desc,`Set up your plan · ${step} of 3`)}${content}<div class="bottom col">${btn(cta,'primary','arrow')}${btn('Skip for now','subtle')}<p class="fine">You can edit your answers later in Me.</p></div>`;
const sketch = `<div class="map" role="img" aria-label="示意路线图"><svg viewBox="0 0 348 171" aria-hidden="true"><defs><pattern id="blocks" width="30" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(-13)"><rect width="30" height="28" fill="#e5e9df"/><path d="M0 1h30M1 0v28" stroke="#fffdf5" stroke-width="3"/></pattern></defs><rect width="348" height="171" fill="url(#blocks)"/><path d="M226-12c-46 47-46 85 17 111 51 21 69 45 61 80" fill="none" stroke="#b9d9e2" stroke-width="25"/><path d="M54 130 109 106 133 111 160 80 189 74 224 49 277 43" fill="none" stroke="#fffdf3" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M54 130 109 106 133 111 160 80 189 74 224 49 277 43" fill="none" stroke="#397860" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/><circle cx="54" cy="130" r="6" fill="#37745e" stroke="white" stroke-width="2"/><circle cx="277" cy="43" r="10" fill="#1a5243" stroke="white" stroke-width="3"/><text x="16" y="22" font-size="10" font-family="Segoe UI" fill="#34554a">ILLUSTRATIVE ROUTE</text></svg></div>`;

const pages = [
  {id:'home', name:'首页 · 已生成计划', type:'jade', nav:'Home', orb:true, head:'main', group:0, body:
    `${lead('Good morning,<br>Alex.','Here’s what to prepare before you arrive.','Your arrival plan')}
    ${glass(`<i class="contours"></i><div class="kicker">Arrival in Beijing</div><div class="hero-number">18</div><div class="statlabel">Days until arrival</div>`,'hero jade')}
    ${glass(`${chips(pill('Next step','good'))}<h2>Confirm your enrollment</h2><p>Check your school’s registration instructions before preparing your documents.</p>${actions(btn('View steps','primary','arrow'),btn('See how to apply'))}`)}
    <div class="split">${glass('<div class="number">3 / 9</div><div class="statlabel">Eligible tasks done</div>'+progress(33),'lilac')}${stat('2','Need confirmation','amber')}</div>
    ${rows(row('key','Continue your housing task','1 of 3 steps checked',icon('right')))}`},
  {id:'language', name:'建档 1 · 语言', type:'lilac', group:1, body:onboarding(1,'Choose your<br>language.','Choose how ChinaMate displays menus and guidance.',
    `${glass(row('globe','English','English interface',icon('check')),'jade')}${rows(row('globe','简体中文','Simplified Chinese',icon('right')))}${glass(`<i class="contours"></i><div class="kicker">ChinaMate 华伴</div><h2>Your plan in three steps</h2><p>Language, your background, and where you’re headed.</p>`,'hero lilac')}`,'Continue')},
  {id:'origin', name:'建档 2 · 来源信息', type:'blue', group:1, body:onboarding(2,'Tell us a little<br>about you.','These details help us show the tasks that fit your situation.',
    glass(field('Nationality','Canada')+field('Where will you apply?','Canada')+field('Study stage','Undergraduate'), 'mist')+`<p class="fine">If an answer is uncertain, you can leave it blank and confirm it later.</p>`,'Continue')},
  {id:'arrival', name:'建档 3 · 目的地与日期', type:'jade', group:1, body:onboarding(3,'Where are you<br>headed?','Your arrival details shape the timing of your plan.',
    glass(field('Destination city','Beijing')+field('School','Example University')+field('Estimated arrival','December 24','calendar'),'jade')+`<div class="note">You can use an estimated date and update it when your itinerary is confirmed.</div>`,'Create my plan')},
  {id:'tasks', name:'任务列表', type:'lilac', nav:'Tasks', orb:true, head:'main', group:0, body:
    `${lead('My tasks','3 complete · 2 need confirmation','Before you arrive')}
    <div class="filter">${chips(pill('All','current'),pill('Confirm'),pill('To do'),pill('In progress'),pill('Done'))}</div>
    ${glass(`${chips(pill('In progress','good'))}${row('book','Confirm your enrollment','1 of 3 steps checked',icon('right'))}${actions(btn('View steps','primary'),btn('See how to apply'))}`,'jade')}
    ${glass(`${chips(pill('Needs confirmation','warn'))}${row('doc','Verify visa & entry rules','Confirm where you will apply',icon('right'))}`,'amber')}
    ${glass(row('key','Confirm accommodation','To do · check with your school',icon('right')),'lilac')}
    ${glass(row('train','Plan airport transport','To do · destination needed',icon('right')),'blue')}
    ${glass(row('check','Check your flight details','Completed',icon('right')),'mist')}`},
  {id:'task-detail', name:'任务详情 · 办理步骤', type:'jade', orb:true, group:2, body:
    `${lead('Confirm your<br>enrollment','Confirm how and when to register at your school.','Task details')}
    ${glass(`${chips(pill('In progress','good'),pill('School requirements'))}<div class="mt"><b>Why now?</b><p>Your school’s schedule affects the documents you prepare.</p></div>`,'jade')}
    ${title('Preparation checklist','1 of 3')}${rows(checkRow(true,'Find your admission letter'),checkRow(false,'Check registration dates'),checkRow(false,'Confirm documents & contact'))}
    ${rows(row('book','School source','Demo source · needs verification',icon('right')),row('spark','Help with this step','Ask with the task already attached',icon('right')))}
    ${actions(btn('See how to apply','primary','arrow'),btn('Mark complete'))}${planNote('Opening a real school portal is planned.')}`},
  {id:'assistant', name:'独立 AI 助手', type:'jade', group:3, body:
    `${lead('Ask ChinaMate','Ask about this step without repeating your details.','Assistant · Demo')}
    ${glass(row('book','Confirm your enrollment','Step: Check registration dates'),'jade')}
    <div class="chatbubble">Where do I find my registration date?</div>
    ${glass(`${chips(pill('Sample response'))}<h2>Start with your admission notice.</h2><p>Look for a registration or arrival section. If the date is unclear, ask your school’s international student office.</p><div class="mt">${pill('Community experience · example')}</div>`)}
    ${rows(row('doc','View sample sources','Read the context behind this answer',icon('right')))}
    ${planNote('Live AI and online retrieval are planned.')}
    <div class="bottom inputmock"><span>Ask a follow-up</span>${pict('plane',true)}</div>`},
  {id:'me', name:'我的', type:'lilac', nav:'Me', orb:true, head:'main', group:0, body:
    `${lead('Me','Your profile and preparation progress.')}
    ${glass(`${row('person','Alex Morgan','Beijing · Example University',icon('right'))}<div class="note mt">Arrival: December 24</div>`,'lilac')}
    <div class="split triple">${stat('3','Complete','jade')}${stat('2','To confirm','amber')}${stat('9','Eligible tasks','blue')}</div>
    ${title('Preferences')}${rows(row('globe','Language','English',icon('right')),row('bell','Reminders','In-app preferences',icon('right')),row('lock','Privacy & data','Local data controls',icon('right')))}
    ${rows(row('book','About ChinaMate','Demo edition',icon('right')))}`},
  {id:'profile', name:'个人资料', type:'blue', group:4, body:
    `${lead('Your profile','Edit the details used to personalize your plan.')}
    ${title('Your background')}${glass(field('Nationality','Canada')+field('Country of application','Canada')+field('Study stage','Undergraduate'),'mist')}
    ${title('Your arrival')}${glass(field('City','Beijing')+field('School','Example University')+field('Arrival date','December 24','calendar'),'blue')}
    <div class="note">Changes may update relevant tasks. Completed tasks remain in your history.</div><div class="bottom">${btn('Save changes','primary','check')}</div>`},
  {id:'settings', name:'设置与数据管理', type:'jade', group:4, body:
    `${lead('Settings','Manage language, reminders, and data.')}
    ${title('Language')}${rows(row('globe','Interface language','English',icon('right')),row('spark','Assistant language','English',icon('right')))}
    ${title('Reminders')}${rows(row('bell','In-app reminders','On','<span class="toggle"></span>'),row('clock','Quiet hours','10:00 PM – 8:00 AM',icon('right')))}
    ${title('Data & privacy')}${rows(row('lock','Delete local profile','Review what will be removed',icon('right')))}
    ${planNote('System notifications and cross-device sync are planned.')}`},
  {id:'notifications', name:'通知中心', type:'amber', group:4, body:
    `${lead('Notifications','Upcoming tasks and reminders.','2 unread')}
    ${chips(pill('All','current'),pill('Tasks'),pill('Schedule'),pill('Tips'))}
    ${title('Today','Mark all as read')}
    ${glass(row('book','Review enrollment steps','Your next recommended task','<i class="signal"></i>'),'jade')}
    ${glass(row('doc','Visa task needs information','Confirm your application location','<i class="signal"></i>'),'amber')}
    ${title('Earlier')}${rows(row('plane','Arrival date added','Yesterday',icon('right')),row('check','Flight details confirmed','Yesterday',icon('right')))}
    ${rows(row('bell','Reminder settings','Manage your preferences',icon('right')))}`},
  {id:'explore', name:'探索中国', type:'amber', nav:'Explore', orb:true, head:'main', group:0, body:
    `${lead('Explore China','Pick a situation you’d like to prepare for.')}
    ${chips(pill('All','current'),pill('Food'),pill('City life'),pill('Festivals'),pill('Chinese'))}
    ${photo()}
    ${glass(`<div class="kicker">Food & ordering</div><h2>Your first bowl of noodles</h2><p>Read a sample menu and learn how to order.</p>${actions(btn('See the menu','primary','arrow'))}`,'amber')}
    ${rows(row('train','From the airport to campus','Destination card & travel checklist',icon('right')),row('sound','Learn a Chinese phrase','Useful phrases by situation',icon('right')))}`},
  {id:'food', name:'探索详情 · 点餐场景', type:'amber', orb:true, group:3, body:
    `${lead('Your first bowl<br>of noodles','An illustrated example for ordering at a noodle shop.','Food & ordering')}${photo(true)}
    ${glass(`<div class="dishname">牛肉面 <span class="fine">Beef noodle soup</span></div><p class="fine mt">Sample menu item. Ask the restaurant about ingredients.</p>${chips(pill('One bowl','current'),pill('No spice'),pill('Ask a question'))}`,'amber')}
    ${glass('<div class="kicker">Show the server</div><div class="example">我要一碗牛肉面。</div><p>I’d like one bowl of beef noodles.</p>'+actions(btn('Learn to say it','primary','sound'),btn('Show phrase')))}
    ${planNote('Menu scanning, live translation and ordering are planned.')}`},
  {id:'evidence', name:'证据库', type:'blue', group:3, body:
    `${lead('Source library','See the type and scope of each source.')}
    ${chips(pill('All sources','current'),pill('Community'),pill('Official'))}
    ${glass(`${chips(pill('Community experience'),pill('Example'))}<h2>What students bring to registration</h2><p>An illustrative student account. Requirements vary by school.</p>${actions(btn('View local summary','primary'))}`,'lilac')}
    ${glass(`${chips(pill('School information','good'),pill('Needs verification','warn'))}<h2>International student office</h2><p>Check your own institution’s current registration instructions.</p>`,'blue')}
    ${planNote('Opening external sources and live retrieval are planned.')}`},
  {id:'chinese', name:'独立中文教学', type:'lilac', group:3, body:
    `${lead('Learn a phrase','Use this when ordering at the counter.','Food & ordering · Phrase 1 of 3')}
    ${glass(`<div class="han" lang="zh">我要一碗牛肉面。</div><p class="fine">Wǒ yào yì wǎn niúròu miàn.</p><h2>I’d like a bowl of beef noodles.</h2><div class="speak" aria-hidden="true">${[8,14,24,16,29,35,20,26,13,26,16,9,14].map(h=>`<i style="--h:${h}px"></i>`).join('')}</div>${actions(btn('Pronunciation preview','','sound'),btn('Read in parts'))}<p class="fine mt">Local recording pending.</p>`,'lilac')}
    ${rows(row('book','Break it down','我要 · I’d like / 一碗 · one bowl / 牛肉面 · beef noodles'))}
    ${actions(btn('Show phrase','primary'),btn('Copy','','copy'))}
    ${planNote('Online audio, recording, and speaking feedback are planned.')}
    <div class="bottom">${btn('Next phrase','','arrow')}</div>`},
  {id:'travel', name:'探索详情 · 出行与目的地', type:'blue', orb:true, group:3, body:
    `${lead('Airport to<br>campus','Prepare a destination card before you leave.','City travel')}
    ${sketch}
    ${glass(`${chips(pill('Example destination'))}${row('pin','Example University · East Gate','示例大学东门',icon('copy'))}<p>Confirm the actual gate and address with your school.</p>${actions(btn('Show Chinese card','primary'),btn('Copy name'))}`,'blue')}
    ${rows(row('train','Compare transport options','Metro, bus and taxi preparation',icon('right')),row('sound','Practise asking for directions','Learn a Chinese phrase',icon('right')))}
    ${planNote('Live location, maps and route navigation are planned.')}`},
  {id:'welcome', name:'首页 · 首次访问', type:'jade', nav:'Home', orb:true, head:'main', group:1, body:
    `${lead('Get ready<br>for China.','A plan for the forms, travel and first days ahead.')}
    ${glass(`<i class="contours"></i><div class="kicker">Your first steps</div><h2>Set up your arrival plan</h2><p>Tell us where you’re coming from and where you’re headed.</p>${actions(btn('Create my plan','','arrow'))}`,'hero forest')}
    ${title('What your plan covers')}${rows(row('book','Enrollment','Confirm your school’s instructions'),row('doc','Documents','See what to prepare and verify'),row('train','Arrival','Plan your route to campus'))}
    ${glass(row('compass','Explore everyday life','Try a scene before setting up your plan',icon('right')),'lilac')}`},
  {id:'handoff', name:'弹层 · 办理方式预览', type:'jade dim', group:2, body:
    `<div class="faded col">${lead('Confirm your enrollment','Check your school’s registration requirements.','Task details')}${glass(row('book','School registration','Example University'),'jade')}</div>
    <div class="sheet"><div class="grip"></div>${planned()}<h2 class="mt">School registration</h2><p>When connected, this action will open your school’s registration portal.</p><div class="mt">${rows(row('doc','Prepare first','Have your admission notice ready.'),row('book','Confirm the destination','Use the portal listed by your school.'))}</div>${actions(btn('Back to task','primary'),btn('View demo'))}</div>`},
  {id:'needs-confirmation', name:'任务详情 · 高风险待确认', type:'amber', orb:true, group:2, body:
    `${lead('Verify visa<br>& entry rules','Check which official guidance applies to you.','Task details')}
    ${glass(`${chips(pill('High risk','warn'),pill('Needs confirmation','warn'))}<h2>Where will you apply?</h2><p>We need your intended application location to identify the right source.</p>${actions(btn('Add application location','primary','arrow'))}`,'amber')}
    ${rows(row('doc','Official guidance','Needs verification'),row('book','Community experience','Background only, not official rules'))}
    ${planNote('Direct links to applicable services are planned.')}`},
  {id:'communication', name:'展示卡 · 给店员看', type:'jade', group:3, body:
    `${lead('Show this phrase','Display the Chinese phrase to the person helping you.','Food & ordering')}
    <div style="margin-top:38px">${glass(`<div class="han" lang="zh">我要一碗<br>牛肉面。</div><p class="fine mt">I’d like one bowl of beef noodles.</p>`,'jade hero')}</div>
    ${actions(btn('Copy phrase','primary','copy'),btn('Back to lesson'))}`},
  {id:'complete', name:'弹层 · 完成确认', type:'jade dim', group:2, body:
    `<div class="faded col">${lead('Confirm your enrollment','3 of 3 preparation steps checked.','Task details')}${rows(checkRow(true,'Find your admission letter'),checkRow(true,'Check registration dates'),checkRow(true,'Confirm documents & contact'))}</div>
    <div class="sheet"><div class="grip"></div>${pict('check')}<h2 class="mt">Mark this task complete?</h2><p>Confirm that you checked your registration date, required documents, and school contact.</p>${actions(btn('Mark complete','primary'),btn('Keep working'))}</div>`},
  {id:'offline', name:'异常状态 · 建档断网', type:'blue', group:1, body:
    `${lead('Your draft<br>is safe.','We couldn’t create your plan while you’re offline.','Set up your plan · 3 of 3')}
    ${glass(row('wifi','Connection interrupted','Reconnect, then try creating your plan again.'),'blue')}
    ${glass(field('Destination city','Beijing')+field('School','Example University')+field('Arrival date','December 24','calendar'),'mist')}
    <div class="bottom col">${btn('Try again','primary')}${btn('Back to your details','subtle')}</div>`},
];

const groups = ['主导航','首次使用与建档','办事与任务状态','探索、中文与 AI 助手','个人资料与通知'];
const phone = (page, solo=false) => `<section class="phone ${page.type}${page.nav?' hasnav':''}${page.orb?' hasorb':''}${solo?' phone--solo':''}" data-screen-label="${page.name}">${status}<div class="appbar"><div class="brand">${page.head==='main'?'':back}${logo}<span>ChinaMate</span></div>${page.head==='main'?`<div class="appactions"><span class="iconbtn">${icon('bell')}</span></div>`:'<span class="quiet">Demo</span>'}</div><div class="screen">${page.body}</div>${page.orb?`<div class="orb" aria-label="Ask ChinaMate">${icon('spark')}</div>`:''}${page.nav?nav(page.nav):''}</section>`;
const target = document.querySelector('#gallery');
const current = pages.find(page=>page.id===new URLSearchParams(location.search).get('screen'));
if(current){
  document.body.classList.add('solo');
  document.querySelector('.studio').hidden=true;
  document.querySelector('.studio').style.display='none';
  target.innerHTML=phone(current,true);
}else{
  target.innerHTML=`<section class="intro"><div><div class="edition">ChinaMate mobile UI · Design review</div><h1>Leave for China<br>with a plan.</h1><p class="deck">华伴高保真视觉稿。淡彩磨砂玻璃承载来华准备、生活探索与独立助手，依据页面冻结稿 v0.4 绘制。</p></div><div><div class="edition">材质与状态色</div><div class="swatches" aria-label="瓷白、青玉、淡紫、雾蓝、暖琥珀"><i style="--sample:#f3f5f0"></i><i style="--sample:#16483e"></i><i style="--sample:#d6d0f3"></i><i style="--sample:#c8d9f1"></i><i style="--sample:#f2dbb2"></i></div></div></section>${groups.map((group,i)=>`<section class="collection" ${i===0?'id="overview"':''}><div class="sectiontitle"><h2>${group}</h2><span>${pages.filter(page=>page.group===i).length} 个画面</span></div><div class="artboards">${pages.filter(page=>page.group===i).map(page=>`<figure class="art" id="${page.id}"><div class="mat">${phone(page)}</div><figcaption><span>${String(pages.indexOf(page)+1).padStart(2,'0')}</span>${page.name}<a href="?screen=${page.id}">查看单页 ↗</a></figcaption></figure>`).join('')}</div></section>`).join('')}<div class="canvasfoot"><b>视觉评审稿 · ${pages.length} 个画面</b><br>界面采用英文主版，展板用中文标注页面。人物、日期、学校和进度为演示数据。标有 Planned 的位置用于评审未来外接能力。</div>`;
}

if (!current) {
  const mainArtboards = document.querySelector('#overview .artboards');
  mainArtboards.insertBefore(document.querySelector('#explore'), document.querySelector('#me'));
}
