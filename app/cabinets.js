'use strict';
function cabinet11(){
 const p=preference(),boxes=p.boxes11||[];
 return `<details class="panel d10"><summary>我的书柜 · ${E(boxes.find(b=>b.id===p.box11)?.name||'全部')}　排序与批量整理</summary><div class="bar10">
 <select aria-label="书柜" onchange="savePref({box11:this.value});render()"><option value="">全部</option>${boxes.map(b=>`<option value="${b.id}" ${b.id===p.box11?'selected':''}>${E(b.name)}</option>`).join('')}</select>
 <button onclick="make11()">新建书柜</button>${p.box11?'<button onclick="make11(true)">重命名</button><label>木色<input type="color" aria-label="书柜木色" onchange="paintBox11(this.value)"></label>':''}
 <select aria-label="书籍排序" onchange="savePref({sort11:this.value});render()">${opt10(['手动','作者','书名','进度'],p.sort11)}</select>
 <button onclick="choose11()">批量整理</button><button onclick="randomBook11()">随机待读</button></div></details>`
}
function make11(rename=false){
 const p=preference(),boxes=p.boxes11||[],id=rename?p.box11:uid(),name=prompt('书柜名称',boxes.find(b=>b.id===id)?.name||'')?.trim();
 if(!name)return;savePref({boxes11:[...boxes.filter(b=>b.id!==id),{name,id}],box11:id});render()
}
function choose11(){
 const p=preference(),loc=p.loc11||{},order=p.order11||[];
 popup10('整理共读藏书 · 仅自己可见',`<p>拖动或点上移调整顺序。勾选后可批量移动。</p><div id="batch11">${sorted11(state.books.slice(),'手动').map(b=>`<div class="bar10" draggable="true" data-book="${E(b.id)}" ondragstart="event.dataTransfer.setData('text/plain',this.dataset.book)" ondragover="event.preventDefault()" ondrop="drop11(this,event)"><label><input type="checkbox" ${p.box11&&loc[b.id]===p.box11?'checked':''}> ${E(b.title)}</label><button onclick="const r=this.parentNode;r.previousElementSibling?.before(r)">↑</button></div>`).join('')}</div>
 <select id="destination11"><option value="">移出书柜</option>${(p.boxes11||[]).map(b=>`<option ${p.box11===b.id?'selected':''} value="${b.id}">${E(b.name)}</option>`).join('')}</select><button onclick="apply11()">保存排序并移动勾选项</button>`)
}
function drop11(target,e){e.preventDefault();const row=[...$('batch11').children].find(a=>a.dataset.book===e.dataTransfer.getData('text/plain'));if(row)target.before(row)}
function apply11(){
 const loc={...preference().loc11},order=[];
 for(const el of $('batch11').children){order.push(el.dataset.book);if(el.querySelector('input').checked)loc[el.dataset.book]=$('destination11').value}
 savePref({order11:order,loc11:loc,sort11:'手动'});pop10.close();render()
}
function sorted11(rows,k=preference().sort11){
 const order=preference().order11||[],rank=b=>order.includes(b.id)?order.indexOf(b.id):1e8;
 return rows.sort((a,b)=>k==='进度'?pct(b,state.active)-pct(a,state.active):k==='作者'?(a.author||'').localeCompare(b.author||''):k==='书名'?a.title.localeCompare(b.title):rank(a)-rank(b))
}
function randomBook11(){
 const rows=state.books.filter(b=>readingStatus(b)==='待读'&&(!preference().box11||preference().loc11?.[b.id]===preference().box11));
 if(rows.length)detail(rows[Math.floor(Math.random()*rows.length)].id);else toast('这个范围里暂无待读')
}
function paintBox11(color){
 const p=preference();savePref({wood11:{...p.wood11,[p.box11]:color}});render()
}
const oldEditions11=editions10;
editions10=function(list){
 const p=preference();list=sorted11(list.filter(b=>!p.box11||p.loc11?.[b.id]===p.box11));
 if(p.mode10!=='时间线'){
 const hue=p.wood11?.[p.box11];
 return p.mode10==='书脊'&&/^#[0-9a-f]{6}$/i.test(hue)?'<div class="wood11" style="--wood:'+hue+'">'+oldEditions11(list)+'</div>':oldEditions11(list)
 }
 const events=list.flatMap(b=>[{date:b.start,text:'开始阅读',b},...(b.history||[]).filter(h=>h.member===state.active).map(h=>({date:h.date,text:h.value+' / '+b.total+b.unit,b})),...(b.reads10?.[state.active]||[]).map(h=>({date:h.end,text:'重读',b}))]);
 return '<section class="panel d10 directory10">'+(events.sort((a,b)=>String(b.date).localeCompare(a.date)).map(({date,text,b})=>`<article class="entry10"><small>${E(date)}　${E(text)}</small><br><button onclick="detail('${b.id}')">${E(b.title)}</button></article>`).join('')||'还没有阅读记录')+'</section>'
}
