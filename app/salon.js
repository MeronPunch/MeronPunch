'use strict';
function stash10(w){
 const history=Array.isArray(w.decor10)?w.decor10:[];
 w.decor10=[{date:new Date().toISOString(),positions:w.positions||{},stored94:w.stored94||{},paint10:w.paint10||{}},...history].slice(0,12)
}
function decor10(){
 const w=world7();popup10('共同装修历史',(w.decor10||[]).map((v,i)=>`<p>${E(new Date(v.date).toLocaleString())} <button onclick="recoverDecor10(${i})">恢复布局</button></p>`).join('')||'摆放或调整家具时自动保留最近 12 次布局。')
}
function recoverDecor10(i){
 const w=world7(),v=w.decor10[i];if(!confirm('恢复共同书房的布局？'))return;
 stash10(w);for(const k of ['positions','stored94','paint10'])w[k]=structuredClone(v[k]);pop10.close();save()
}
function style10(k){
 const [r,h]=world7().paint10?.[k]||[0,0];
 return 'rotate:'+(Number(r)||0)+'deg;filter:hue-rotate('+(Number(h)||0)+'deg);'
}
function salon10(){
 const meetings=state.meetings.map((m,i)=>({...m,i})).sort((a,b)=>String(a.date).localeCompare(String(b.date)));
 return `<div class="panel d10"><h2>共读日历</h2><div class="bar10"><button onclick="openMeeting()">预约</button><button onclick="draw10()">盲选共读书</button><button onclick="host10()">轮换主持</button><button onclick="debate10()">讨论计时</button></div>
 <p>本轮主持　${E(member(world7().host10||state.members[0]?.id))}　<span id="debate10"></span></p>
 ${meetings.map(m=>`<article class="entry10"><small>${E(m.date)} · ${E(m.status)}</small><h3>${E(m.title)}</h3><p>${E(m.topics)}</p><div class="bar10"><button onclick="minutes10(${m.i})">纪要打印 / PDF</button><button onclick="create10('观点',{title:state.meetings[${m.i}].title,book:state.meetings[${m.i}].book})">独立写下观点</button></div></article>`).join('')||'尚无预约'}
 <h3>我的待解问题</h3>${live10().filter(a=>a.type==='问题'&&!a.done).map(link10).join('')||'暂无'} </div>`
}
function minutes10(i){const m=state.meetings[i];print10([m.title,m.date,bookTitle(m.book),m.topics,m.record].join('\n\n'))}
function draw10(){const b=state.books.filter(b=>readingStatus(b)!=='已读完');if(b.length)detail(b[Math.floor(Math.random()*b.length)].id);else toast('没有未读的书')}
function host10(){const w=world7(),m=state.members;w.host10=m[(Math.max(0,m.findIndex(a=>a.id===w.host10))+1)%m.length].id;save()}
function debate10(){const n=+prompt('讨论多少分钟？输入 0 结束','10');if(n>=0&&n<=360)savePref({debate10:n?Date.now()+n*60000:0})}
function tick10(){
 const p=preference(),s=p.watch10||{};
 put95('watch10',fmtClock(Math.floor(((s.time||0)+(s.start?Date.now()-s.start:0))/1000)));
 if(p.debate10){const t=Math.ceil((p.debate10-Date.now())/1000);put95('debate10',t>0?'剩余 '+fmtClock(t):'讨论时间到');if(t<=0){savePref({debate10:0});toast('讨论时间到')}}
}
setInterval(tick10,1000);
function watch10(reset=false){
 const s=preference().watch10||{};savePref({watch10:reset?{}:s.start?{time:(s.time||0)+Date.now()-s.start}:{...s,start:Date.now()}});render()
}
function quiet10(){
 if(focusFor().end||inRoom93())return toast('请先暂停计时或退出同步计划');
 savePref({quiet10:!preference().quiet10,watch10:{}});render()
}
function controls10(){
 const p=preference(),logs=focusFor().logs;
 return `<div class="d10 bar10"><button onclick="quiet10()">${p.quiet10?'退出静坐':'静坐'}</button>
 ${p.quiet10?'':`<button onclick="watch10()">${p.watch10?.start?'暂停':'正向计时'} <span id="watch10"></span></button><button onclick="watch10(true)">归零</button>`}
 <button onclick="settings10()">偏好</button>
 ${p.noLog?'':`<small>${['read','study','research','write'].map((k,i)=>['阅读','学习','研究','创作'][i]+' '+Math.round(logs.filter(x=>x.kind===k).reduce((s,x)=>s+x.minutes,0))+'′').join('　')}</small>`}</div>`
}
function reply10(i){const t=$('chatInput'),m=chatRows[i];if(!t||!m)return;t.value='↪ '+member(m.sender)+'「'+m.body.slice(0,36)+'」 ';chatDraft=t.value;t.focus()}
function cheer10(){const t=$('chatInput');if(t.value)return toast('请先发送正在编辑的消息');t.value='🌷';sendChat({preventDefault(){}})}
function memory10(){
 const date=today(),rows=live10(),ann=rows.filter(a=>a.date!==date&&String(a.date).slice(5)===date.slice(5)),ideas=rows.filter(a=>['问题','思想','观点'].includes(a.type)),starred=rows.filter(a=>a.star);
 const garden=ideas.map(a=>{
 const n=rows.filter(b=>b.links.includes(a.id)).length;
 return `<button onclick="edit10('${a.id}')"><span style="display:block;font-size:${24+Math.min(n,6)*4}px">${n?'🌸':a.type==='问题'?'🌱':'🌿'}</span>${label10(a)}<small> · ${n}</small></button>`
 }).join('');
 return `<section class="panel d10"><h2>思想花园</h2><div class="bar10"><button onclick="create10('问题')">种下一个问题</button><button onclick="random10()">随机之门</button><button onclick="issue10()">下载隐修月刊</button></div><p>花朵旁的数字是回到这个问题的链接数。</p><div class="grid10">${garden}</div><h3>那年的今天</h3>${ann.map(link10).join('')||'这一天还没有往年的记录。'}<h3>记忆收藏柜</h3>${starred.map(link10).join('')||'收藏的私人档案会出现在这里。'}<h3>私人画廊</h3>${rows.filter(a=>a.image).map(a=>'<figure>'+mediaBody10(a)+link10(a)+'</figure>').join('')}</section>`
}
function issue10(){
 const month=prompt('月刊所属月份',today().slice(0,7));if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))return;
 download10('隐修月刊-'+month+'.md','# 隐修月刊 · '+month+'\n\n'+live10().filter(a=>String(a.date).startsWith(month)).map(a=>'## '+a.title+'\n'+a.date+' · '+a.type+'\n\n'+a.body).join('\n\n')+'\n\n## 共读纪要\n'+state.meetings.filter(m=>String(m.date).startsWith(month)).map(m=>m.title+'\n'+m.record).join('\n\n'))
}
function privateRoom10(){
 const shared=world7(),own=preference().den10||{},items=all94();
 const s=Number(own.scene)||0,scenes=['阁楼','壁炉','晨光','春野','海风般的夏夜','秋山','雪夜'],backgrounds=['attic','room','morning','springDay','summerNight','fallDay','winterNight'];
 return `<div class="panel d10"><h2>自己的房间</h2><div class="bar10"><label>私人窗景<select onchange="den10({scene:this.selectedIndex})">${opt10(scenes,scenes[s])}</select></label><button onclick="go('room7')">回共同小屋</button><button onclick="radio10.show()">电台</button></div>
 <div class="lounge" style="background:center/cover url('${backgrounds[s]}.webp');position:relative">${items.filter(([k])=>!own[k]?.hide).map(([k,n])=>`<button class="furnish" aria-label="${E(n)}" style="left:${+own[k]?.x||where94(k)[0]}%;top:${+own[k]?.y||where94(k)[1]}%;rotate:${+own[k]?.rot||0}deg;filter:hue-rotate(${+own[k]?.hue||0}deg)" onclick="privateItem10('${k}')">${asset94(k)}</button>`).join('')}
 <div class="readers"><button class="reader" onclick="editCharacter7()">${avatar7(state.active)}<span>${E(member(state.active))}</span></button></div></div>
 <p>家具从共同收藏中选取。这里的布局只保存在自己的浏览器。</p><div class="bar10">${items.map(([k,n])=>`<button onclick="privateItem10('${k}')">${E(n)}</button>`).join('')}</div></div>`
}
function den10(patch){savePref({den10:{...preference().den10,...patch}});render()}
function privateItem10(k){
 const item=all94().find(a=>a[0]===k);if(!item)return;
 const a=preference().den10?.[k]||{},[x,y]=where94(k);
 popup10(item[1],`<form id="placement10">${[['x','左右位置',x,7,93],['y','上下位置',y,12,87],['rot','角度',0,-180,180],['hue','颜色',0,0,360]].map(([v,n,d,min,max])=>`<label>${n}<input type="range" min="${min}" max="${max}" value="${a[v]??d}" name="${v}"></label>`).join('')}<label><input type="checkbox" name="hide" ${a.hide?'checked':''}>收纳</label><button class="btn">确定</button></form>`);
 $('placement10').onsubmit=e=>{e.preventDefault();den10({[k]:Object.fromEntries(new FormData(e.target))});pop10.close()}
}
setInterval(()=>{if(!document.hidden&&animate96()&&Math.random()<.35)document.querySelector('.companion')?.animate?.([{translate:'0 0'},{translate:'0 -6px'},{translate:'0 0'}],{duration:1000})},12000)
