'use strict';
const papers=[['village','月下山城'],['room','壁炉书房'],['morning','晴日书房'],['attic','樱花阁楼'],['plain','主题底色'],['custom','我的图片']];
let registering=false, profiles=[],wallPosts=[],visiting='',spaceTicket=0,posting=false;
function authTab(up){
 registering=up;$('recover91').hidden=up;if(up)$('bind91').value='';
 $('registerFields').disabled=$('registerFields').hidden=!up;
 $('authIn').classList.toggle('secondary',up);
 $('authUp').classList.toggle('secondary',!up);
 $('loginPassword').autocomplete=up?'new-password':'current-password';
 $('loginPassword').minLength=up?10:1;
 $('loginPassword').placeholder=up?'至少 10 位，最多 72 字节':'你的密码';
 $('loginSubmit').textContent=up?'注册并登录':'进入书房';
 authMessage('');
}
async function authenticate(ev){
 ev.preventDefault();
 if(!registering)return login5(ev);
 if($('loginSubmit').disabled)return;
 const username=$('loginName').value.trim().toLowerCase(),password=$('loginPassword').value,
 nickname=$('signupNick').value.trim(),invite=$('inviteCode').value.trim();
 if(!nickname||!/^[a-f0-9]{64}$/.test(invite))return authMessage('请填写昵称和完整的 64 位邀请码');
 $('loginSubmit').disabled=true;
 try{
  configClient(site93||{url:$('loginUrl').value.trim(),key:$('loginKey').value.trim()});
  const {data,error}=await client.functions.invoke('register',{body:{username,password,nickname,invite}});
  if(error||!data?.ok)throw Error('注册失败，请核对邀请码、用户名、密码和注册服务。');
  $('inviteCode').value='';authTab(false);$('bind91').value=invite;
 }catch(err){authMessage(err.message);return}
 finally{$('loginSubmit').disabled=false}
 await login5(ev);
}
function clearSpaces(){profiles=[];wallPosts=[];visiting='';spaceTicket++}
function profileOf(id){
 const p=identity?profiles.find(x=>x.owner===id):prefs[id]?.space9;
 return p||{owner:id,nickname:member(id),skin:'village',visibility:identity&&id!==identity?'private':'club'};
}
function skinOf(p){return papers.some(x=>x[0]===p.skin)?p.skin:'village'}
function currentWall(){return visiting&&state.members.some(m=>m.id===visiting)?visiting:state.active}
function mySpace(){visiting='';go('space')}
function visit(id){visiting=id;go('space')}
async function loadSpaces(){
 const actor=identity,wall=currentWall(),ticket=++spaceTicket;
 if(!actor)return;
 try{
 const result=await client.from('yx_profiles').select('*').in('owner',[actor,wall]);
 if(ticket!==spaceTicket||identity!==actor)return;
 if(result.error)throw result.error;
 profiles=result.data||[];
 if(page==='space'){
 const rows=await client.from('yx_posts').select('*').eq('wall',wall).order('created_at',{ascending:false}).limit(100);
 if(ticket!==spaceTicket||identity!==actor)return;
 if(rows.error)throw rows.error;
 wallPosts=rows.data||[];
 }
 if(!$('modal').open)render();else paintPaper();
 }catch(e){toast('个人空间载入失败：'+e.message)}
}
function editSpace(){
 const owner=state.active,p=profileOf(owner);
 if(identity&&!profiles.some(x=>x.owner===owner)){loadSpaces();return toast('正在读取个人资料，请稍后重试')}
 wallAsset=p.wallpaper||'';wallLoading=false;wallSeq++;openModal('我的资料',inp('nickname','昵称',p.nickname,'text','required maxlength="30"')+
 inp('portrait','头像文字或表情',p.portrait||'','text','maxlength="12"')+
 area('bio','个人签名',p.bio||'',3,'maxlength="300"')+
 inp('favorite','我的推荐书',p.favorite||'','text','maxlength="150"')+
 '<div class="formrow"><label>自定义壁纸（JPEG、PNG、WebP）</label><input type="file" accept="image/jpeg,image/png,image/webp" onchange="wallpaperFile(this.files[0])"><small id="wallFileInfo">图片会随空间可见性分享，请使用有权使用的图片。</small></div>'+
 '<div class="samples"><i></i><i></i><i></i></div>'+sel('skin','整站背景与空间封面',papers,p.skin)+
 sel('visibility','个人空间与留言板',[['club','书房成员可见'],['private','仅自己可见']],p.visibility)+
 '<small>昵称仍会在共读记录和聊天室显示。</small>',d=>{
 const values=Object.fromEntries(['nickname','portrait','bio','favorite','skin','visibility'].map(k=>[k,String(d.get(k)||'').trim()]));
 if(!values.nickname){toast('请填写昵称');return false}
 if(wallLoading){toast('正在处理图片');return false}
 if(values.skin==='custom'&&!wallAsset){toast('请先选择图片');return false}
 values.wallpaper=values.skin==='custom'?wallAsset:'';
 persistSpace(owner,values);return false;
 });
}
async function persistSpace(owner,values){
 if(owner!==state.active||posting)return;
 posting=true;
 try{
 if(identity){
 if(dirty||busy||conflict)throw Error('请先完成书架同步');
 const {error}=await client.from('yx_profiles').update(values).eq('owner',owner).select().single();
 if(error)throw error;
 if(identity!==owner)return;
 profiles=[...profiles.filter(x=>x.owner!==owner),{owner,...values}];
 }else savePref({space9:{owner,...values}});
 state.members.find(x=>x.id===owner).name=values.nickname;
 closeModal();visiting='';
 if(identity){await syncRoom();render()}else save();
 toast('个人资料已保存');
 }catch(e){toast(e.message)}finally{posting=false}
}
function localWall(id){return prefs[id]?.wall9||[]}
function setWall(id,rows){
 prefs[id]={...prefs[id],wall9:rows};
 if(persistent)shelfStorage.setItem(THEMEKEY,JSON.stringify(prefs));
 render();
}
async function wallAction(id){
 const wall=currentWall(),body=$('post9')?.value.trim();
 if(posting||(!id&&!body))return;
 posting=true;
 try{
 if(identity){
 const table=client.from('yx_posts');
 const {error}=await (id?table.delete().eq('id',id):table.insert({wall,body}));
 if(error)throw error;
 if(!id&&$('post9'))$('post9').value='';
 await loadSpaces();
 }else{
 const rows=localWall(wall);
 if(id)setWall(wall,rows.filter(x=>x.id!==id||(x.author!==state.active&&wall!==state.active)));
 else setWall(wall,[{id:uid(),body,wall,author:state.active,created_at:new Date().toISOString()},...rows]);
 }
 }catch(e){toast('操作失败：'+e.message)}finally{posting=false}
}
function spacePage(){
 const id=currentWall(),p=profileOf(id),mine=id===state.active;
 const switcher=`<div class="spaceTools"><button class="btn" onclick="mySpace()">我的空间</button>
 <select aria-label="访问成员空间" onchange="visit(this.value)">${state.members.map(m=>`<option value="${E(m.id)}" ${id===m.id?'selected':''}>${E(m.name)}</option>`).join('')}</select>
 <button class="btn secondary" onclick="loadSpaces()">刷新</button></div>`;
 if(!mine&&p.visibility==='private')return switcher+empty('此空间仅本人可见');
 const rows=identity?wallPosts.filter(x=>x.wall===id):localWall(id);
 return switcher+`<section class="profile9" data-skin="${skinOf(p)}"><div class="profileFace">${image94(id)|| (p.portrait?E(p.portrait):avatar7(id))}</div>
 <div><h1>${E(member(id))}</h1><div>${E(p.bio)}</div></div>
 ${mine?'<button class="btn secondary" onclick="editSpace()">编辑资料</button> <button class="btn secondary" onclick="photo94()">换头像</button>':''}</section>
 <div class="spaceGrid"><aside class="panel"><h3>我的书单</h3><p>${E(p.favorite||'暂无推荐')}</p>
 ${state.books.filter(b=>pct(b,id)>0).map(b=>`<p>${E(b.title)} · ${pct(b,id)}%</p>`).join('')}
 </aside><section class="panel"><h3>动态与留言</h3><textarea id="post9" maxlength="1500" rows="3" placeholder="${mine?'写一条动态':'给对方留言'}"></textarea>
 <button class="btn" onclick="wallAction()">${mine?'发布动态':'留言'}</button>
 ${rows.map(x=>`<article class="post9"><b>${E(member(x.author))}</b> <small>${E(new Date(x.created_at).toLocaleString())}</small><p>${E(x.body)}</p>
 ${mine||x.author===state.active?`<button class="textbutton" onclick="wallAction('${E(x.id)}')">删除</button>`:''}</article>`).join('')}</section></div>`;
}
function paintPaper(){
 const p=profileOf(state.active);
 document.body.dataset.skin=skinOf(p);
 customPaper(document.body,p);
 const el=document.querySelector('.profile9');
 if(el)customPaper(el,profileOf(currentWall()));
 document.body.dataset.route=page;
 if(p.portrait)$('avatar').textContent=p.portrait;
 if(image94(state.active))$('avatar').innerHTML=image94(state.active);
 season94();now94();
}
navs.splice(1,0,['space','个人空间','M5 21v-3a7 7 0 0 1 14 0v3 M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0']);
morePages.space=spacePage;
const original9=render;
render=function(){
 const draft=$('post9')?.value,owner=$('post9')?.dataset?.wall;
 original9();paintPaper();
 if($('post9')){if(draft&&owner===currentWall())$('post9').value=draft;$('post9').dataset.wall=currentWall()}
};
let wallAsset='',wallLoading=false,wallSeq=0;
function customPaper(el,p){
 const raw=p.wallpaper||'';
 el.style.setProperty('--user-image',p.skin==='custom'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(raw)?'url("'+raw+'")':'var(--village)');
}
async function wallpaperFile(file){
 if(!file)return;
 const seq=++wallSeq;wallLoading=true;
 try{
 if(file.size>12000000||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('请选择 12 MB 以下的 JPEG、PNG 或 WebP');
 const bitmap=await createImageBitmap(file);
 if(wallSeq!==seq){bitmap.close();return}
 const cv=document.createElement('canvas'),scale=Math.min(1,1520/bitmap.width,1100/bitmap.height);
 cv.width=Math.max(1,Math.round(scale*bitmap.width));cv.height=Math.max(1,Math.round(scale*bitmap.height));
 cv.getContext('2d').drawImage(bitmap,0,0,cv.width,cv.height);bitmap.close();
 let data=cv.toDataURL('image/jpeg',.84);
 if(data.length>650000)data=cv.toDataURL('image/jpeg',.55);
 if(data.length>650000)throw Error('图片压缩后仍太大，请选择更小的图片');
 wallAsset=data;$('f_skin').value='custom';$('wallFileInfo').textContent='图片已就绪，保存后生效';
 }catch(e){if($('wallFileInfo'))$('wallFileInfo').textContent=e.message}
 finally{if(seq===wallSeq)wallLoading=false}
}
function localMember(){
 if(identity||!localPreview)return;
 openModal('本机成员',inp('nick','昵称','','text','required maxlength="30"')+'<small>仅供本机阅读或体验，不创建云端账号。</small>',d=>{
 const name=d.get('nick').trim();if(!name)return false;
 const id='local_'+uid();state.members.push({id,name});state.active=id;
 });
}
