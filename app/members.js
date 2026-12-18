'use strict';
const invitation11=location.hash.slice(1).match(/^invite=([a-f0-9]{64})$/);
if(invitation11){
 history.replaceState(null,'',location.pathname);
 authTab(true);$('inviteCode').value=invitation11[1]
}
let checked11='';
async function admin11(){
 if(!identity||!$('admin11'))return;
 const who=identity;
 if(checked11!==who){
 const r=await client.rpc('club_admin11');
 if(identity!==who||r.data!==true)return;
 checked11=who
 }
 if($('admin11'))$('admin11').hidden=false
}
async function invitations11(action11='list',target11=null){
 if(!identity||identity!==checked11)return;
 const who=identity,days11=Number($('days11')?.value||7),uses11=Number($('uses11')?.value||1);
 if(action11==='revoke'&&!confirm('撤销后链接与二维码均立即失效，继续？'))return;
 if($('issue11'))$('issue11').disabled=true;
 const {data,error}=await client.rpc('passes11',{action11,target11,days11,uses11});
 if($('issue11'))$('issue11').disabled=false;
 if(who!==identity)return;
 if(error)return alert('操作失败，请检查管理员权限和迁移状态');
 const url=location.origin+location.pathname+'#invite='+data.code;
 popup10('成员与邀请',`<p>${state.members.map(m=>E(m.name)).join(' · ')}</p>
 <form class="bar10" onsubmit="event.preventDefault();invitations11('issue')"><label>有效天数<input id="days11" type="number" min="1" max="30" required value="${days11}"></label><label>使用次数<input type="number" id="uses11" required min="1" max="20" value="${uses11}"></label><button id="issue11" class="btn">生成邀请码</button></form>
 ${data.code?`<p>明文仅本次显示，请私下发送。</p><div id="qr11"></div>${[data.code,url].map((x,i)=>`<input readonly id="token11${i}" value="${E(x)}"><button onclick="copy11('token11${i}')">复制${i?'链接':'邀请码'}</button>`).join('')}`:''}
 <h3>最近的邀请</h3>${data.items.map(x=>`<p>${new Date(x.issued).toLocaleString()} · 用过 ${x.used}/${x.quota} 次<br>有效至 ${new Date(x.until_at).toLocaleString()}　${x.revoked?'已撤销':x.used>=x.quota?'已用完':Date.parse(x.until_at)<=Date.now()?'已过期':`<button onclick="invitations11('revoke','${x.id}')">撤销</button>`}</p>`).join('')}`);
 if(data.code){const qr=qrcode(0,'M');qr.addData(url);qr.make();$('qr11').innerHTML=qr.createSvgTag(4,16)}
}
async function copy11(k){const el=$(k);el.select();try{await navigator.clipboard.writeText(el.value);el.blur()}catch{alert('请复制已选中的文字')}}
