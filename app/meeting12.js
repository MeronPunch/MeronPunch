'use strict';
const meeting12=(()=>{
 let picked='',scope='',key='',drafts=new Map();
 const all=()=>state.meetings.filter(x=>!x.demo&&/^[a-zA-Z0-9_-]+$/.test(x.id));
 const running=()=>all().find(m=>m.start12>0);
 const order=()=>[...all()].sort((a,b)=>String(a.date||'9999').localeCompare(String(b.date||'9999')));
 function current(){
  const list=order();
  return list.find(m=>m.id===picked)||running()||list.find(m=>m.status!=='已完成'&&m.date>=today())||list.find(m=>m.status!=='已完成')||list.at(-1)
 }
 function choose(id){picked=id;render()}
 function elapsed(m){return Math.max(0,(+m.spent12||0)+(m.start12?Math.max(0,Date.now()-m.start12):0))}
 function clock(ms){const s=Math.floor(ms/1000);return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':')}
 function tick(){if(page==='meetings'&&$('spent12')&&current())$('spent12').textContent=clock(elapsed(current()))}
 setInterval(tick,1000);
 function control(action){
  const m=current(),r=running();if(!m)return;
  if(action==='start'){
   if(r)return alert('请先暂停正在进行的读书会');
   m.start12=Date.now();m.status='进行中';m.host12=state.active
  }else{
   if(action==='end'&&!confirm('结束本期并保留时长、讨论与纪要？'))return;
   m.spent12=elapsed(m);m.start12=0;m.status=action==='end'?'已完成':'已暂停'
  }
  picked=m.id;save();if(action==='start')$('live13')?.scrollIntoView({block:'center'})
 }
 function minutes(){
  const m=current(),id=m.id,prior=m.record||'';
  openModal('共同纪要 · '+m.title,area('record','保留共识、不同意见和未决问题',prior,11),d=>{
   const latest=all().find(a=>a.id===id);if(!latest||latest.record!==prior){alert('纪要已被更新，请复制当前内容后重开');return false}
   if(prior&&prior!==d.get('record'))latest.versions12=[{time:Date.now(),text:prior},...(latest.versions12||[])].slice(0,10);
   latest.record=d.get('record')
  })
 }
 function note(){
  const m=current();if(!vault10.isReady())return toast('私人书桌正在载入');
  const a=live10().find(a=>a.meeting12===m.id);
  if(a)edit10(a.id);else create10('精读',{title:'读书会 · '+m.title,meeting12:m.id,body:''})
 }
 function pdf(format="print"){
  const m=current();document12(format,m.title,[m.date,bookTitle(m.book),'讨论时长 '+clock(elapsed(m)),m.topics,'会议纪要',m.record])
 }
 function view(){
  if(scope!==vault10.who()){scope=vault10.who();picked=key='';drafts.clear()}
  const m=current(),list=order().reverse();
  return `<section class="panel d10 conference12">
  <div class="bar10"><h2>读书会</h2><button onclick="openMeeting()">＋ 新一期</button><button onclick="go('salon')">日历</button><button onclick="go('draw')">共读书单</button></div>
  ${m?`<select aria-label="选择期次" onchange="meeting12.choose(this.value)">${list.map(a=>`<option value="${a.id}" ${m.id===a.id?'selected':''}>${E(a.date||'待定')} · ${E(a.title)} · ${E(a.status)}</option>`).join('')}</select>
  ${running()&&running()!==m?'<button onclick="meeting12.live()">回到正在进行的读书会</button>':''}
  <div class="scene13"><small>当地时间　<time id="now13"></time>　·　${E(m.status)}</small><h2>${E(m.title)}</h2>
  ${m.book?`<button onclick="detail('${E(m.book)}')">${E(bookTitle(m.book))}</button>`:''}
  <p>${E(m.topics||'可在编辑中添加本期要讨论的问题。')}</p><div class="bar10"><span>会议时长</span><strong id="spent12">${clock(elapsed(m))}</strong>
  ${m.start12?'<button onclick="meeting12.control(&quot;pause&quot;)">暂停</button>':`<button onclick="meeting12.control('start')">${m.spent12||m.status==='已完成'?'继续会议':'开始会议'}</button>`}
  ${m.status==='已完成'?'':'<button onclick="meeting12.control(&quot;end&quot;)">结束</button>'}
  <button onclick="openMeeting('${m.id}')">编辑</button></div></div>
  </section><div id="live13">
  <div class="strip13"><b>${E(m.title)}</b><time id="local13"></time><strong id="duration13"></strong><button onclick="room13.expand()" id="expand13">全屏</button></div>
  <div class="split12"><div class="left13">${chatSection().replace('实时聊天室','本期讨论').replace('maxlength="2000"','maxlength="1800"').replace('和朋友说点什么…','发到本期讨论…').replace('>语音<','>双人语音<')}</div>
  <input type="range" id="divider13" min="32" max="68" aria-label="上下分屏比例" oninput="room13.resize(this.value)"><section class="panel d10 right13"><div class="bar10"><h3>共同纪要</h3><button onclick="meeting12.note()">我的私人笔记</button></div>
  <div id="log13" aria-live="polite"></div>
  <div class="write13"><textarea id="memo13" rows="2" maxlength="1700" aria-label="共同纪要新段落" placeholder="一起记下观点、分歧或待议问题…"></textarea><button onclick="room13.add()">写入</button></div>
  </section></div><section class="panel d10">  <details open><summary>整理稿</summary><p class="record12">${E(m.record||'')}</p>
  <div class="bar10"><button onclick="meeting12.minutes()">编辑整理稿</button><button onclick="meeting12.pdf('word')">下载 Word</button><button onclick="meeting12.pdf('pdf')">下载 PDF</button><button onclick="meeting12.pdf()">打印</button></div>
  ${(m.versions12||[]).map(a=>`<details><summary>${E(new Date(a.time).toLocaleString())} 旧稿</summary><p class="record12">${E(a.text)}</p></details>`).join('')}</details></section>
  <section class="panel d10 bar10"><strong>本期会议记录</strong><small>书房成员可见 · 含文字聊天、纪要与整理稿，不录音</small><button onclick="room13.exportAll('word')">完整 Word</button><button onclick="room13.exportAll('pdf')">完整 PDF</button></section></div>`:
  '<div class="topic12"><h2>本期主题待定</h2><p>创建第一期，选一本书，写下想一起讨论的问题。</p><button onclick="openMeeting()">创建读书会</button></div></section>'}
  <details class="panel d10"><summary>历期记录与管理 · ${list.length} 期</summary>${meetingsPage()}</details>`
 }
 const tag=()=>page==='meetings'&&current()?'〔会·'+current().id+'〕':'';
 const prefix=s=>s.match(/^〔会·[a-zA-Z0-9_-]+〕/)?.[0]||'';
 function before(){
  if($('chatInput')&&scope===vault10.who())drafts.set(key,$('chatInput').value)
 }
 function after(){
  const k=tag();
  if(k!==key){key=k;limit11=100;if(identity)loadChat();filter11='';quote11=null;chatDraft=drafts.get(k)||'';if($('chatInput'))$('chatInput').value=chatDraft}
  if($('chatInput'))updateChat()
 }
 return {current,choose,control,minutes,note,pdf,view,tag,prefix,before,after,live:()=>choose(running().id),text:s=>s.slice(prefix(s).length),created:id=>{picked=id},forget:()=>{drafts.clear();scope=key=picked=''}}
})();
morePages.meetings=meeting12.view;
