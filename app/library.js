'use strict';
function modes10(){
 return `<div class="bar10 d10">${['封面','书脊','目录','时间线'].map(v=>`<button aria-pressed="${(preference().mode10||'封面')===v}" onclick="savePref({mode10:'${v}'});render()">${v}</button>`).join('')}<button onclick="kind10='私藏书';go('desk')">查看私藏书</button></div>`
}
function editions10(list){
 const mode=preference().mode10;
 if(!list.length)return empty('没有符合条件的书籍');
 if(mode==='书脊')return '<div class="spines10">'+list.map(b=>`<button style="--spine:${['#905947','#315444','#38596d','#8d642f','#544261'][+b.color]||'#594839'}" onclick="detail('${E(b.id)}')">${E(b.title)}　<small>${E(b.author)}</small></button>`).join('')+'</div>';
 if(mode==='时间线')list.sort((a,b)=>b.start.localeCompare(a.start));
 if(['目录','时间线'].includes(mode))return '<section class="panel d10 directory10">'+list.map(b=>`<article class="entry10"><small>${E(b.start)} · ${E(b.author)} · ${E(b.translator)}　${E(b.publisher)} ${E(b.published)}</small><div class="bar10"><button onclick="detail('${E(b.id)}')">${E(b.title)}　${pct(b,state.active)}%</button><button onclick="copyBook10('${E(b.id)}')">私人评分与心情</button><button onclick="again10('${E(b.id)}')">重读 · ${(b.reads10?.[state.active]?.length||0)+1}</button></div></article>`).join('')+'</section>';
 return list.map(bookCard).join('')
}
function again10(id){
 const b=book(id),who=state.active;if(!b?.progress[who]?.value)return toast('请先记录当前进度');
 if(!confirm('保留这轮进度，从头开始重读？'))return;
 b.reads10={...b.reads10,[who]:[...(b.reads10?.[who]||[]),{...b.progress[who],end:today()}]};
 b.progress[who]={date:today(),value:0};save()
}
function copyBook10(id){
 const b=book(id),a=live10().find(a=>a.type==='私藏书'&&a.book===id);
 if(a)return edit10(a.id);
 const {title,author,publisher,isbn,translator,published}=b;
 create10('私藏书',{title,author,publisher,isbn,translator,year:published?.slice(0,4),book:id,progress:(b.progress[state.active]?.value||0)+' / '+b.total})
}
async function scan10(file){
 if(!file)return;
 let bmp;const target=$('f_isbn');
 try{
 bmp=await createImageBitmap(file);
 const items=await new BarcodeDetector({formats:['ean_13']}).detect(bmp);
 const r=items.find(x=>/^97[89]\d{10}$/.test(x.rawValue));
 if(!r)throw Error();if(target!==$('f_isbn'))return;target.value=r.rawValue;findCovers()
 }catch{alert('未识别 ISBN，请手动录入。')}finally{bmp?.close()}
}
const priorBook10=openBook;
openBook=function(id){
 priorBook10(id);
 const b=book(id);$('modalBody').insertAdjacentHTML('beforeend',inp('translator','译者',b?.translator||'')+('BarcodeDetector'in window?'<label>拍摄或上传 ISBN 条码<input type="file" accept="image/*" capture="environment" onchange="scan10(this.files[0])"></label>':''));
 const form=$('modalForm'),submit=form.onsubmit;
 form.onsubmit=e=>{
 const code=$('f_isbn').value.replace(/[^\dX]/gi,''),name=$('f_title').value.trim();
 if(!id&&state.books.some(x=>code?String(x.isbn||'').replace(/[^\dX]/gi,'')===code:x.title===name)&&!confirm('书架上已有相同书号或书名。仍作为新版本加入？')){e.preventDefault();return}
 submit(e)
 }
};
function media10(a){
 return `<details><summary>图片摘抄与语音附件</summary><label>图片 · 本机压缩<input type="file" accept="image/jpeg,image/png,image/webp" onchange="attach10(this.files[0],false)"></label>
 <label>音频 · 2 MB 以内<input type="file" accept="audio/*" onchange="attach10(this.files[0],true)"></label><p>附件保存在私人档案及其 JSON 副本中。文字导出不含附件。</p>
 <div id="media10">${mediaBody10(a)}</div></details>`
}
function mediaBody10(a){
 return (/^data:image\/jpeg;base64,[\w+/=]+$/.test(a.image)?`<img alt="图片摘抄" style="width:100%;max-height:52vh;object-fit:contain" src="${E(a.image)}">`:'')+(/^data:audio\/[\w.+-]+;base64,[\w+/=]+$/.test(a.audio)?`<audio style="max-width:100%" controls src="${E(a.audio)}"></audio>`:'')
}
async function attach10(file,sound){
 if(!file)return;const a=current10;
 try{
 if(file.size>(sound?2:12)*1024**2)throw Error('附件过大');
 let s;
 if(sound){
 if(!/^audio\/[\w.+-]+$/.test(file.type))throw Error('格式无法识别');
 s=await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(file)})
 }else{
 const bmp=await createImageBitmap(file),cv=document.createElement('canvas'),scale=Math.min(1,1400/Math.max(bmp.width,bmp.height));
 cv.width=bmp.width*scale;cv.height=bmp.height*scale;cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);bmp.close();s=cv.toDataURL('image/jpeg',.8)
 }
 if(current10!==a)return;a[sound?'audio':'image']=s;$('media10').innerHTML=mediaBody10(a);vault10.schedule()
 }catch(e){alert(e.message||'附件导入失败')}
}
