'use strict';
const journal12=(()=>{
 const kinds=['共读','讨论','写作','聚会','纪念日','其他'],pad=n=>String(n).padStart(2,'0');
 let chosen=today(),current='',filter='',owner='';
 function ensure(){if(owner!==state.active){chosen=today();current=filter='';owner=state.active}}
 function data(k){return (Array.isArray(state[k])?state[k]:[]).filter(x=>x&&/^[a-zA-Z0-9_-]+$/.test(x.id)&&typeof x.title==='string')}
 function dateKey(d){return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')}
 function jump(n){const d=new Date(chosen+'T12:00:00');d.setDate(1);d.setMonth(d.getMonth()+n);if(d.getFullYear()>9999||d.getFullYear()<1000)return;pick(dateKey(d))}
 function pick(s){chosen=s;render()}
 function local(e){
  if(!e.instant)return {...e,time:''};
  const d=new Date(e.instant);
  return {...e,date:dateKey(d),time:pad(d.getHours())+':'+pad(d.getMinutes())}
 }
 function events(){
  const meetings=state.meetings.map(x=>({...x,kind:0,meeting:true,time:''}));
  return [...meetings,...data('events12').map(x=>({...local(x),meeting:false}))].filter(x=>filter===''||+filter===x.kind).sort((a,b)=>String(a.time).localeCompare(String(b.time)))
 }
 function calendar(){
  ensure();const d=new Date(chosen+'T12:00:00'),year=d.getFullYear(),m=d.getMonth(),lead=(new Date(year,m,1).getDay()+6)%7;
  const list=events(),here=list.filter(x=>x.date===chosen);
  const cell=(_,j)=>{
   const dt=new Date(year,m,j-lead+1,12),k=dateKey(dt),entries=list.filter(a=>a.date===k);
   return `<button class="day12 ${dt.getMonth()===m?'':'dim12'}" data-day="${k}" aria-label="${k} · ${entries.length} 项" aria-pressed="${chosen===k}" onclick="journal12.pick('${k}')"><b>${dt.getDate()}</b>${k===today()?'<em>今</em>':''}<span>${entries.slice(0,2).map(e=>`<i class="kind12 k${Number(e.kind)}"><span>${E(e.time+' '+e.title)}</span></i>`).join('')}${entries.length>2?'+'+(entries.length-2):''}</span></button>`
  };
  return `<section class="panel d10 plan12"><div class="bar10"><h2>共读日历</h2><button onclick="journal12.pick(today())">今天</button><button onclick="journal12.edit()">＋ 新建预定</button></div>
  <div class="bar10"><button aria-label="上个月" onclick="journal12.jump(-1)">‹</button><strong>${year} 年 ${m+1} 月</strong><button aria-label="下个月" onclick="journal12.jump(1)">›</button><select aria-label="日程类别" onchange="journal12.filter(this.value)"><option value="">全部日程</option>${kinds.map((n,j)=>`<option value="${j}" ${filter===String(j)?'selected':''}>${n}</option>`).join('')}</select></div>
  <div class="month12">${[...'一二三四五六日'].map(x=>'<small>'+x+'</small>').join('')}${Array.from({length:7*Math.ceil((lead+new Date(year,m+1,0).getDate())/7)},cell).join('')}</div>
  <h3>${chosen} · ${here.length} 项</h3><small>按当地时间显示 · ${E(Intl.DateTimeFormat().resolvedOptions().timeZone)} · 书房成员可见、可编辑</small>
  ${here.map(x=>`<article class="agenda12"><div><i class="kind12 k${Number(x.kind)}">${E(kinds[x.kind]||'其他')}</i> ${E(x.time||'全天')} ${E(x.status||'')}<h3>${E(x.title)}</h3><small>${E(x.meeting?x.topics:x.memo||'')}</small>
  ${x.meeting?'':`<p>${state.members.filter(m=>x.yes?.includes(m.id)).map(m=>E(m.name)).join('、')||'暂无人报名'}</p><button onclick="journal12.join('${x.id}')">${x.yes?.includes(state.active)?'取消报名':'参加'}</button>`}</div>
  <button onclick="${x.meeting?'openMeeting':'journal12.edit'}('${x.id}')">编辑</button>${x.meeting?'':`<button onclick="journal12.remove('events12','${x.id}')">删除</button>`}</article>`).join('')||'<p>这一天还没有符合条件的安排。</p>'}</section><details><summary>主持、讨论计时与全部读书会纪要</summary>${salon10()}</details>`
 }
 function edit(id='',title=''){
  const original=data('events12').find(x=>x.id===id),x=original?local(original):{date:chosen,kind:0,title};
  openModal('共读预定 · 全员可见',inp('title','标题',x.title,'text','maxlength="90" required')+inp('date','日期',x.date,'date','min="1000-01-01" max="9999-12-31" required')+inp('at','当地时间（留空表示全天）',x.time||'','time')+sel('kind','类别',kinds.map((n,i)=>[String(i),n]),String(x.kind))+area('memo','地点、页码或备注',x.memo||'',3,'maxlength="1500"'),d=>{
   const name=d.get('title').trim(),time=d.get('at'),date=d.get('date');if(!name)return false;
   const prev=data('events12');
   if(id&&JSON.stringify(prev.find(e=>e.id===id))!==JSON.stringify(original)){alert('安排已变更，请重新打开');return false}
   const entry={id:id||uid(),title:name,kind:+d.get('kind'),date,instant:time?new Date(date+'T'+time).toISOString():'',memo:d.get('memo'),yes:x.yes||[]};
   chosen=date;filter='';state.events12=[...prev.filter(e=>e.id!==id),entry]
  })
 }
 function join(id){const e=data('events12').find(a=>a.id===id);if(!e)return;const me=state.active,ids=e.yes||[];e.yes=ids.includes(me)?ids.filter(x=>x!==me):[...ids,me];save()}
 function remove(k,id){if(!confirm('从共同书房删除这一项？'))return;state[k]=data(k).filter(x=>x.id!==id);save()}
 function lists(){return data('lists12').filter(x=>Array.isArray(x.books)&&Array.isArray(x.used))}
 function active(){return lists().find(x=>x.id===current)||lists()[0]}
 function create(id=''){
  const x=lists().find(x=>x.id===id),books=x?.books||[];
  openModal('共读书单 · 全员可见',inp('title','书单名称',x?.title||'','text','required maxlength="60"')+area('entries','每行一本，自动去重',books.join('\n'),6,'maxlength="15000"')+`<details open><summary>从待读提议补充</summary>${state.wishlist.map((w,i)=>`<label class="check12"><input type="checkbox" name="wish" value="${i}">${E(w.title)} · ${w.votes.length} 票</label>`).join('')||'暂无提议'}</details><details><summary>从共同书架补充</summary>${state.books.map((b,i)=>`<label class="check12"><input name="extra" value="${i}" type="checkbox"> ${E(b.title)} · ${E(b.author)}</label>`).join('')||'共同书架为空'}</details>`,d=>{
   const title=d.get('title').trim(),books=[...new Set([...d.get('entries').split('\n'),...d.getAll('wish').map(i=>state.wishlist[i]?.title||''),...d.getAll('extra').map(i=>state.books[i]?.title||'')].map(v=>v.trim()).filter(Boolean))];
   if(!title||!books.length){alert('请填书单名并至少加一本书');return false}
   if(id&&JSON.stringify(lists().find(a=>a.id===id))!==JSON.stringify(x)){alert('书单已更新，请重新打开');return false}
   current=id||uid();state.lists12=[{id:current,title,books,used:(x?.used||[]).filter(t=>books.includes(t)),last:books.includes(x?.last)?x.last:''},...lists().filter(a=>a.id!==id)]
  })
 }
 function roll(){
  const x=active();if(!x)return;
  const left=x.books.filter(v=>!x.used.includes(v)),n=left.length;if(!n)return;
  const limit=Math.floor(4294967296/n)*n,a=new Uint32Array(1);do{crypto.getRandomValues(a)}while(a[0]>=limit);
  x.last=left[a[0]%n];x.used.push(x.last);save()
 }
 function draw(){
  ensure();const x=active(),left=x?x.books.length-x.used.length:0;
  return `<section class="panel d10 plan12"><div class="bar10"><h2>共读书单</h2><button onclick="draw10()">从未读书架盲抽</button><button onclick="journal12.create()">＋ 新建书单</button></div>
  ${x?`<div class="bar10"><select aria-label="选择书单" onchange="journal12.switch(this.value)">${lists().map(a=>`<option value="${a.id}" ${a.id===x.id?'selected':''}>${E(a.title)}</option>`).join('')}</select><button onclick="journal12.create('${x.id}')">编辑</button><button onclick="journal12.remove('lists12','${x.id}')">删除</button></div>
  <div class="ticket12"><small>共同书单 · 本轮剩余 ${left} / ${x.books.length}</small><h2 id="result12">${x.last?E(x.last):'下一本读什么？'}</h2>
  ${left?'<button onclick="journal12.roll()">抽一本</button>':'本轮已抽完'} ${x.last?'<button onclick="journal12.schedule()">加入共读日历</button>':''}</div>
  <div class="bar10">本轮不重复抽取 <button onclick="journal12.reset()">重新洗牌</button></div>
  ${x.books.map(t=>`<p class="entry10">${x.used.includes(t)?'✓ 已抽　':'○ 待抽　'}${E(t)}</p>`).join('')}`:'<p>先建一份共同书单。可以粘贴书名，也可以从共同书架勾选。</p>'}</section>`
 }
 return {calendar,draw,create,pick,edit,jump,remove,join,roll,filter:v=>{filter=v;render()},switch:v=>{current=v;render()},reset:()=>{if(confirm('清空这份书单本轮的抽取结果？')){const x=active();x.used=[];x.last='';save()}},schedule:()=>{const t=active().last;chosen=today();go('salon');edit('','共读《'+t+'》')}}
})();
morePages.salon=journal12.calendar;morePages.draw=morePages.wishlist=()=>journal12.draw()+wishlistPage();
const homeRender12=home;
home=function(){return '<div class="bar10 d10 home12"><button onclick="go(&quot;books&quot;)">图书馆</button><button onclick="go(&quot;notes&quot;)">阅读笔记</button><button onclick="go(&quot;meetings&quot;)">读书会</button><button onclick="go(&quot;salon&quot;)">日历</button><button onclick="go(&quot;draw&quot;)">共读书单</button></div>'+homeRender12()};
