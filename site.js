const $ = s => document.querySelector(s);
let zh = new URLSearchParams(location.search).get('lang') === 'zh';
const t = (en,cn) => zh ? cn : en;
const paths = {
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M3 12h18"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  file:'<path d="M6 2h8l5 5v15H5V2zM14 2v6h5M9 12h6m-6 4h6"/>',
  menu:'<path d="M2 5h20M2 12h20M2 19h20"/>',
  link:'<path d="m9 15 6-6M10 7l3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 0 1-7-7l3-3"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>'
};
const icon = id => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg>';
const email = 'lantianxu@stu.xmu.edu.cn';
const mail = () => `<a class="mail" href="mailto:${email}">${icon('mail')}${email}</a>`;
const cv = () => `<a href="Tianxu-Lan-CV.pdf" class="cv" target="_blank" rel="noopener">${icon('file')}${t('Curriculum Vitae','英文简历')}</a>`;
const roles = {'First author':'第一作者','Second author':'第二作者','Corresponding author':'通讯作者'};
const topics = () => [t('Energy transition','能源转型'), t('Risk management','风险管理'),t('Supply chains','供应链'),t('Power systems','电力系统')];
const projects = [
['Energy industry upgrading, pollution control and economic growth under carbon neutrality','碳中和框架下的能源产业升级、环境污染治理与经济高质量发展','National Natural Science Foundation of China · Key Program','国家自然科学基金重点项目'],
['Measuring and monitoring the long-term effects of China’s carbon targets on productivity','“双碳”目标对生产率的中长期影响测度与动态监测','Ministry of Education · Major Research Project in Philosophy and Social Sciences','教育部哲学社会科学研究重大课题攻关项目'],
['Forecasting the effects of AI development on the low-carbon energy transition and optimizing transition pathways','人工智能发展对能源低碳转型的中长期影响预测及其路径优化研究','National Natural Science Foundation of China · General Program','国家自然科学基金面上项目'],
['China Energy Development Report, 2021–2024','《中国能源发展报告》2021—2024 年','Ministry of Education · Xiamen University Press','教育部哲学社会科学研究（发展）报告资助项目 · 厦门大学出版社'],
['Electricity economics at China Three Gorges Corporation under China’s carbon targets','双碳目标下三峡集团电能经济体系及关键问题研究','China Three Gorges Corporation','中国长江三峡集团'],
['Power system cost allocation and market design under green certificate and carbon trading','计及绿证交易和碳交易发展的电力系统成本疏导和市场机制研究','Economic and Technological Research Institute, State Grid Fujian Electric Power','国网福建省电力有限公司经济技术研究院'],
['Policies for reliable low-carbon electricity supply under China’s carbon targets','“双碳”目标下电力低碳保供策略与政策研究','Natural Resources Defense Council','自然资源保护协会'],
['Green transition pathways for power producers under low-carbon supply requirements','低碳保供下发电企业的绿色转型——目标与路径选择','Natural Resources Defense Council','自然资源保护协会'],
['Changes in global oil markets and implications for China’s energy market','全球石油市场格局变化及对中国能源市场的影响','CNPC National High-End Think Tank Research Center','中国石油集团国家高端智库研究中心']
];
const honors = [
['Nanqiang Doctoral Excellence Program','厦门大学“南强优博”计划',''],
['Outstanding Merit Student','厦门大学优秀三好学生','2025'],
['Merit Student','厦门大学三好学生','2024, 2026'],
['Cao Dewang Scholarship','厦门大学曹德旺奖学金','2025'],
['Mindu Tan Kah Kee Foundation and Xiamen International Bank Scholarship','厦门大学闽都陈嘉庚公益基金会·厦门国际银行奖学金','2024']
];
const activities = [
['Presenter, 15th Annual Conference on Energy Economics and Management in China','第十五届中国能源经济与管理学术年会，汇报'],
['Organizer, World Economic Forum Global Energy Community China Meeting, 2023','达沃斯世界经济论坛 2023 年全球能源社区中国会议，组织'],
['Organizer, Workshop on Low-Carbon Power Supply and China’s Carbon Targets','双碳目标下电力低碳保供策略与政策研讨会，组织']
];
function publication(p,i) {
  const url='https://doi.org/'+p.doi;
  const link=s=>`<a href="${url}" target="_blank" rel="noopener">${s}</a>`;
  return `<article class="publication">
    ${i===undefined?'':'<div aria-hidden="true" class="plate plate'+i+'"></div>'}
    <div><h3 lang="en">${p.doi?link(p.title):p.title}</h3>
    <div class="authors">${p.authors.replace('Tianxu Lan','<strong>Tianxu Lan</strong>')}</div>
    <div class="meta"><em>${p.journal}</em> <span>·</span> ${p.ref.replace('Accepted',t('Accepted','已接收'))}</div></div>
    ${p.doi?'<div class="doi">'+link(icon('link')+'DOI')+'</div>':''}</article>`;
}
function home(){
 return `<section class="hero">
  <img class="coast" src="coast.webp" alt="" width="1774" height="887" fetchpriority="high">
  <div class="wrap"><div class="intro">
   <h1>${t('Tianxu Lan','兰天旭')} <span>${t('兰天旭','Tianxu Lan')}</span></h1>
   <div class="role">${t('Ph.D. Candidate, Xiamen University','厦门大学技术经济及管理专业博士研究生')}</div>
   <p>${t('I study energy transition, risk management, and supply chains. My research examines how energy prices and policy changes shape firms’ investment decisions and sourcing strategies.','我的研究方向为能源转型、风险管理与供应链，关注能源价格波动和政策变化如何影响企业投资决策与采购策略。')}</p>
   <div class="actions">${cv()}${mail()}</div>
  </div></div></section>
  <section class="wrap selected">
    <div class="heading"><h2>${t('Selected Publications','代表性论文')}</h2><a href="#publications">${t('View all publications','全部论文')}</a></div>
    ${[0,1,4].map((n,i)=>publication(publications[n],i)).join('')}
  </section>`;
}
const statuses = {
  'Reject & Resubmit':'拒稿后可重投',
  'Minor Revision':'小修',
  'Major Revision':'大修',
  'Under Review':'在审'
};
function reviewStatus(p, chinese=zh){
 const status = chinese ? statuses[p.status] : p.status;
 if(!p.round) return status;
 const round = ['零','一','二','三','四','五'][p.round] || p.round;
 return chinese ? status+'（'+round+'审）' : status+' (Round '+p.round+')';
}
function workingPaper(p){
 return `<article class="working-paper">
   <h3 lang="en">${p.title}</h3>
   <div class="meta submission"><em lang="en">${p.journal}</em><strong>${reviewStatus(p)}</strong></div>
   <div class="meta">${topics()[p.topic]} <span>·</span> ${t(p.role,roles[p.role])}</div>
 </article>`;
}
function library(working){
 const labels = working ? topics() : [t('Published','已发表'),t('Accepted','已接收')];
 const list = working ? papers : publications;
 $('#page').innerHTML=`<section class="wrap inner"><h1>${working?t('Working Papers','工作论文'):t('Publications','学术论文')}</h1>
 <div class="tools"><div class="filters">${[t('All','全部'),...labels].map((s,i)=>`<button data-idx="${i-1}" aria-pressed="${!i}">${s}</button>`).join('')}</div>
 <label>${icon('search')}<input type="search" placeholder="${t('Search papers','搜索论文')}" aria-label="${t('Search papers','搜索论文')}"></label></div>
 <div id="results" aria-live="polite"></div></section>`;
 let filter=-1;
 function show(){
  const query=$('input').value.trim().toLowerCase();
  const results=list.filter(a=>(filter<0 || filter===(working?a.topic:+!a.doi)) && [...Object.values(a),working?[topics()[a.topic],roles[a.role],reviewStatus(a,true),reviewStatus(a,false)].join(' '):a.doi?'已发表':'已接收'].join(' ').toLowerCase().includes(query));
  $('#results').innerHTML=results.map(p=>working?workingPaper(p):publication(p)).join('') || '<p>'+t('No matches. Try a different title or filter.','未找到匹配的论文，请更换关键词或筛选条件。')+'</p>';
 }
 $('.filters').onclick=e=>{
  if(!e.target.matches('button')) return;
  filter=Number(e.target.dataset.idx);
  for(const b of $('.filters').children)b.setAttribute('aria-pressed',b===e.target);
  show();
 };
 $('input').oninput=show;
 show();
}
function projectPage(){
 const rows=arr=>arr.map(([a,b,c,d])=>`<article><h3>${t(a,b)}</h3><div class="meta">${t(c,d)}</div></article>`).join('');
 return `<section class="wrap inner"><h1>${t('Projects','参与课题')}</h1>
 <h2>${t('Research projects · Contributor','科研项目')}</h2>${rows(projects.slice(0,4))}
 <h2>${t('Consulting projects · Contributor','咨询项目')}</h2>${rows(projects.slice(4))}</section>`;
}
function about(){
 const lines=arr=>arr.map(([a,b,c])=>`<div class="line"><span>${t(a,b)}</span><small>${c||''}</small></div>`).join('');
 return `<section class="wrap inner"><div class="bio"><img src="portrait.jpg" width="134" height="191" alt="${t('Tianxu Lan','兰天旭')}"><div><h1>${t('About me','个人简介')}</h1>
 <p>${t('I am a Ph.D. candidate in Technology Economics and Management at the China Institute for Studies in Energy Policy, Xiamen University. My advisor is Professor Boqiang Lin.','我是兰天旭，厦门大学中国能源政策研究院技术经济及管理专业博士研究生，导师为林伯强教授。')}</p>
 <div class="actions">${cv()}${mail()}</div></div></div>
 <h2>${t('Education','教育经历')}</h2>
 ${lines([['Ph.D. studies in Technology Economics and Management, Xiamen University','厦门大学 · 技术经济及管理，博士阶段（硕博连读）',t('2023 – Present','2023 至今')],['Master’s studies in Technology Economics and Management, Xiamen University','厦门大学 · 技术经济及管理，硕士阶段（硕博连读）','2021 – 2023'],['Undergraduate studies in Accounting, Xiamen University','厦门大学 · 会计学，本科','2017 – 2021']])}
 <h2>${t('Honors and awards at Xiamen University','荣誉与奖励')}</h2>${lines(honors)}
 <h2>${t('Academic activities','学术活动')}</h2>${lines(activities)}</section>`;
}
const nav=$('#nav'),menu=$('#menu');
function toggle(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
}
function render(){
 const routes={home:t('Home','首页'),publications:t('Publications','学术论文'),working:t('Working Papers','工作论文'),projects:t('Projects','参与课题'),about:t('About','个人简介')};
 const key=location.hash.slice(1),route=Object.hasOwn(routes,key)?key:'home';
 document.documentElement.lang=t('en','zh-CN');
 document.title=(route==='home'?'':routes[route]+' | ')+t('Tianxu Lan 兰天旭 | Xiamen University','兰天旭 Tianxu Lan | 厦门大学');
 nav.innerHTML=Object.entries(routes).map(([k,v])=>`<a href="#${k}" ${route===k?'aria-current="page"':''}>${v}</a>`).join('');
 $('#language').innerHTML=icon('globe')+t('中文','EN');
 menu.innerHTML=icon('menu');
 menu.setAttribute('aria-label',t('Menu','导航'));
 toggle(false);
 if(route==='publications'||route==='working')library(route==='working');
 else $('#page').innerHTML=({home,projects:projectPage,about})[route]();
 $('footer .wrap').innerHTML=`<span>© 2026 ${t('Tianxu Lan · Xiamen University','兰天旭 · 厦门大学')}</span>${mail()}`;
 window.scrollTo(0,0);
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
$('#language').onclick=()=>{
 zh=!zh;
 try{history.replaceState(null,'',location.pathname+'?lang='+t('en','zh')+location.hash)}catch{}
 render();
};
window.onhashchange=()=>{render();$('#page').focus({preventScroll:true})};
render();

