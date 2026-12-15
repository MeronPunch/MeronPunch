'use strict';
const seasons94=[['auto','跟随节气'],['spring','春 · 樱桥'],['summer','夏 · 流萤'],['fall','秋 · 枫灯'],['winter','冬 · 初雪'],['old','原版背景']];
function choice94(){return seasons94.some(([k])=>k===preference().season94)?preference().season94:'auto'}
function select94(){return `<select aria-label="首页四季背景" onchange="savePref({season94:this.value});season94()">${seasons94.map(([k,n])=>`<option value="${k}" ${choice94()===k?'selected':''}>${n}</option>`).join('')}</select>`}
function season94(){
 const key=choice94();
 document.body.dataset.season94=key==='auto'?solar94().key:key;sync96()
}
function clock94(){return '<time class="watch94" aria-label="当地时间"></time>'}
function greeting95(h){
 return phase96(h)[1]
}
function put95(k,s){const el=$(k);if(el&&el.textContent!==s)el.textContent=s}
function now94(){
 paintWeather94();
 const d=new Date(),hr=d.getHours(),time=[hr,d.getMinutes(),d.getSeconds()].map(x=>String(x).padStart(2,'0')).join(':');
 for(const t of document.querySelectorAll('.time95')){
 put95('hh95',time.slice(0,5));put95('ss95',time.slice(5));
 t.title=Intl.DateTimeFormat().resolvedOptions().timeZone;
 put95('lunar10',lunar10(d));put95('day95',(d.getMonth()+1)+'月'+d.getDate()+'日  周'+'日一二三四五六'[d.getDay()] );
 const nickname=member(state.active);put95('hello95',preference().hello||greeting95(hr)+(!nickname||nickname==='我'?'':'，'+nickname));
 }
 for(const node of document.querySelectorAll('.watch94')){
 node.textContent=(hr>=6&&hr<18?'☀ ':'☾ ')+(d.getMonth()+1)+'月'+d.getDate()+'日 周'+'日一二三四五六'[d.getDay()]+'  '+time;
 node.title=Intl.DateTimeFormat().resolvedOptions().timeZone+' · '+solar94().term
 }
}
setInterval(()=>{if(page==='home'||page==='focus'){now94();if(page==='home')season94()}},1000);
function image94(id){
 const s=world7().faces94?.[id];
 return typeof s==='string'&&s.length<=24000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s)?`<img class="photo94" alt="" src="${s}">`:''
}
function face94(id){return '<span class="face94">'+(image94(id)||avatar7(id))+'</span>'}
function photo94(){
 const id=state.active,w=world7();let src=w.faces94?.[id],ticket=0,busy=false;
 openModal('我的聊天头像',`<div id="preview94">${face94(id)}</div>
 <label>选择图片<input id="file94" type="file" accept="image/png,image/jpeg,image/webp"></label>
 <p class="subtle" id="status94">图片将居中裁成方形。头像会保存在共享书房，成员都能看到，包括历史消息和书房导出文件。</p>
 <button type="button" class="btn secondary" id="remove94">移除照片</button>`,()=>{
 if(busy||id!==state.active){toast('请等待图片处理完成');return false}
 const a=world7();a.faces94={...a.faces94};if(src)a.faces94[id]=src;else delete a.faces94[id]
 });
 const preview=$('preview94'),hint=$('status94');
 $('remove94').onclick=()=>{ticket++;src='';busy=false;preview.innerHTML=avatar7(id);hint.textContent='保存后聊天室将显示角色。';$('file94').value=''};
 $('file94').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 const stamp=++ticket;busy=true;hint.textContent='正在处理…';
 let url;
 try{
 if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>12582912)throw Error();
 const im=new Image();im.src=url=URL.createObjectURL(f);await im.decode();if(ticket!==stamp)return;
 const c=document.createElement('canvas'),a=c.getContext('2d'),d=Math.min(im.width,im.height);c.width=c.height=112;
 a.fillStyle='#ffefd9';a.fillRect(0,0,112,112);a.drawImage(im,(im.width-d)/2,(im.height-d)/2,d,d,0,0,112,112);
 const data=c.toDataURL('image/jpeg',.82);if(data.length>24000)throw Error();
 src=data;preview.innerHTML='<img class="photo94" alt="头像预览" src="'+data+'">';hint.textContent='保存后书房成员即可看到新头像。'
 }catch{if(ticket===stamp)hint.textContent='请使用 12 MB 以内的 JPG、PNG 或 WebP 图片。'}
 finally{if(url)URL.revokeObjectURL(url);if(ticket===stamp)busy=false}
 }
}
const cuts94=[['short','碎发'],['long','长卷发'],['bun','丸子头'],['tails','双马尾'],['bob','蘑菇头'],['braid','麻花辫']];
const hats94=[['none','无'],['hat','贝雷帽'],['bow','樱花结'],['cat','猫耳'],['frog','青蛙帽'],['phones','耳机'],['bud','小芽']];
const looks94=[['蜜糖','tails','bow',1,0],['书店','short','hat',0,3],['雪团','bob','cat',4,5],['雨蛙','bun','frog',2,0],['夜曲','long','phones',3,4],['薄荷','braid','bud',5,2]];
hair7.push('#ecd3b5','#56847c','#9c5040');shirt7.push('#ce7254','#588683');
function avatar7(id){
 const raw=world7().characters[id]||{};
 return raw.kind94==='round'?classic94(id):pixel94({...character7(id),outfit:raw.outfit,coat:raw.coat,pose:raw.pose})
}
function pixel94(c){
 let s='';const D='#392832',H=c.hair,F=c.skin,T=c.shirt,A='#ffcf75',W='#fff2d4',R='#e78579';
 function r(x,y,w,h,f){s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`}
 function box(x,y,w,h,f){r(x+1,y,w-2,h,D);r(x,y+1,w,h-2,D);r(x+1,y+1,w-2,h-2,f)}
 const pair=(x,y,w,h,f)=>{r(x,y,w,h,f);r(24-x-w,y,w,h,f)};
 if(c.style==='bun'){box(8,0,8,7,H);r(10,1,3,1,'#ffffff55');r(8,5,8,1,R)}
 if(c.style==='tails')for(let x of [0,18]){box(x,9,6,10,H);box(x+1,17,4,4,H);r(x+1,10,4,1,R)}
 if(c.style==='long'){box(3,7,18,17,H);pair(2,17,3,6,H)}
 if(c.style==='braid')for(let j=0;j<4;j++)box(2+j%2,12+j*3,5,5,j===3?R:H)
 box(4,5,16,14,H);box(6,4,12,6,H);r(5,7,14,9,H);
 if(c.style==='bob'){box(3,7,18,11,H);r(5,6,14,5,H)}
 box(5,10,14,9,F);r(7,10,10,2,F);pair(5,10,2,4,H);
 if(c.style==='short'){r(5,9,9,2,H);r(6,10,5,2,H);r(13,10,2,2,H)}
 else {r(6,9,12,2,H);pair(8,10,2,2,H);r(12,10,1,2,H)}
 r(7,6,5,1,'#ffffff55');r(13,6,2,1,'#ffffff55');
 pair(8,13,2,3,D);pair(8,13,1,1,W);pair(6,15,2,1,R);r(11,16,2,1,'#8d5144');
 if(c.glasses){for(const x of [6,13]){r(x,12,5,1,D);r(x,16,5,1,D);r(x,13,1,3,D);r(x+4,13,1,3,D)}r(11,13,2,1,D)}
 box(6,18,12,9,T);pair(5,20,2,6,D);pair(6,20,2,5,T);pair(7,26,4,2,D);pair(7,26,3,1,'#945646');
 if(c.coat==='scarf'){r(6,18,12,2,R);r(15,19,2,5,R);r(6,18,12,1,'#ffc080')}
 else if(c.coat==='bib'){pair(8,18,2,5,'#486582');r(8,21,8,5,'#486582');pair(8,20,1,1,A)}
 else {pair(8,18,3,1,W);pair(10,19,1,1,W)}
 if(c.pose==='tea'){
 box(8,19,8,6,'#7fb4a0');r(9,20,6,1,'#ae6642');pair(6,21,3,2,F);
 s+='<path d="M11 19q-2 -1 0 -2m2 2q-2 -1 0 -2" fill="none" stroke="#fff" stroke-width=".7"/>'
 }else if(c.pose==='rest'){
 pair(8,13,2,3,F);pair(8,15,2,1,D);pair(8,22,4,2,F);r(20,5,3,1,W);r(21,6,1,1,W);r(20,7,3,1,W)
 }else if(c.pose==='write'){
 box(5,22,14,5,W);r(6,23,6,1,'#be976a');r(6,25,8,1,'#be976a');for(let j=0;j<6;j++)r(12+j,24-j,2,1,A);r(14,21,3,2,F);r(5,22,3,2,F)
 }else {box(6,20,12,6,D);pair(7,21,5,4,W);r(12,21,1,5,'#bd8160');pair(8,22,3,1,'#d6b389');pair(5,22,3,2,F)}
 if(c.outfit==='hat'){box(4,3,15,5,'#a74647');r(7,2,8,2,'#a74647');r(11,1,2,2,D);r(15,5,2,2,A)}
 if(c.outfit==='bow'){box(13,4,4,5,R);box(18,4,4,5,R);r(16,5,3,3,A)}
 if(c.outfit==='cat')for(let j=0;j<5;j++){pair(4,2+j,j+1,1,D);if(j>1)pair(5,2+j,j-1,1,R)}
 if(c.outfit==='frog'){box(3,4,18,5,'#87b472');for(let x of [5,14]){box(x,2,5,5,W);r(x+2,4,2,2,D)}r(11,6,2,1,D)}
 if(c.outfit==='phones'){box(4,3,16,7,'#a09cce');r(5,5,14,5,H);pair(3,6,2,8,'#756994');for(let x of [2,18]){box(x,10,4,6,'#b2a7e1');r(x+1,11,1,3,W)}}
 if(c.outfit==='bud'){r(11,1,1,4,'#527452');r(8,0,3,2,'#90c873');r(12,1,4,2,'#6cad75')}
 return '<svg class="person7 pix94" role="img" aria-label="像素读者" viewBox="0 0 24 29" shape-rendering="crispEdges">'+s+'</svg>'
}
function editCharacter7(){
 const id=state.active,raw=world7().characters[id]||{},c=character7(id),colors=(a,n)=>a.map((v,i)=>[v,n[i]]);
 const form=sel('pose','动作',[['read','阅读'],['write','写作'],['tea','喝茶'],['rest','休息']],raw.pose)+sel('kind94','画风',[['pixel','像素'],['round','原版圆脸']],raw.kind94)+sel('hairStyle','发型',cuts94,c.style)+sel('outfit','头饰',hats94,raw.outfit)+sel('coat','服装',[['plain','翻领衫'],['bib','背带裤'],['scarf','围巾']],raw.coat)+sel('skinColor','肤色',colors(skin7,['奶油','蜂蜜','焦糖','栗棕']),c.skin)+sel('hairColor','发色',colors(hair7,['墨黑','棕糖','麦金','葡萄','米白','松绿','红茶']),c.hair)+sel('shirtColor','衣服',colors(shirt7,['鼠尾草','芋泥','晴空','奶茶','深蓝','象牙','砖红','湖绿']),c.shirt)+sel('glasses','眼镜',[['no','不戴'],['yes','佩戴']],c.glasses?'yes':'no');
 const read=d=>({pose:d.get('pose'),kind94:d.get('kind94'),style:d.get('hairStyle'),outfit:d.get('outfit'),skin:d.get('skinColor'),hair:d.get('hairColor'),shirt:d.get('shirtColor'),glasses:d.get('glasses')==='yes',coat:d.get('coat')});
 openModal('我的小角色',`<div id="doll94">${avatar7(id)}</div><div class="looks94">${looks94.map(([n,style,outfit,h,t],i)=>`<button type="button" onclick="look94(${i})">${pixel94({...c,style,outfit,hair:hair7[h],shirt:shirt7[t]})}${n}</button>`).join('')}</div><div class="fields94">${form}</div><small>新增的发型、头饰和服装适用于像素画风。</small>`,d=>{if(state.active!==id)return false;world7().characters[id]=read(d)});
 $('modalBody').onchange=()=>{if(!$('doll94'))return;const a=read(new FormData($('modalForm')));$('doll94').innerHTML=a.kind94==='round'?classic94(id,a):pixel94(a)}
}
function look94(i){
 const [,style,outfit,h,t]=looks94[i];for(const [k,v] of Object.entries({kind94:'pixel',hairStyle:style,outfit,hairColor:hair7[h],shirtColor:shirt7[t]}))$('f_'+k).value=v;
 $('modalBody').onchange()
}
const goods94=[
 ['shelf','胡桃木书架',25],['sofa','草莓奶油沙发',40],['radio','复古收音机',15],['pot','向日葵花盆',10],['rug','波斯绒毯',20],['catbed','猫咪软窝',25],['keys','黑白钢琴',60],['desk','复古写字台',35],['tank','小鱼缸',30],['tea','抹茶茶车',20],['candle','蜂蜜烛灯',5],['clock','布谷挂钟',15]
];
function asset94(k){
 if(Object.hasOwn(pieces9,k))return '<svg viewBox="0 0 80 80">'+pieces9[k][1]+'</svg>';
 const ink='#412937',wood='#9b5944',light='#eba967',white='#fff1cc',leaf='#65a887',red='#ce6372',gold='#ffcb56',blue='#689cc3';
 let s='';
 function r(x,y,w,h,c){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'}
 function b(x,y,w,h,c){r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,c);r(x+1,y+1,w-2,1,'#ffffff45')}
 function legs(){for(let x of [4,17])b(x,17,3,5,wood)}
 function mug(x,y){b(x,y,6,5,white);r(x+1,y+1,4,1,wood);r(x+5,y+1,2,2,white)}
 switch(k){
 case 'shelf':b(3,2,18,21,wood);b(2,1,20,3,light);for(let y of [11,20]){r(5,y-7,14,7,ink);for(let j=0;j<5;j++){let h=4+(j+y)%3;r(5+j*3,y-h,2,h,[red,gold,blue,leaf,white][(j+y)%5]);r(5+j*3,y-2,2,1,light)}}break;
 case 'sofa':legs();b(2,6,20,13,'#bf5660');for(let x of [3,12])b(x,7,9,7,'#ee9b91');b(3,13,18,5,'#ffbc9c');for(let x of [1,18])b(x,11,5,8,red);b(12,9,6,6,white);r(14,11,2,2,red);break;
 case 'radio':b(5,5,14,6,wood);b(1,8,22,12,'#d89155');b(3,10,10,8,wood);for(let x=4;x<13;x+=2)r(x,11,1,6,light);b(14,10,7,4,leaf);r(17,11,1,2,white);for(let x of [14,18])b(x,15,3,3,white);break;
 case 'pot':for(let x of [6,12,17]){let y=x===12?4:8;r(x,y,1,10,leaf);r(x-4,y-2,8,4,gold);r(x-2,y-4,4,8,gold);b(x-2,y-2,4,4,wood)}b(6,15,12,8,'#ce7953');b(5,14,14,4,light);break;
 case 'rug':for(let x of [0,21])for(let j=9;j<17;j+=2)r(x,j,3,1,white);b(2,7,20,11,red);b(4,9,16,7,gold);r(6,10,12,5,red);r(10,11,4,3,white);r(11,10,2,5,white);break;
 case 'catbed':b(2,10,20,10,red);b(4,12,16,5,wood);r(8,9,3,4,white);r(14,9,3,4,white);b(7,11,11,6,white);r(9,14,2,1,ink);r(14,14,2,1,ink);b(3,16,18,5,'#f6b4a7');break;
 case 'keys':legs();b(2,4,20,14,'#60404a');b(4,6,16,5,wood);b(1,12,22,6,white);for(let x of [3,5,9,11,13,17,19])r(x,13,1,2,ink);r(9,8,6,1,gold);break;
 case 'desk':legs();b(2,12,20,5,wood);b(1,11,22,3,light);b(14,14,7,6,wood);r(16,16,3,1,gold);mug(5,7);for(let i=0;i<3;i++)b(13,8-i*2,8-i,3,[red,blue,white][i]);break;
 case 'tank':b(2,6,20,14,blue);r(3,7,18,3,'#ade2e1');for(let x of [4,6,18])r(x,12+x%3,2,6-x%3,leaf);r(10,12,5,3,'#ff9456');r(9,13,2,1,ink);r(15,11,2,5,gold);b(1,18,22,4,wood);r(8,9,1,1,white);break;
 case 'tea':legs();for(let y of [11,17])b(2,y,20,3,light);mug(4,7);b(12,6,8,6,leaf);r(10,8,3,2,leaf);r(15,4,2,2,gold);break;
 case 'candle':b(5,19,14,3,wood);b(8,10,8,10,white);r(9,6,6,4,'#f79743');r(11,2,2,7,gold);r(11,7,2,3,white);break;
 case 'clock':b(6,5,12,12,wood);for(let i=0;i<6;i++)r(4+i,7-i,16-i*2,2,light);b(8,8,8,8,white);r(11,9,1,4,ink);r(11,12,3,1,ink);r(11,17,2,5,light);b(10,20,4,4,gold)
 }
 return '<svg viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">'+s+'</svg>'
}
function balance94(){
 const w=world7(),id=state.active,a=w.purse94?.[id]||{},paid={...a.paid},old=Number(a.balance)||0;
 let balance=old;
 for(const l of focusFor().logs){
 if(!l?.reward94||!Number.isFinite(l.minutes)||typeof l.date!=='string'||paid[l.reward94])continue;
 paid[l.reward94]=true;balance+=Math.min(180,Math.max(0,Math.round(l.minutes)))
 }
 return {balance,paid}
}
function deposit94(){
 const w=world7(),id=state.active,a=balance94();
 if(a.balance===(w.purse94?.[id]?.balance||0))return toast('专注币已入账');
 w.purse94={...w.purse94,[id]:a};save();toast('专注币已入账')
}
function money94(){return balance94().balance}
function all94(){return [...Object.entries(pieces9).map(([k,[name]])=>[k,name]),...goods94].filter(([k])=>k==='stool'||world7().owned[k])}
function where94(k){
 const w=world7(),xy=w.positions?.[k],i=all94().findIndex(([id])=>id===k);
 return Array.isArray(xy)&&xy.length===2&&xy.every(x=>Number.isFinite(x)&&x>=0&&x<=100)?xy:[[38,84],[10,62],[77,64],[88,77],[24,71],[65,82],[52,50],[12,34],[33,39],[86,41],[47,68],[70,38],[55,24],[19,51],[79,27],[28,56]][i]||[45,65]
}
function store94(){
 const w=world7(),n=money94();
 return `<section class="panel"><div class="sectionhead"><h3>家具商店</h3><button class="btn secondary" onclick="deposit94()">🪙 ${n} 枚 · 入账</button></div><p class="subtle">新版每完成 1 分钟专注得 1 枚，整轮结束结算。余额按成员计算，家具全屋共享。购买时自动同步余额，换设备前可手动入账。</p><div class="store94">${goods94.map(([k,name,price])=>`<button class="goods94" onclick="buy94('${k}')" ${!w.owned[k]&&n<price?'disabled':''}>${asset94(k)}<strong>${name}</strong><span>${w.owned[k]?w.stored94?.[k]?'摆出':'收纳':'🪙 '+price+' · 购买'}</span></button>`).join('')}</div><div class="cloudtools">${all94().map(([k,n])=>`<button class="btn secondary" onclick="adjust94('${k}')">${n}${w.stored94?.[k]?' · 已收纳':''}</button>`).join('')}</div></section>`
}
function buy94(k){
 const w=world7(),item=goods94.find(x=>x[0]===k);if(!item)return;
 if(w.owned[k]){stash10(w);w.stored94={...w.stored94,[k]:!w.stored94?.[k]};return save()}
 const a=balance94();if(a.balance<item[2])return toast('专注币不足');
 if(!confirm('花 '+item[2]+' 枚专注币购买「'+item[1]+'」，放入共同小屋？'))return;
 a.balance-=item[2];w.purse94={...w.purse94,[state.active]:a};w.owned[k]=true;save();toast('已摆进小屋，按住即可拖动')
}
function furnishings(){
 return all94().filter(([k])=>!world7().stored94?.[k]).map(([k,n])=>{
 const [x,y]=where94(k);
 return `<button class="furnish" aria-label="移动${n}" style="left:${x}%;top:${y}%;${style10(k)}" onpointerdown="drag94(event,'${k}')" onclick="if(!this.moved94)adjust94('${k}');this.moved94=false">${asset94(k)}</button>`
 }).join('')
}
function adjust94(k){
 const item=all94().find(x=>x[0]===k);if(!item)return;
 const [x,y]=where94(k);
 const action={shelf:'书架',radio:'电台',desk:'书桌',clock:'专注',keys:'电台'}[k];
 openModal(item[1],(action?`<button type="button" class="btn" onclick="closeModal();${action==='电台'?'radio10.show()':"go('"+({shelf:'books',desk:'desk',clock:'focus'}[k])+"')"}">打开${action}</button>`:'')+'<div class="sample94">'+asset94(k)+'</div>'+inp('rotate','旋转角度',world7().paint10?.[k]?.[0]||0,'range','min="-180" max="180" oninput="document.querySelector(&quot;.sample94&quot;).style.rotate=this.value+&quot;deg&quot;"')+inp('hue','染色',world7().paint10?.[k]?.[1]||0,'range','max="360" oninput="document.querySelector(&quot;.sample94&quot;).style.filter=&quot;hue-rotate(&quot;+this.value+&quot;deg)&quot;"')+sel('store','摆放',[['no','摆出'],['yes','收纳']],world7().stored94?.[k]?'yes':'no')+inp('x','左右位置 %',x,'range','min="7" max="93" step=".1"')+inp('y','上下位置 %',y,'range','min="13" max="87" step=".1"'),d=>{
 const w=world7();stash10(w);w.paint10={...w.paint10,[k]:[+d.get("rotate"),+d.get("hue")]};w.stored94={...w.stored94,[k]:d.get('store')==='yes'};w.positions={...w.positions,[k]:[+d.get('x'),+d.get('y')]}
 })
}
function drag94(e,k){
 if(e.button!==0||!e.isPrimary)return;
 const el=e.currentTarget,room=el.parentElement.getBoundingClientRect(),pic=el.getBoundingClientRect(),x=e.clientX,y=e.clientY;
 el.moved94=false;el.setPointerCapture(e.pointerId);
 const limit=(x,r)=>Math.round(Math.max(r,Math.min(1-r,x))*1000)/10;
 let pos;
 el.onpointermove=a=>{
 if(a.pointerId!==e.pointerId||(!pos&&Math.hypot(a.clientX-x,a.clientY-y)<4))return;
 el.moved94=true;pos=[limit((pic.left+pic.width/2+a.clientX-x-room.left)/room.width,pic.width/2/room.width),limit((pic.top+pic.height/2+a.clientY-y-room.top)/room.height,pic.height/2/room.height)];
 el.style.left=pos[0]+'%';el.style.top=pos[1]+'%';el.style.zIndex=8
 };
 el.onpointerup=el.onpointercancel=a=>{
 el.onpointermove=el.onpointerup=el.onpointercancel=null;
 if(!pos)return;
 if(a.type==='pointercancel'){render();return}
 const w=world7();stash10(w);w.positions={...w.positions,[k]:pos};save()
 }
}
const terms94=["小寒", "大寒", "立春", "雨水", "惊蛰", "春分", "清明", "谷雨", "立夏", "小满", "芒种", "夏至", "小暑", "大暑", "立秋", "处暑", "白露", "秋分", "寒露", "霜降", "立冬", "小雪", "大雪", "冬至"],turn94=[1672931091, 1674203372, 1675478553, 1676759657, 1678048574, 1679347466, 1680657184, 1681978417, 1683310726, 1684652950, 1686003501, 1687359469, 1688718641, 1690077027, 1691432573, 1692781278, 1694122003, 1695451798, 1696770934, 1698078050, 1699374935, 1700661761, 1701941575, 1703215640, 1704487762, 1705759642, 1707035227, 1708315992, 1709605365, 1710903985, 1712214137, 1713535187, 1714867805, 1716209971, 1717560594, 1718916660, 1720275603, 1721634266, 1722989356, 1724338503, 1725678680, 1727009022, 1728327597, 1729635287, 1730931604, 1732218991, 1733498223, 1734772835, 1736044367, 1737316808, 1738591828, 1739873194, 1741162038, 1742461289, 1743770916, 1745092561, 1746424633, 1747767279, 1749117392, 1750473736, 1751832299, 1753190967, 1754545895, 1755894831, 1757235117, 1758565160, 1759884073, 1761191456, 1762488244, 1763775335, 1765055077, 1766329385, 1767601390, 1768873496, 1770148928, 1771429916, 1772719140, 1774017959, 1775328000, 1776649148, 1777981724, 1779323805, 1780674501, 1782030270, 1783389417, 1784747585, 1786102963, 1787451529, 1788792076, 1790121914, 1791440957, 1792748277, 1794045125, 1795332201, 1796611952, 1797886214, 1799158198, 1800430190, 1801705578, 1802986409, 1804275573, 1805574282, 1806884251, 1808205458, 1809537912, 1810880294, 1812230748, 1813587050, 1814945823, 1816304679, 1817659606, 1819008859, 1820348908, 1821679303, 1822997826, 1824305572, 1825601915, 1826889374, 1828168661, 1829443330, 1830714879, 1831987317, 1833262273, 1834543562, 1835832287, 1837131430, 1838440986, 1839762571, 1841094732, 1842437389, 1843787760, 1845144120, 1846503018, 1847861639, 1849216871, 1850565656, 1851906130, 1853235920, 1854554911, 1855862004, 1857158836, 1858445664, 1859725481, 1860999581, 1862271715, 1863543653, 1864819247, 1866100076, 1867389457, 1868688119, 1869998304, 1871319342, 1872652066, 1873994152, 1875344998, 1876700897, 1878060143, 1879418525, 1880773904, 1882122697, 1883463114, 1884793111, 1886111888, 1887419288, 1888715806, 1890002964, 1891282428, 1892556848, 1893828634, 1895100864, 1896376108, 1897657197, 1898946198, 1900245127, 1901554861, 1902876216, 1904208378, 1905550866, 1906901070, 1908257478, 1909616129, 1910975093, 1912330040, 1913679384, 1915019570, 1916350015, 1917668717, 1918976435, 1920272924, 1921560276, 1922839657, 1924114177, 1925385789, 1926658078, 1927933099, 1929214255, 1930503063, 1931802058, 1933111704, 1934433074, 1935765312, 1937107675, 1938458142, 1939814228, 1941173331, 1942531828, 1943887376, 1945236200, 1946577011, 1947906919, 1949226179, 1950533367, 1951830340, 1953117156, 1954396973, 1955670933, 1956942967, 1958214679, 1959490139, 1960770735, 1962060015, 1963358515, 1964668656, 1965989650, 1967322352, 1968664500, 1970015279, 1971371326, 1972730454, 1974089085, 1975444364, 1976793501, 1978133875, 1979464255, 1980783025, 1982090775, 1983387257, 1984674672, 1985954000, 1987228557, 1988500087, 1989772368, 1991047296, 1992328430, 1993617142, 1994916165, 1996225689, 1997547188, 1998879227, 2000221859, 2001572007, 2002928469, 2004287097, 2005645969, 2007000946, 2008350111, 2009690422, 2011020701, 2012339637, 2013647257, 2014944065, 2016231371, 2017511096, 2018785561, 2020057471, 2021329639, 2022604870, 2023885813, 2025174744, 2026473450, 2027783175, 2029104224, 2030436550, 2031778614, 2033129201, 2034485052, 2035844259, 2037202581, 2038558147, 2039906866, 2041247639, 2042577575, 2043896827, 2045204188, 2046501220, 2047788298, 2049068209, 2050342441, 2051614543, 2052886456, 2054161895, 2055442570, 2056731699, 2058030163, 2059340032, 2060660939, 2061993297, 2063335407, 2064685850, 2066041989, 2067400871, 2068759722, 2070114861, 2071464251, 2072804550, 2074135138, 2075453862, 2076761771, 2078058232, 2079345793, 2080625132, 2081899853, 2083171412, 2084443864, 2085718797, 2087000059, 2088288711, 2089587772, 2090897177, 2092218631, 2093550564, 2094893094, 2096243221, 2097599535, 2098958254, 2100316961, 2101672137, 2103021145, 2104361700, 2105691800, 2107010940, 2108318331, 2109615281, 2110902319, 2112182163, 2113456374, 2114728445, 2116000425, 2117275899, 2118556736, 2119845973, 2121144618, 2122454644, 2123775621, 2125108169, 2126450129, 2127800812, 2129156547, 2130515709, 2131873957, 2133229383, 2134578123, 2135918735, 2137248787, 2138567871, 2139875394, 2141172246, 2142459505, 2143739239, 2145013667, 2146285609, 2147557732, 2148833028, 2150113929, 2151402930, 2152701640, 2154011369, 2155332514, 2156664673, 2158006964, 2159357139, 2160713365, 2162071953, 2163430795, 2164785680, 2166135009, 2167475178, 2168805736, 2170124496, 2171432442, 2172729053, 2174016681, 2175296184, 2176570941, 2177842601, 2179115021, 2180389976, 2181671146, 2182959784, 2184258723, 2185568148, 2186889468, 2188221491, 2189563854, 2190914131, 2192270247, 2193629171, 2194987691, 2196343087, 2197691921, 2199032644, 2200362578, 2201681838, 2202989105, 2204286175, 2205573133, 2206853106, 2208127237, 2209399419, 2210671265, 2211946796, 2213227431, 2214516676, 2215815104, 2217125133, 2218445976, 2219778563, 2221120546, 2222471284, 2223827185, 2225186356, 2226544850, 2227900205, 2229249201, 2230589648, 2231919897, 2233238734, 2234546387, 2235842960, 2237130333, 2238409805, 2239684373, 2240956090, 2242228400, 2243503511, 2244784639, 2246073472, 2247372411, 2248681958, 2250003298, 2251335273, 2252677733, 2254027788, 2255384153, 2256742711, 2258101603, 2259456523, 2260805779, 2262146016, 2263476396, 2264795220, 2266102920, 2267399588, 2268686960, 2269966550, 2271241101, 2272512910, 2273785205, 2275060373, 2276341470, 2277630350, 2278929201, 2280238841, 2281559989, 2282892173, 2284234278, 2285584695, 2286940552, 2288299638, 2289657981, 2291013530, 2292362289, 2293703131, 2295033094, 2296352437, 2297659775, 2298956861, 2300243845, 2301523756, 2302797846, 2304069923, 2305341698, 2306617128, 2307897703, 2309186868, 2310485270, 2311795218, 2313116070, 2314448527, 2315790552, 2317141091, 2318497105, 2319856073, 2321214810, 2322570048, 2323919390, 2325259813, 2326590420, 2327909265, 2329217213, 2330513752, 2331801307, 2333080644, 2334355277, 2335626754, 2336899049, 2338173861, 2339454952, 2340743499, 2342042437, 2343351789, 2344673207, 2346005132, 2347347717, 2348697844, 2350054271, 2351412959, 2352771804, 2354126920, 2355476084, 2356816595, 2358146875, 2359466002, 2360773582, 2362070523, 2363357722, 2364637516, 2365911819, 2367183755, 2368455737, 2369730982, 2371011746, 2372300706, 2373599262, 2374909042, 2376229976, 2377562375, 2378904364, 2380255025, 2381610838, 2382970088, 2384328412, 2385683983, 2387032754, 2388373531, 2389703581, 2391022843, 2392330356, 2393627395, 2394914635, 2396194538, 2397468911, 2398740964, 2400012956, 2401288269, 2402568942, 2403857872, 2405156277, 2406465903, 2407786741, 2409118846, 2410460915, 2411811139, 2413167283, 2414526021, 2415884926, 2417240004, 2418589476, 2419929803, 2421260508, 2422579350, 2423887418, 2425184055, 2426471781, 2427751282, 2429026113, 2430297747, 2431570202, 2432845085, 2434126228, 2435414722, 2436713565, 2438022766, 2439343958, 2440675717, 2442018000, 2443368057, 2444724214, 2446083034, 2447441733, 2448797157, 2450146257, 2451487095, 2452817291, 2454136666, 2455444120, 2456741245, 2458028301, 2459308266, 2460582439, 2461854569, 2463126433, 2464401884, 2465682516, 2466971654, 2468270036, 2469579924, 2470900653, 2472233076, 2473574889, 2474925504, 2476281242, 2477640414, 2478998822, 2480354338, 2481703356, 2483044092, 2484374445, 2485693610, 2487001370, 2488298216, 2489585616, 2490865255, 2492139741, 2493411528, 2494683679, 2495958807, 2497239743, 2498528581, 2499827324, 2501136869, 2502458015, 2503789964, 2505132235, 2506482230, 2507838444, 2509196935, 2510555784, 2511910681, 2513260047, 2514600338, 2515930964, 2517249907, 2518557918, 2519854710, 2521142363, 2522422004, 2523696735, 2524968480, 2526240836, 2527515834, 2528796913, 2530085570, 2531384383, 2532693801, 2534014939, 2535346926, 2536689057, 2538039297, 2539395188, 2540754120, 2542112490, 2543467957, 2544816768, 2546157647, 2547487719, 2548807217, 2550114717, 2551412027, 2552699186, 2553979314, 2555253528, 2556525738, 2557797534, 2559072974, 2560353455, 2561642530, 2562940759, 2564250588, 2565571247, 2566903634, 2568245492, 2569596050, 2570951927, 2572310974, 2573669585, 2575024917, 2576374157, 2577714686, 2579045250, 2580364235, 2581672214, 2582968935, 2584256578, 2585536125, 2586810854];
function manual94(){const p=preference();return p.hidden?'隐身':p.manual94==='away'?'离开':p.manual94==='busy'?'忙碌':'在线'}
function solar94(ms=Date.now()){
 let i=turn94.findIndex(t=>t*1000>ms)-1;
 if(i<0)i=(new Date(ms).getUTCMonth()*2+(new Date(ms).getUTCDate()>=20?1:0));
 return {key:['spring','summer','fall','winter'][Math.floor(((i+22)%24)/6)],term:terms94[i%24]}
}
function sky94(){return '<button class="sky94" onclick="weather94()" title="选择当地天气">☁ 设置天气</button>'}
let skyBusy94='',skyMsg94='',skySlot94='',skyRetry94=0;
function skyID94(){return JSON.stringify([state.active,preference().city94])}
function paintWeather94(){
 const nodes=document.querySelectorAll('.sky94');if(document.hidden)return;
 const p=preference(),v=p.city94,data=p.skyData94,id=skyID94(),age=Date.now()-(data?.at||0);
 if(v&&age>=900000&&skyBusy94!==id&&(skySlot94!==id||Date.now()>skyRetry94))refresh94();
 for(const el of nodes){
 const err=skySlot94===id?skyMsg94:'';
 const value=(!v?'设置天气':(data?data.label+(age>1800000||err?' (旧)':''):skyBusy94===id?'更新中…':err||'重试天气'));
 if(el.querySelector?.('#wx95')){
 put95('city95',v?v.name.split(' · ')[0]+'  ›':'当地天气  ›');
 put95('wx95',v?value:'☁ '+value)
 }else el.textContent=value;
 el.title=v?v.name+' · '+(data?.time||'')+' '+err:'选择当地天气'
 }
}
function weather94(){
 const p=preference(),id=state.active;
 openModal('当地天气',`<p>${E(p.city94?.name||'未选择城市')}　${E(p.skyData94?.label||'')}</p><small>${E(p.skyData94?.time||'')} · 每 15 分钟自动更新</small>
 <div class="formrow"><label>搜索城市或区县</label><input id="city94" placeholder="东京、上海、Chongqing…"></div>
 <div class="cloudtools"><button type="button" class="btn" id="search94">搜索</button><button type="button" class="btn secondary" id="gps94">使用定位</button></div>
 <div id="results94" aria-live="polite"></div><p class="subtle">仅在本机保存城市和粗略坐标。搜索词或约 1 公里精度的坐标会发给 <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> 查询天气。地名来自 GeoNames。天气为模型估计。</p>
 <div class="cloudtools"><button type="button" class="btn secondary" id="refresh94">立即更新</button><button type="button" class="btn secondary" id="clear94">关闭并清除</button></div>`,()=>{$('search94').click();return false});
 const area=$('results94');let seq=0;
 function set(v){
 if(state.active!==id||!area.isConnected||!$('modal').open)return;
 seq++;savePref({city94:v,skyData94:null});skySlot94='';skyBusy94='';closeModal();if(v)refresh94();paintWeather94();sync96()
 }
 $('clear94').onclick=()=>set(null);
 $('refresh94').onclick=()=>{if(!p.city94)return;closeModal();refresh94()};
 $('city94').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('search94').click()}};
 const choose=(name,latitude,longitude)=>set({name,lat:+latitude.toFixed(2),lon:+longitude.toFixed(2)});
 $('gps94').onclick=()=>{
 const ticket=++seq;area.textContent='正在请求定位…';
 const fail=()=>{if(seq===ticket)area.textContent='无法定位，请搜索城市。'};
 if(!navigator.geolocation)return fail();
 navigator.geolocation.getCurrentPosition(x=>{if(seq===ticket)choose('当前位置',x.coords.latitude,x.coords.longitude)},fail,{timeout:10000,maximumAge:300000})
 };
 $('search94').onclick=async()=>{
 const q=$('city94').value.trim(),ticket=++seq;if(!q)return;
 area.textContent='搜索中…';
 try{
 const data=await get94('https://geocoding-api.open-meteo.com/v1/search?language=zh&count=6&name='+encodeURIComponent(q));
 if(ticket!==seq)return;
 area.textContent=data.results?.length?'请选择所在地':'未找到，请试试拼音或英文名。';
 for(const x of data.results||[]){const b=document.createElement('button');b.className='btn secondary';b.type='button';b.textContent=[x.name,x.admin1,x.country].filter(Boolean).join(' · ');b.onclick=()=>choose(b.textContent,x.latitude,x.longitude);area.append(b)}
 }catch{if(seq===ticket)area.textContent='搜索服务暂不可用，可以尝试定位。'}
 }
}
async function get94(url){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
 try{const r=await fetch(url,{signal:ctrl.signal,referrerPolicy:'no-referrer'});if(!r.ok)throw Error();return await r.json()}finally{clearTimeout(timer)}
}
async function refresh94(){
 const id=skyID94(),v=preference().city94;if(!v||skyBusy94===id)return;
 skyBusy94=skySlot94=id;skyRetry94=Date.now()+180000;skyMsg94='';
 try{
 const {current:c}=await get94('https://api.open-meteo.com/v1/forecast?latitude='+Number(v.lat)+'&longitude='+Number(v.lon)+'&current=temperature_2m,weather_code,is_day&timezone=auto');
 if(id!==skyID94())return;
 if(!Number.isFinite(c?.temperature_2m)||!Number.isFinite(c.weather_code))throw Error();
 const k=c.weather_code,n=k===0?(c.is_day?'☀ 晴':'☾ 晴'):k<3?'⛅ 多云':k===3?'☁ 阴':k<=48?'雾':k>=95?'雷雨':k>=85||k>=71&&k<=77?'❄ 雪':k<=57?'细雨':'☂ 雨';
 savePref({skyData94:{at:Date.now(),code:k,day:c.is_day===1,label:n+' '+Math.round(c.temperature_2m)+'°C',time:c.time.replace('T',' ')}})
 }catch{if(id===skyID94())skyMsg94='天气更新失败'}
 finally{if(skyBusy94===id)skyBusy94='';paintWeather94();sync96()}
}
