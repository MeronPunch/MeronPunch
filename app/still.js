'use strict';
const still12=(()=>{
 const scenes=[['森林庭院','views/forest.webp','落叶',92],['海边小屋','views/coast.webp','晴',96],['老式列车','views/train.webp','星光',85],['雨夜书房','room.webp','雨',72],['雪夜木屋','winter95.webp','雪',86],['温暖壁炉','room.webp','炭火',99],['晴朗午后','morning.webp','晴',96],['星空之夜','summer95.webp','星光',65],['樱花阁楼','attic.webp','花瓣',90]];
 const cfg=()=>({s:0,weather:'落叶',light:92,motion:true,friends:false,alerts:false,wave:false,...preference().still12});
 let was=false,last='',ticker=0;
 function save(p){savePref({still12:{...cfg(),...p}})}
 function view(){
 const p=cfg(),scene=scenes[p.s];
 return `<section id="still11" aria-label="静坐空间"><img class="vista12" alt="${scene[0]}" src="${scene[1]}" style="filter:brightness(${p.light}%)"><div id="sky12" aria-hidden="true"></div>
 <div id="visitors12"></div><div id="bell12" role="status"></div>
 <div class="float12 top12"><button onclick="exit93()">‹ 专注室</button><button onclick="still12.options()">${scene[0]}　⌄</button></div>
 <div class="float12 lower12"><button onclick="radio10.show()">♫ 电台</button><button onclick="still12.adjust()">光影与陪伴</button>${p.wave?'<button onclick="still12.wave()">送花</button>':''}</div></section>`
 }
 function mount(){
  const inRoom=page==='silence'&&!!$('still11');
  if(inRoom!==was){was=inRoom;last=chatRows.at(-1)?.id||'';if(identity)setTimeout(heartbeat,0)}
  if(!inRoom)return;
  const p=cfg(),sky=$('sky12'),k=['晴','雨','雪','落叶','星光','炭火','花瓣'].indexOf(p.weather);
  if(p.motion&&animate96()&&k>0){
   sky.className='effect'+k;
   sky.innerHTML=Array.from({length:[0,88,55,19,34,22,21][k]},(_,j)=>`<i style="left:${(j*71.43+9)%101}%;top:${(j*37.71+4)%100}%;animation-duration:${[0,1.1,12,17,5,6,14][k]*(1+j%8/12)}s;animation-delay:-${j*3.19}s;opacity:${.24+(j%6)/10}"></i>`).join('')
  }
  friends()
 }
 function friends(){
  const el=$('visitors12');if(!el)return;
  const p=cfg(),ids=p.friends&&!preference().hidden?state.members.filter(m=>m.id===state.active||memberStatus(m).r?.task==='静坐同伴'):[];
  const html=ids.map(m=>`<figure>${avatar7(m.id)}<figcaption>${E(m.name)}</figcaption></figure>`).join('');
  if(el.dataset.html!==html){el.dataset.html=html;el.innerHTML=html}
 }
 function notify(){
  if(!was)return;
  const a=chatRows.at(-1);if(!a||last===a.id)return;
  const old=last;last=a.id;
  if(!old||a.sender===(identity||state.active)||!cfg().alerts||hush10()||!$('bell12')||Date.now()-Date.parse(a.created_at)>30000)return;
  $('bell12').textContent=member(a.sender)+(a.body==='🌷'?' 送来一朵花 🌷':' 发来消息');
  clearTimeout(ticker);ticker=setTimeout(()=>{if($('bell12'))$('bell12').textContent=''},3700)
 }
 async function wave(){
  if(!cfg().wave||!confirm('向共读聊天室发送一朵花？'))return;
  if(identity){const r=await client.from('yinxiu_chat').insert({body:'🌷'});if(r.error)return toast('发送失败')}
  else if(localStream)broadcastLocal({id:uid(),sender:state.active,body:'🌷',created_at:new Date().toISOString()});
  toast('已送出 🌷')
 }
 function options(){popup10('选择窗景','<div class="scenes12">'+scenes.map(([n,img],i)=>`<button onclick="still12.scene(${i})"><img loading="lazy" src="${img}" alt="">${n}</button>`).join('')+'</div>')}
 function scene(s){
  const old=preference().looks12?.[s];save({s,weather:old?.weather||scenes[s][2],light:old?.light??scenes[s][3]});pop10.close();render()
 }
 function adjust(){
  const p=cfg();
  popup10('光影与陪伴',`<div class="form12"><label>天气<select id="weather12">${opt10(['晴','雨','雪','落叶','星光','炭火','花瓣'],p.weather)}</select></label>
  <label>光线<input id="light12" type="range" min="35" max="108" value="${p.light}" oninput="document.querySelector('.vista12').style.filter='brightness('+this.value+'%)'"></label>
  ${Object.entries({motion:'动态效果（遵循系统和低性能设置）',friends:'一起静坐 · 向成员显示静坐状态与角色',alerts:'消息轻提醒（不显示正文）',wave:'允许向共读聊天室送花'}).map(([k,n])=>`<label><input type="checkbox" id="${k}12" ${p[k]?'checked':''}> ${n}</label>`).join('')}
  <small>隐身时不展示角色。各自的窗景与声音互相独立。</small><button onclick="still12.apply()">保存到这个场景</button></div>`);
  pop10.addEventListener('close',()=>{const el=document.querySelector('.vista12');if(el)el.style.filter='brightness('+cfg().light+'%)'},{once:true})
 }
 function apply(){
  const p=cfg(),look={light:+$('light12').value,weather:$('weather12').value};
  savePref({looks12:{...preference().looks12,[p.s]:look}});
  save({...look,...Object.fromEntries(['motion','friends','alerts','wave'].map(k=>[k,$(k+'12').checked]))});
  pop10.close();render();if(identity)heartbeat()
 }
 return {view,mount,friends,options,scene,adjust,apply,wave,notify,clear:()=>{was=false;last='';clearTimeout(ticker)}}
})();
