'use strict';
let quote11=null,hold11,filter11='',limit11=100;
function reply11(i){
 quote11=chatRows[i]?.id||null;draft11();$('chatInput')?.focus()
}
function draft11(){
 const d=$('quote11');if(!d)return;
 const a=chatRows.find(x=>x.id===quote11);
 d.hidden=!quote11;d.innerHTML='<button type="button" onclick="reply11(-1)">取消引用</button> '+(a?E(member(a.sender)+' · '+meeting12.text(a.body).slice(0,65)):'原消息不可用')
}
function jump11(id){
 const row=$('msg-'+id);
 if(!row)return alert('原消息不在已载入范围，请清除搜索或加载更早记录');
 row.scrollIntoView({block:'center',behavior:animate96()?'smooth':'instant'});
 row.animate([{background:'#ffca65'},{background:'transparent'}],1300)
}
function actions11(i){
 const a=chatRows[i];if(!a)return;
 popup10('消息',`<p>${E(meeting12.text(a.body))}</p><button id="copyMsg11">复制</button> <button id="replyMsg11">引用回复</button>${identity===a.sender?'<button id="editMsg11">编辑</button>':''}`);
 $('copyMsg11').onclick=async()=>{try{await navigator.clipboard.writeText(meeting12.text(a.body));pop10.close()}catch{alert('请长按复制文字')}};
 $('replyMsg11').onclick=()=>{pop10.close();quote11=a.id;draft11();$('chatInput')?.focus()};
 if($('editMsg11'))$('editMsg11').onclick=async()=>{
 const text=prompt('修改消息',meeting12.text(a.body))?.trim();if(!text||text===a.body)return;
 const {error}=await client.from('yinxiu_chat').update({body:meeting12.prefix(a.body)+text,edited_at:new Date().toISOString()}).eq('id',a.id).select().single();
 if(error)return alert('未能修改');pop10.close();loadChat()
 }
}
updateChat=function(){if(page==="silence")still12.notify();
 room13.refresh();const el=$('chatList');if(!el)return;draft11();
 const near=el.scrollHeight-el.scrollTop-el.clientHeight<70,top=el.scrollTop;
 const html=chatRows.map((x,i)=>{
 if((meeting12.tag()&&meeting12.text(x.body).startsWith(room13.marker))||meeting12.prefix(x.body)!==meeting12.tag()||!meeting12.text(x.body).includes(filter11))return '';
 const original=x.reply_id&&chatRows.find(r=>r.id===x.reply_id);
 const quote=original?`<button class="reference11" onclick="jump11('${original.id}')">${E(member(original.sender))}<br>${E(meeting12.text(original.body).slice(0,100))}</button>`:x.quoted?'<small>原消息已撤回或不在可见范围</small>':'';
 return `<div id="msg-${x.id}" class="chatmsg ${x.sender===(identity||state.active)?'mine':''}" oncontextmenu="event.preventDefault();actions11(${i})" ontouchstart="hold11=setTimeout(()=>actions11(${i}),550)" ontouchmove="clearTimeout(hold11)" ontouchend="clearTimeout(hold11)">
 <small class="sender94"><button class="textbutton" onclick="visit('${E(x.sender)}')">${face94(x.sender)}${E(member(x.sender))}</button> ${new Date(x.created_at).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})} ${x.edited_at?'已编辑':''}</small>
 <section class="bubble11">${quote}<div>${E(meeting12.text(x.body))}</div></section>
 <button class="textbutton" onclick="reply11(${i})">回复</button> <button class="textbutton" onclick="actions11(${i})">•••</button>
 ${x.sender===(identity||state.active)?`<button class="textbutton" onclick="deleteChat('${x.id}')">撤回</button>`:''}</div>`
 }).join('')||'<small>暂无匹配消息</small>';
 const result=(identity&&chatRows.length>=limit11&&limit11<1000?'<button onclick="limit11+=100;loadChat()">更早消息</button>':'')+html+E(lastChatError);
 if(el.last11!==result){el.innerHTML=result;el.last11=result;el.scrollTop=near?el.scrollHeight:top}
}
