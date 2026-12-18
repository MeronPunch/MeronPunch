'use strict';
// Signalling only through an RLS table. Media is never written to storage.
const voice11=(()=>{
 let peer,stream,call,incoming,busy=false,connected=false,locked=false,token=0,muted=false,ptt=false;
 const out=new Audio(),panel=document.createElement('aside');
 out.autoplay=true;panel.id='voice11';panel.className='d10';panel.hidden=true;document.body.append(panel);
 function menu(){
 if(peer)return panel.hidden=false;
 popup10('私人语音',`<p>双方同意后直接传输声音。通话会向对方暴露网络地址，连接信息会暂存于书房数据库。不录音。未配置中继，跨网络可能无法接通。</p>
 <label>麦克风<select id="mic11"><option value="">系统默认</option></select></label>${state.members.filter(m=>m.id!==identity).map(m=>`<button onclick="voice11.dial('${E(m.id)}')">呼叫 ${E(m.name)}</button>`).join('')||'暂无其他成员'}`);
 navigator.mediaDevices?.enumerateDevices().then(ds=>ds.filter(d=>d.kind==='audioinput'&&d.deviceId).forEach((d,i)=>$('mic11')?.add(new Option(d.label||'设备 '+(i+1),d.deviceId)))).catch(()=>{})
 }
 function paint(label){
 panel.hidden=false;panel.innerHTML=`<small id="signal11">${E(label)}</small><div><button onclick="voice11.mute(this)">关麦</button><button onclick="voice11.listen(this)">静音</button><button onclick="voice11.ptt(this)">自由麦</button><button id="hold11" hidden>按住说话</button><button onclick="voice11.end()">挂断</button></div><input aria-label="通话音量" type="range" value="100" oninput="voice11.volume(this.value)">`;
 $('hold11').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);enable(true)};
 $('hold11').onlostpointercapture=()=>enable(false)
 }
 function enable(down=false){stream?.getAudioTracks().forEach(t=>t.enabled=!muted&&(!ptt||down))}
 async function end(msg=''){
 token++;const id=call?.id||incoming?.id;call=incoming=null;connected=busy=muted=ptt=false;
 const old=peer;peer=null;old?.close();stream?.getTracks().forEach(t=>t.stop());stream=null;out.srcObject=null;out.muted=false;panel.hidden=true;panel.innerHTML='';
 if(msg)toast(msg);
 if(id&&identity)await client.from('calls11').delete().eq('id',id)
 }
 async function gather(pc,desc){
 await pc.setLocalDescription(desc);
 if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{const t=setTimeout(resolve,5000);pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);resolve()}}});
 if(!pc.localDescription.sdp.includes('candidate:'))throw Error('noICE');
 return JSON.stringify(pc.localDescription)
 }
 async function dial(id,answer=false){
 if(peer||busy||!identity)return;
 const device=$('mic11')?.value,inv=answer?incoming:null;
 if(answer&&!inv)return;
 if(!confirm('允许本次语音开启麦克风并与对方直连？对方可能看到你的网络地址。'))return;
 const key=++token;busy=true;pop10.close();paint('正在连接…');
 try{
 const media=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,...(device?{deviceId:{exact:device}}:{})}});
 if(key!==token){media.getTracks().forEach(t=>t.stop());return}
 stream=media;enable();
 const pc=peer=new RTCPeerConnection({iceServers:window.CLUB_ICE||[]});
 stream.getTracks().forEach(t=>pc.addTrack(t,stream));
 pc.ontrack=e=>{if(peer===pc){out.srcObject=e.streams[0];out.play().catch(()=>{const b=document.createElement('button');b.textContent='点按接听声音';b.onclick=()=>out.play();panel.append(b)})}};
 pc.onconnectionstatechange=()=>{
 if(peer!==pc)return;
 connected=pc.connectionState==='connected';put95('signal11',connected?'通话中 · '+member(id):'连接中 · '+pc.connectionState);
 if(pc.connectionState==='failed')end('语音连接失败，请检查网络或中继设置')
 };
 if(inv)await pc.setRemoteDescription(JSON.parse(inv.offer));
 const desc=await gather(pc,inv?await pc.createAnswer():await pc.createOffer());
 if(key!==token)return;
 const db=client.from('calls11');
 const result=await (inv?db.update({answer:desc}).eq('id',inv.id):db.insert({peer:id,offer:desc})).select().single();
 if(result.error)throw result.error;
 if(key!==token)return client.from('calls11').delete().eq('id',result.data.id);
 call=result.data;incoming=null;busy=false;
 if(!connected)put95('signal11',inv?'接通中':'等待接听')
 }catch(e){if(key===token)end(e.message==='noICE'?'当前网络无法直连，请更换网络或配置中继':'未能建立通话，请检查麦克风、网络和数据库权限')}
 }
 async function poll(){
 if(!identity||busy||locked||(!call&&document.hidden))return;
 locked=true;const key=token,who=identity;
 try{
 const db=client.from('calls11');
 const {data,error}=await (call?db.select('*').eq('id',call.id):db.select('*').eq('peer',who).is('answer',null).gt('created',new Date(Date.now()-90000).toISOString()).order('created',{ascending:false}).limit(1));
 if(key!==token||identity!==who)return;
 if(error){if(call)put95('signal11','信令连接异常，重试中');return}
 const row=data[0];
 if(call){
 if(!row||(!connected&&Date.now()-Date.parse(row.created)>115000))return end('通话结束');
 if(row.answer&&!peer.remoteDescription)await peer.setRemoteDescription(JSON.parse(row.answer))
 }else if(row&&!hush10()){
 incoming=row;panel.hidden=false;panel.innerHTML=`来自 ${E(member(row.sender))} 的语音邀请 <button onclick="voice11.accept()">接听</button><button onclick="voice11.end()">拒绝</button>`
 }else if(incoming)end()
 }catch{if(key===token)end('语音连接中断')}finally{locked=false}
 }
 setInterval(poll,4500);window.addEventListener('pagehide',()=>end());window.addEventListener('blur',()=>enable());
 return {menu,dial,end,accept:()=>incoming&&dial(incoming.sender,true),mute:b=>{muted=!muted;enable();b.textContent=muted?'开麦':'关麦'},listen:b=>{out.muted=!out.muted;b.textContent=out.muted?'恢复声音':'静音'},volume:v=>out.volume=v/100,ptt:b=>{ptt=!ptt;enable();$('hold11').hidden=!ptt;b.textContent=ptt?'按键麦':'自由麦'}}
})();
