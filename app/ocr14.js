'use strict';
const ocr14=(()=>{
 const path=new URL('ocr/',document.baseURI).href
 const entry='<div class="scanEntry"><button type="button" class="btn secondary" onclick="ocr14.open()">拍照摘抄</button><small>本机识别 · 默认只存文字</small></div>'
 let loading
 function init(){
  if(!loading)loading=new Promise((ok,no)=>{
   const s=document.createElement('script');s.src=path+'tesseract.min.js';s.onload=ok;s.onerror=()=>{loading=null;no(Error())};document.head.append(s)
  })
  return loading
 }
 function open(){
  const dest=$('f_content'),box=$('images13'),d=document.createElement('dialog')
  d.className='scan14'
  d.innerHTML=`<header><strong>拍照摘抄</strong><button id="leave">关闭</button></header>
  <div class="scanGrid"><section>
  <div class="scanTools"><label>选择图片<input hidden type="file" accept="image/*" id="pick"></label><label>拍照<input hidden type="file" accept="image/*" capture="environment" id="camera"></label><button id="rotate" disabled>旋转</button><button id="reset" disabled>全页</button></div>
  <div id="paper14"><canvas hidden></canvas><small>选择一张书页，也可以直接粘贴截图</small></div>
  <small>在图上拖动框选。识别前请让文字朝上。</small></section>
  <section><div class="scanTools"><select id="language" aria-label="文字和方向"><option value="chi_sim">简体中文</option><option value="chi_tra">繁體中文</option><option value="jpn">日文横排</option><option value="jpn_vert">日文竖排</option><option value="chi_sim_vert">简体竖排</option><option value="chi_tra_vert">繁体竖排</option><option value="eng">English</option></select><button id="run" disabled>识别文字</button></div>
  <small role="status" id="progress">照片在本机处理，初次加载语言包需要联网。</small>
  <textarea id="proof" rows="8" aria-label="识别结果" placeholder="在这里对照原文校正错字、标点和换行"></textarea>
  <div class="scanTools"><button id="join">合并段内换行</button><button id="spaces">清理字间空格</button><button id="undo">撤销整理</button></div>
  <select id="keep" aria-label="保存方式"><option value="text">仅文字</option><option value="both">文字和选区图片</option><option value="pic">仅选区图片</option></select>
  <button id="apply">追加到笔记</button><small>附图会压缩，每篇最多三张。保存笔记后书房成员可见。</small></section></div>`
  document.body.append(d);d.showModal()
  const q=k=>d.querySelector('#'+k),c=d.querySelector('canvas'),g=c.getContext('2d'),msg=t=>q('progress').textContent=t
  let source,rect,origin,worker,prev=[],busy=false,stamp=0
  function paint(){
   g.drawImage(source,0,0)
   if(rect){const [x,y,w,h]=rect;g.fillStyle='#18282077';g.beginPath();g.rect(0,0,c.width,c.height);g.rect(x,y,w,h);g.fill('evenodd');g.strokeStyle='#dc9027';g.lineWidth=Math.max(2,c.width/180);g.strokeRect(x,y,w,h)}
  }
  function lock(v){
   busy=v
   for(const a of d.querySelectorAll('button:not(#leave),input,textarea,select'))a.disabled=v
   for(const a of ['rotate','reset','run'])q(a).disabled=v||!source
  }
  async function read(f){
   if(!f||busy)return
   if(q('proof').value&&!confirm('换图将清空本次校对，继续吗？'))return
   const im=new Image(),url=URL.createObjectURL(f);lock(true)
   try{
    im.src=url;await im.decode();if(!d.open)return
    const r=Math.min(1,3200/Math.max(im.width,im.height))
    source=document.createElement('canvas');c.width=source.width=Math.max(1,Math.round(im.width*r));c.height=source.height=Math.max(1,Math.round(im.height*r))
    const ctx=source.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height)
    rect=null;paint();c.hidden=false;c.nextElementSibling.hidden=true;prev=[];q('proof').value='';msg('确认语言与方向后，点识别文字。')
   }catch{msg('图片无法打开，请试试 JPG 或 PNG。')}finally{URL.revokeObjectURL(url);lock(false)}
  }
  for(const k of ['pick','camera'])q(k).onchange=e=>{read(e.target.files[0]);e.target.value=''}
  d.onpaste=e=>{if(e.clipboardData.files.length){e.preventDefault();read(e.clipboardData.files[0])}}
  const pos=e=>{const b=c.getBoundingClientRect();return [Math.min(c.width,Math.max(0,(e.clientX-b.left)*c.width/b.width)),Math.min(c.height,Math.max(0,(e.clientY-b.top)*c.height/b.height))]}
  c.onpointerdown=e=>{if(busy)return;c.setPointerCapture(e.pointerId);origin=pos(e)}
  c.onpointermove=e=>{if(!origin||busy)return;const [a,b]=origin,[x,y]=pos(e);rect=[Math.min(x,a),Math.min(y,b),Math.abs(a-x),Math.abs(b-y)].map(Math.round);paint()}
  c.onpointerup=c.onpointercancel=()=>{origin=null;if(rect&&(rect[2]<15||rect[3]<15)){rect=null;paint()}}
  q('reset').onclick=()=>{rect=null;paint()}
  q('rotate').onclick=()=>{
   const a=document.createElement('canvas');a.width=c.width=source.height;a.height=c.height=source.width
   const ctx=a.getContext('2d');ctx.translate(a.width,0);ctx.rotate(Math.PI/2);ctx.drawImage(source,0,0);source=a;rect=null;paint()
  }
  function crop(){
   const [x,y,w,h]=rect||[0,0,c.width,c.height],a=document.createElement('canvas')
   a.width=w+32;a.height=h+32
   const ctx=a.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,a.width,a.height);ctx.drawImage(source,x,y,w,h,16,16,w,h);return a
  }
  q('run').onclick=async()=>{
   if(!source||busy||q('proof').value&&!confirm('重新识别将替换当前校对内容，继续吗？'))return
   const lang=q('language').value,token=++stamp;lock(true);msg('正在加载本地识别引擎…')
   try{
    await init();if(!d.open)return
    const w=await Tesseract.createWorker(lang,1,{corePath:path,workerPath:path+'worker.min.js',workerBlobURL:false,langPath:path,gzip:false,errorHandler:()=>{},logger:m=>{if(m.status==='recognizing text')msg('识别中 '+Math.round(m.progress*100)+'%')}})
    if(!d.open||token!==stamp){w.terminate();return}
    worker=w
    await w.setParameters({tessedit_pageseg_mode:lang.endsWith('_vert')?'5':'6'})
    const {data}=await w.recognize(crop())
    q('proof').value=data.text.trim();prev=[];msg(data.text.trim()?'请对照图片校对，尤其注意标点。':'没有读到文字，请调整选区、语言或方向。')
   }catch{msg('识别失败，请检查网络或缩小选区重试。也可以手动录入。')}
   finally{worker?.terminate();worker=null;lock(false)}
  }
  q('join').onclick=()=>{const t=q('proof');prev.push(t.value);t.value=t.value.replace(/([^\n])\n(?!\n)/g,q('language').value==='eng'?'$1 ':'$1')}
  q('spaces').onclick=()=>{const t=q('proof');prev.push(t.value);t.value=t.value.replace(/([\u3400-\u9fff\u3040-\u30ff])[ \t]+(?=[\u3400-\u9fff\u3040-\u30ff])/g,'$1')}
  q('undo').onclick=()=>{if(prev?.length)q('proof').value=prev.pop()}
  q('apply').onclick=async()=>{
   const mode=q('keep').value,t=q('proof').value.trim()
   if(mode!=='pic'&&!t)return msg('请先识别或填写文字。')
   if(!dest.isConnected||!box.isConnected)return d.close()
   if(mode!=='text'){
    if(!source)return msg('请先选择图片。')
    if(box.children.length>=3)return msg('附图已满，仍可选择仅文字。')
    lock(true);const count=box.children.length
    try{
     const blob=await new Promise(r=>crop().toBlob(r,'image/jpeg',.95))
     if(!d.open||!box.isConnected)return
     await photos13.add({files:[blob]})
     if(box.children.length<=count)return msg('附图未成功，请重试。')
    }finally{lock(false)}
   }
   if(mode!=='pic'){dest.value+=(dest.value?'\n\n':'')+t;dest.dispatchEvent(new Event('input',{bubbles:true}))}
   d.close();dest.focus()
  }
  q('leave').onclick=()=>d.close()
  d.onclose=()=>{stamp++;worker?.terminate();source=null;d.remove()}
  lock(false)
 }
 return {entry,open}
})()
