'use strict';
function lunar10(d){
 let text='';
 try{
 const fmt=new Intl.DateTimeFormat('zh-CN-u-ca-chinese',{month:'long',day:'numeric'});
 if(fmt.resolvedOptions().calendar==='chinese'){
 const parts=fmt.formatToParts(d),n=Number(parts.find(x=>x.type==='day').value),num='十一二三四五六七八九';
 if(n>=1&&n<=30)text='农历 '+parts.find(x=>x.type==='month').value+(n===20?'二十':n===30?'三十':(n<=10?'初':n<20?'十':'廿')+num[n%10])+'　'
 }
 }catch{}
 return text+'节气 '+solar94(+d).term
}
const pop10=document.createElement('dialog');pop10.className='folio10 small10 d10';document.body.append(pop10);
function popup10(title,html){
 pop10.innerHTML=`<div class="bar10"><h2 style="flex:1">${E(title)}</h2><button onclick="pop10.close()">关闭</button></div>${html}`;if(!pop10.open)pop10.showModal();pop10.scrollTop=0
}
const names10={desk:'私人书桌',salon:'共读日历'};
navs.splice(2,0,['desk',names10.desk,'M5 4h14v16H5z M8 9h8 M8 13h5'],['salon',names10.salon,'M3 6h18v15H3z M3 11h18 M8 3v5 M16 3v5']);
navs.splice(4,0,['memory','思想花园','M12 22V10 M12 16 Q1 18 3 7 Q14 7 12 16 M12 10 Q10 1 21 3 Q22 11 12 10'],['den','私人房间','M3 10L12 3l9 7v10H4V10 M10 20V14h4v6']);
Object.assign(morePages,{desk:desk10,salon:salon10,memory:memory10,den:privateRoom10});
function goto10(id){pop10.close();go(id)}
function all10(){
 popup10('书房导航',`<small id="linkStatus10">${E($("cloudBadge").textContent)}</small><div class="grid10">${navs.map(([id,n])=>`<button onclick="goto10('${id}')">${E(n)}</button>`).join('')}<button onclick="pop10.close();editPresence()">在线状态</button><button onclick="settings10()">个人偏好</button><button onclick="radio10.show()">窗边电台</button></div>`)
}
function hush10(p=preference()){if(page==='silence'&&!p.still12?.alerts)return true;
 const h=new Date().getHours(),from=+p.hushFrom,to=+p.hushTo;
 return !!p.silent10||!!(p.hushOn&&from!==to&&(from<to?h>=from&&h<to:h>=from||h<to))
}
function settings10(){
 const p=preference();
 popup10('个人偏好',`<button onclick="pop10.close();personalStyle()">选择六套主题与纹理</button><form id="pref10">
 <label>正文字体<select name="font">${opt10(['系统','宋体','圆体','等宽'],p.font)}</select></label>
 <label>正文字号<input name="size" type="range" min="14" max="22" value="${p.size||16}"></label>
 <label>行间距<input name="height" type="range" min="1.4" max="2.5" step=".1" value="${p.height||1.8}"></label>
 <label>个性问候<input name="hello" maxlength="25" value="${E(p.hello)}"></label>
 ${Object.entries({low10:'关闭动画与特效',autoBreak:'番茄钟结束自动开始休息',silent10:'关闭计时提示音',noLog:'不记录新专注时长与奖励',noCoins:'不领取新专注奖励',night10:'跟随系统深色模式',hideStats:'折叠首页统计',remember10:'记住上次栏目'}).map(([k,n])=>`<label><input type="checkbox" name="${k}" ${(p[k]??['remember10','hideStats'].includes(k))?'checked':''}> ${n}</label>`).join('')}
 <label><input type="checkbox" name="notifyFriend" ${p.notifyFriend?'checked':''}> 好友上线时在页面内提醒</label>
 <label><input type="checkbox" name="hushOn" ${p.hushOn?'checked':''}> 定时免打扰（当地整点）</label>
 <div class="bar10"><label>开始时刻<select name="hushFrom">${opt10(Array.from({length:24},(_,i)=>String(i)),p.hushFrom??'22')}</select></label><label>恢复时刻<select name="hushTo">${opt10(Array.from({length:24},(_,i)=>String(i)),p.hushTo??'8')}</select></label></div>
 <details><summary>精简侧栏</summary>${navs.filter(([id])=>!['home','settings'].includes(id)).map(([id,n])=>`<label><input type="checkbox" name="hide" value="${id}" ${p.omit?.includes(id)?'checked':''}> 隐藏${E(n)}</label>`).join('')}</details>
 <button class="btn">保存偏好</button></form>`);
 $('pref10').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),o={omit:f.getAll('hide')};for(const el of e.target.elements)if(el.name&&el.name!=='hide')o[el.name]=el.type==='checkbox'?el.checked:el.value;savePref(o);pop10.close();render()}
}
function find10(){
 popup10('搜索书房','<input id="q10" type="search" placeholder="书籍、笔记、作品、档案、讨论与最近聊天" oninput="results10(this.value)"><div id="hits10"></div>');$('q10').focus();results10('')
}
let hits10=[];
function results10(q){
 hits10=[];const html=[];
 function add(k,a,t,f){if(!match10({...a,title:t},q))return;hits10.push(f);html.push(`<button onclick="pop10.close();hits10[${hits10.length-1}]()">${E(k)} · ${E(String(t||'未命名').slice(0,70))}</button>`)}
 for(const [id,n] of navs)add('前往',{},n,()=>go(id));
 for(const a of live10())add(a.type,a,a.title,()=>edit10(a.id));
 for(const b of state.books)add('书',b,b.title,()=>detail(b.id));
 for(const n of state.notes)add('笔记',{body:n.content},n.title||n.content,()=>openNote(n.id));
 for(const m of state.meetings)add('会议',{body:m.topics+m.record},m.title,()=>openMeeting(m.id));
 for(const w of works)add('作品',{body:JSON.stringify(w.body)},w.title,()=>editWork(w.id));
 for(const x of chatRows)add('聊天',x,x.body,()=>go('focus'));
 $('hits10').innerHTML=html.join('')||'<p>没有匹配的记录</p>'
}
function inbox10(){
 popup10('消息与待办',(identity?'<button onclick="mail10()">私信</button> ':'')+'<button onclick="goto10(\'focus\')">进入实时聊天室</button> <button onclick="goto10(\'social7\')">打开信箱</button><h3>最近聊天</h3>'+chatRows.slice(-8).reverse().map(x=>'<p>'+E(member(x.sender))+'　'+E(x.body)+'</p>').join('')+'<h3>接下来的预约</h3>'+state.meetings.filter(x=>x.date>=today()).map(m=>'<p>'+E(m.date)+'　'+E(m.title)+'</p>').join('')+live10().filter(a=>a.type==='问题'&&!a.done).map(link10).join(''))
}
const base10=render;let seen10='';
render=function(){
 const key=vault10.who(),p=preference();
 if(seen10!==key){
 seen10=key;pop10.close();if(editor10.open)editor10.close();query10=kind10='';last10=null;hits10=[];
 if(key&&p.remember10!==false&&navs.some(n=>n[0]===p.last10))page=p.last10;else page=key?'meetings':'home'
 }
 if(key&&p.last10!==page)savePref({last10:page});
 base10();vault10.load();radio10.reset();
 const body=document.body;body.dataset.page=page;
 if(key&&$('cloudBadge')&&$('linkStatus10'))put95('linkStatus10',$('cloudBadge').textContent);
 for(const [k,b] of Object.entries({still10:p.low10,night10:p.night10,quiet10:false,compact10:p.hideStats!==false}))body.classList.toggle(k,!!b);
 body.style.setProperty('--size10',(Number(p.size)||16)+'px');body.style.setProperty('--line10',Number(p.height)||1.8);body.style.setProperty('--font10',({'宋体':'Georgia,Songti SC,serif','圆体':'ui-rounded,sans-serif','等宽':'monospace'})[p.font]||'system-ui,sans-serif');
 for(const [i,b] of Array.from($('nav').children).entries())if(p.omit?.includes(navs[i]?.[0]))b.style.display='none';
 for(const b of document.querySelectorAll('#dock10 button'))b.classList.toggle('sel10',b.dataset.key===page);
 if(page==="room7")$("view").insertAdjacentHTML("afterbegin",'<button class="btn" onclick="go(&quot;loft&quot;)">进入互动阁楼</button>');if(page==='room7')$('view').insertAdjacentHTML('afterbegin','<div class="bar10 d10"><button onclick="decor10()">装修历史</button></div>');
 if(page==='settings')$('view').insertAdjacentHTML('afterbegin','<div class="bar10 d10"><button onclick="settings10()">个人偏好</button><button onclick="all10()">全部栏目</button></div>');
 if(page==='writing')$('view').insertAdjacentHTML('afterbegin','<div class="bar10 d10"><button onclick="create10(\'小说\')">新建私人离线稿</button><button onclick="go(\'desk\')">查看私人档案</button></div>');
 tick10()
};
document.querySelector('.topbar').insertAdjacentHTML('afterend',`<div class="bar10 d10" id="bar10"><button onclick="find10()">⌕ 搜索</button><button onclick="inbox10()">信箱</button><button onclick="settings10()">偏好</button><button onclick="create10('灵感')">＋ 灵感</button><button onclick="all10()">全部</button></div>`);
document.querySelector('.layout').insertAdjacentHTML('beforeend',`<nav id="dock10" aria-label="快捷导航">${[['home','首页'],['books','书架'],['focus','专注'],['desk','书桌']].map(([k,n])=>`<button data-key="${k}" onclick="go('${k}')">${n}</button>`).join('')}<button onclick="all10()">更多</button></nav><button id="disc10" aria-label="窗边电台" onclick="radio10.show()">♫</button>`);
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='k'&&vault10.who()&&!document.querySelector('dialog[open]')){e.preventDefault();find10()}});
if(!site93){
 $('loginSubmit').disabled=true;
 $('loginForm').insertAdjacentHTML('afterend','<p>等待管理员配置独立测试项目，登录和注册暂未开放。</p>');
}
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').then(r=>{r.onupdatefound=()=>{const sw=r.installing;sw.onstatechange=()=>{if(sw.state==='installed'&&navigator.serviceWorker.controller)toast('有新版本，保存后关闭所有书房标签再打开')}}}).catch(()=>toast('离线缓存不可用'));
let mailTicket10=0;
function mail10(){
 const people=state.members.filter(m=>m.id!==identity);
 if(!identity||!people.length)return toast('还没有其他账号');
 popup10('私信 · 仅双方可见',`<select id="peer10" aria-label="收件人" onchange="if($('dm10').value){this.value=this.dataset.previous;alert('请先处理当前草稿')}else{this.dataset.previous=this.value;$('letters10').replaceChildren();delete $('letters10').dataset.last;loadMail10()}">${people.map(m=>`<option value="${E(m.id)}">${E(m.name)} · ${E(m.id.slice(-6))}</option>`).join('')}</select><div id="letters10" role="log" style="overflow:auto;max-height:40dvh"></div><form onsubmit="sendMail10(event)"><textarea maxlength="3000" required aria-label="私信正文" id="dm10"></textarea><button class="btn">发送私信</button></form><small id="dmStatus">载入中</small>`);
 $('peer10').dataset.previous=$('peer10').value;loadMail10()
}
async function loadMail10(){
 if(!identity||!pop10.open||!$('peer10'))return;
 const peer=$('peer10').value,n=++mailTicket10;
 if(!/^[a-zA-Z0-9_-]+$/.test(peer))return;
 const {data,error}=await client.from('hermit_mail').select('*').or('sender.eq.'+peer+',recipient.eq.'+peer).order('sent',{ascending:false}).limit(70);
 if(n!==mailTicket10||!$('peer10')||peer!==$('peer10').value)return;
 if(error){put95('dmStatus','私信未同步，请检查网络及迁移');return}
 const box=$('letters10'),s=data.reverse().map(m=>`<p><small>${E(member(m.sender))} · ${E(new Date(m.sent).toLocaleString())}</small><br>${E(m.body)} ${m.sender===identity?`<button onclick="recall10('${m.id}')">撤回</button>`:''}</p>`).join('');
 if(box.dataset.last!==s){box.dataset.last=s;box.innerHTML=s||'还没有私信';box.scrollTop=box.scrollHeight}put95('dmStatus','最近 70 条 · 每 5 秒刷新')
}
async function sendMail10(e){
 e.preventDefault();const t=$('dm10'),recipient=$('peer10').value,body=t.value.trim();if(!body||t.disabled)return;t.disabled=true;
 try{const {error}=await client.from('hermit_mail').insert({recipient,body});if(error)throw error;t.value='';loadMail10()}catch{alert('私信未送达，原文已保留')}finally{t.disabled=false}
}
async function recall10(id){if(!confirm('撤回本条私信？'))return;const {error}=await client.from('hermit_mail').delete().eq('id',id);if(error)alert('撤回失败');else loadMail10()}
setInterval(()=>{if(!document.hidden&&navigator.onLine)loadMail10()},5000)
