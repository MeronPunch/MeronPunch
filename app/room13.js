'use strict';
const photos13=(()=>{
 const safe=s=>typeof s==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s);
 const pictures=n=>Array.isArray(n.pics13)?n.pics13.filter(safe):[];
 function row(list,edit=false){return list.map((u,i)=>`<span><button type="button" onclick="photos13.zoom(this)"><img loading="lazy" src="${u}" alt="笔记附图 ${i+1}"></button>${edit?'<button type="button" onclick="this.parentElement.remove()">移除</button>':''}</span>`).join('')}
 function zoom(b){
  const d=document.createElement('dialog');d.className='zoom13';d.innerHTML='<button autofocus>关闭</button><img alt="笔记原图">';d.lastChild.src=b.firstChild.src;d.onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal()
 }
 async function add(input){
  const box=$('images13'),btn=$('modalForm').querySelector('[type=submit]');
  if(box.children.length+input.files.length>3){input.value='';return alert('每篇最多三张图片')}
  btn.disabled=input.disabled=true;box.dataset.busy='1'
  try{
   for(const file of input.files){
    if(file.size>15*1024*1024)throw Error('图片超过 15 MB')
    const img=new Image(),url=URL.createObjectURL(file)
    try{img.src=url;await img.decode()}finally{URL.revokeObjectURL(url)}
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
    let scale=Math.min(1,1440/Math.max(img.width,img.height)),data
    do{
     canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale))
     ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height)
     data=canvas.toDataURL('image/jpeg',.82);scale*=.82
    }while(data.length>200000)
    box.insertAdjacentHTML('beforeend',row([data],true))
   }
  }catch(e){alert('图片处理失败，请使用 15 MB 内的 JPG、PNG 或 WebP')}
  finally{input.value='';input.disabled=false;delete box.dataset.busy;if(box.isConnected)btn.disabled=false}
 }
 return {zoom,add,card:n=>'<div class="pics13">'+row(pictures(n))+'</div>',edit:n=>`<label>添加图片 · 限三张，压缩后书房成员可见<input type="file" multiple accept="image/jpeg,image/png,image/webp" onchange="photos13.add(this)"></label><div class="pics13" id="images13">${row(pictures(n),true)}</div>`,read:()=>[...$('images13').querySelectorAll('img')].map(i=>i.src)}
})()
const room13=(()=>{
 let owner='',drafts=new Map(),active='',focus='',caret=0,wide=false,ratio=53
 const marker='〔纪要〕'
 function now(){
  if(!$('live13'))return
  const t=new Date().toLocaleTimeString('zh-CN',{hour12:false})
  $('now13').textContent=t;$('local13').textContent=t;$('duration13').textContent=$('spent12').textContent
 }
 setInterval(now,1000)
 function resize(v){
  ratio=+v;const box=$('live13');if(!box)return
  box.style.setProperty('--ratio',ratio+'%');$('divider13').value=ratio
 }
 function fit(){
  const box=$('live13'),v=window.visualViewport;if(!box)return
  box.style.setProperty('--vh13',(v?.height||innerHeight)+'px')
  box.style.setProperty('--top13',(v?.offsetTop||0)+'px')
 }
 window.visualViewport?.addEventListener('resize',fit)
 window.visualViewport?.addEventListener('scroll',fit)
 function layout(){
  const box=$('live13');if(!box)return
  fit();resize(ratio);box.classList.toggle('wide13',wide)
  $('expand13').textContent=wide?'退出':'全屏'
  const el=$('chatList');el.scrollTop=el.scrollHeight
 }
 function expand(){wide=!wide;layout()}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&wide&&!document.querySelector('dialog[open]'))expand()})
 function before(){
  focus=['memo13','chatInput'].includes(document.activeElement?.id)?document.activeElement.id:''
  if(focus)caret=$(focus).selectionStart
  if($('memo13'))drafts.set(active,$('memo13').value)
 }
 function after(){
  if(owner!==vault10.who()){owner=vault10.who();drafts.clear();wide=false;focus=''}
  if(!$('live13')){wide=false;return}
  if(active!==meeting12.tag()){active=meeting12.tag();wide=false;focus=''}
  $('memo13').value=drafts.get(active)||'';now();layout();refresh()
  if(focus&&$(focus)){const el=$(focus);el.focus({preventScroll:true});el.setSelectionRange(caret,caret)}
 }
 function refresh(){
  if(!$('log13'))return
  const list=chatRows.filter(x=>x.body.startsWith(meeting12.tag()+marker))
  const html=list.map(x=>`<article><small>${E(member(x.sender))} · ${E(new Date(x.created_at).toLocaleTimeString())}</small> ${x.sender===(identity||state.active)?`<button class="textbutton" onclick="room13.revise('${x.id}')">修改</button> <button class="textbutton" onclick="deleteChat('${x.id}')">撤回</button>`:''}<p>${E(meeting12.text(x.body).slice(marker.length))}</p></article>`).join('')
  if($('log13').innerHTML!==html){$('log13').innerHTML=html;$('log13').scrollTop=$('log13').scrollHeight}
 }
 function revise(id){
  const row=chatRows.find(x=>x.id===id),tag=meeting12.tag()
  if(!row||!tag||row.sender!==(identity||state.active))return
  popup10('修改我的段落','<textarea id="revision13" rows="6" maxlength="1700"></textarea><button id="save13">保存修改</button>')
  $('revision13').value=meeting12.text(row.body).slice(marker.length)
  $('save13').onclick=async()=>{
   const raw=$('revision13').value.trim();if(!raw||tag!==meeting12.tag())return
   const body=tag+marker+raw
   if(identity){
    const {error}=await client.from('yinxiu_chat').update({body,edited_at:new Date().toISOString()}).eq('id',id).eq('body',row.body).select().single()
    if(error)return alert('未能更新，请确认连接或重新打开该段落')
    loadChat()
   }else {row.body=body;refresh()}
   pop10.close()
  }
 }
 async function add(){
  const input=$('memo13'),tag=meeting12.tag(),raw=input.value.trim(),who=identity
  if(!raw||!tag||input.disabled)return
  const body=tag+marker+raw;input.disabled=true
  try{
   if(identity){const {error}=await client.from('yinxiu_chat').insert({body});if(error)throw error}
   else if(localStream)broadcastLocal({body,id:uid(),sender:state.active,created_at:new Date().toISOString()})
   else throw Error()
   if(who!==identity)return
   if(drafts.get(tag)?.trim()===raw)drafts.delete(tag)
   if(tag===meeting12.tag()&&$('memo13')?.value.trim()===raw)$('memo13').value=''
   if(identity)await loadChat()
  }catch{alert('记录未同步，请保留文字并重试')}finally{input.disabled=false}
 }
 async function exportAll(format){
  const tag=meeting12.tag(),who=identity,m=meeting12.current()
  if(!tag)return
  try{
   let rows=[]
   if(who){
    toast('正在读取本期记录')
    for(let i=0;;i+=200){
     const {data,error}=await client.from('yinxiu_chat').select('*').like('body',tag.replaceAll('_','\\_')+'%').order('created_at').order('id').range(i,i+199)
     if(error||who!==identity||tag!==meeting12.tag())throw Error()
     rows.push(...data);if(data.length<200)break
    }
   }else rows=chatRows.filter(x=>x.body.startsWith(tag))
   const lines=rows.map(x=>new Date(x.created_at).toLocaleString()+'  '+member(x.sender)+'\n'+meeting12.text(x.body))
   document12(format,m.title+' · 会议记录',[m.date,m.topics,'累计时长 '+$('spent12').textContent,'共同纪要',m.record,'本期文字讨论与现场记录',...lines])
  }catch{alert('读取未完成，请在原会议中重试')}
 }
 return {before,after,refresh,resize,expand,revise,add,exportAll,marker}
})()
