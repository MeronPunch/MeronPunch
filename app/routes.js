'use strict';
const groups11={'共读':['meetings','home','books','notes','salon','draw'],'研习':['desk','writing'],'陪伴':['hall'],'起居':['space','room7','social7'],'管理':['settings']};
for(const [id,n] of Object.entries({draw:'抽书',hall:'专注室',silence:'静坐空间',loft:'阁楼工坊',talk:'聊天室'}))navs.push([id,n,'M4 20V9L12 3l8 6v11z']);
navs.find(a=>a[0]==='focus')[1]='专注房间';
navs.find(a=>a[0]==='books')[1]='图书馆';
const names11=id=>navs.find(a=>a[0]===id)?.[1]||id;
function sceneChoice11(){return `<select aria-label="阁楼窗景" onchange="savePref({sky11:this.value});render()">${opt10(['雨夜','雪夜','晴午','星夜'],preference().sky11)}</select>`}
morePages.hall=()=>`<div class="panel d10"><h1>专注室</h1><div class="grid10"><button class="tile11" style="background-image:url(room.webp)" onclick="go('focus')"><span>专注房间　${focusFor().end?'继续':'进入'}</span></button><button class="tile11" style="background-image:url(attic.webp)" onclick="quietEnter11()"><span>静坐空间</span></button></div><div class="bar10">静坐窗景 ${sceneChoice11()}<button onclick="radio10.show()">窗边电台</button><button onclick="go('talk')">聊天室</button><button onclick="go('loft')">阁楼工坊</button></div></div>`;
function quietEnter11(){
 if(focusFor().end||inRoom93()||preference().watch10?.start)return alert('仍有计时在运行。请先在专注房间暂停计时或结束共同计划。');
 go('silence')
}
morePages.silence=()=>still12.view();
morePages.loft=()=>`<section class="panel d10"><div class="bar10"><h2>我的阁楼</h2>${sceneChoice11()}<button id="edit11">布置</button><button onclick="go('room7')">共同小屋</button></div><div id="tools11" hidden><button id="turn11">转向</button><button id="undoLoft">撤销</button></div><small id="hint11">点地板走动，点椅子阅读，点台灯开关灯。</small><canvas id="loft11" width="1440" height="960"></canvas></section>`;
morePages.talk=()=>chatSection();
const accountButtons11=()=>`<div class="grid10"><button onclick="pop10.close();mySpace()">我的空间</button><button onclick="pop10.close();editSpace()">昵称与资料</button><button onclick="pop10.close();photo94()">更换头像</button><button onclick="pop10.close();editCharacter7()">角色衣柜</button><button onclick="pop10.close();editPresence()">在线状态</button><button onclick="inbox10()">消息中心</button><button onclick="settings10()">个人偏好</button><button onclick="goto10('settings')">设置中心</button>${identity?'<button onclick="pop10.close();logout5()">退出登录</button>':''}</div>`;
function profile11(){popup10(member(state.active),accountButtons11())}
function pin11(id){const pin=(preference().pin11||[]).map(parent13);savePref({pin11:pin.includes(id)?pin.filter(x=>x!==id):[...pin,id]});render();if(pop10.open)all10()}
function group11(){
 const p=preference(),pin=[...new Set((p.pin11||[]).map(parent13))],dict=navText11();
 return Object.entries({共读:groups11.共读,'常用':pin,...groups11}).filter(([,ids])=>ids.length).map(([name,ids])=>`<details class="section11" ${(ids.includes(parent13(page))||(p.fold11?.[name]??['常用','共读'].includes(name)))?'open':''}><summary onclick="savePref({fold11:{...preference().fold11,'${name}':!this.parentNode.open}})">${dict[name]}</summary>${ids.filter(id=>!p.omit?.includes(id)).map(id=>`<div><button class="nav ${id===parent13(page)?'active':''}" onclick="goto10('${id}')">${dict[id]||names11(id)}</button><button aria-label="收藏栏目" onclick="pin11('${id}')">${pin.includes(id)?'★':'☆'}</button></div>`).join('')}</details>`).join('')
}
all10=function(){popup10('书房导航',group11()+'<button onclick="profile11()">我的账号</button> <button onclick="radio10.show()">窗边电台</button>')};
let pos11={},lastOwner11='',fade11;
const routeRender11=render,routeGo11=go;
render=function(){
 room13.before();meeting12.before();
 const user=vault10.who();if(lastOwner11!==user){
 if(lastOwner11){meeting12.forget();still12.clear();voice11.end();quote11=null;checked11='';filter11='';limit11=100;pos11={}}
 lastOwner11=user;
 }
 const sy=$('nav').scrollTop;routeRender11();translate11();
 $('nav').innerHTML=group11();$('nav').scrollTop=sy;
 if(!$('profile11'))$('bar10').insertAdjacentHTML('beforeend','<button id="profile11" onclick="profile11()" aria-label="我的账号"></button>');
 $('profile11').innerHTML=face94(state.active);
 if(page==='settings'){
 $('view').insertAdjacentHTML('afterbegin','<section class="panel d10"><h2>我的账号</h2>'+language11()+accountButtons11()+'<button hidden id="admin11" onclick="invitations11()">成员与邀请</button></section>');admin11()
 }
 meeting12.after();room13.after();
 const section=[['room7','den','loft'],['social7','memory'],['books','reviews','themes','links','year'],['desk','writing']].find(a=>a.includes(page));
 if(section)$('view').insertAdjacentHTML('afterbegin','<div class="bar10 d10 sub13">'+section.filter(id=>!preference().omit?.includes(id)).map(id=>`<button aria-pressed="${page===id}" onclick="go('${id}')">${navText11()[id]||names11(id)}</button>`).join('')+'</div>');
 if(page==='focus')$('view').querySelector('.tools9')?.insertAdjacentHTML('beforeend','<button class="btn secondary" onclick="savePref({hideChat11:!preference().hideChat11});render()">'+(preference().hideChat11?'展开聊天':'收起聊天')+'</button>');
 document.body.classList.toggle('hideChat11',page==='focus'&&!!preference().hideChat11);
 if($('loft11'))loft11();
 still12.mount();if($('still11')){
 const wake=()=>{const el=$('still11');if(!el)return;el.classList.add('awake');clearTimeout(fade11);fade11=setTimeout(()=>el.classList.remove('awake'),2700)};
 $('still11').onpointermove=$('still11').onpointerdown=wake;wake()
 }
};
function parent13(id){return ({wishlist:'draw',reviews:'books',themes:'books',links:'books',year:'books',focus:'hall',talk:'hall',silence:'hall',den:'room7',loft:'room7',memory:'social7'})[id]||id}
function navigate11(id,push){
 if(id==='silence'&&(focusFor().end||inRoom93()||preference().watch10?.start))return quietEnter11();
 if(!navs.some(n=>n[0]===id))return;
 pos11[page]=scrollY;
 if(push&&id!==page){history.replaceState({room:page},'');history.pushState({room:id},'')}
 if(id!=='focus')document.body.classList.remove('immersed7');
 routeGo11(id);window.scrollTo(0,pos11[id]||0)
}
go=id=>navigate11(id,true);
window.addEventListener('popstate',e=>{if(vault10.who())navigate11(e.state?.room||'home',false)});
exit93=()=>go('hall');
$('dock10').innerHTML=['meetings','books','notes','salon','hall'].map(k=>`<button data-key="${k}" onclick="go('${k}')"></button>`).join('')+'<button onclick="all10()"></button>';
function use11(k){if(k==='shelf')go('books');else if(k==='radio')radio10.show();else if(k==='desk')go('writing');else adjust94(k)}