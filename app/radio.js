'use strict';
const radio10=(()=>{
 const tracks=tracks12.slice(),built=tracks.length;
 const sounds=[['窗雨','audio/rain.mp3','cori · 公有领域'],['蒸汽列车','audio/train.mp3','David Lawrence · 公有领域'],['木柴篝火','audio/fire.wav.mp3','Dma62 · CC0']];
 let channel='Lo-Fi',ctx,bass,treble,limiter,levels={},owner='',mode='列表循环',pos=0,up=1,bag=[],favs=[],nap,until=0,error='',busy=0;
 const nodes=[tracks[0],...sounds].map((t,i)=>{const a=new Audio();a.preload='none';a.loop=i>0;a.src=t[1];a.onerror=()=>{error='无法加载 '+(i?sounds[i-1][0]:tracks[pos][0])+'，请检查网络和曲库文件。';refresh()};return a});
 const pool=()=>tracks.reduce((ids,t,i)=>{if(t[3]===channel)ids.push(i);return ids},[]);
 function plan(clear=false){
  const ids=pool(); if(clear)bag=[];
  if(mode==='随机'&&ids.length>1){
   if(!bag.length){bag=ids.filter(i=>i!==pos);for(let i=bag.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[bag[j],bag[i]]=[bag[i],bag[j]]}}
   up=bag[0]
  }else up=mode==='单曲循环'?pos:ids[(ids.indexOf(pos)+1)%ids.length]
 }
 function saveMix(){savePref({mix:{mode,favs,levels,channel,edition:12}})}
 function reset(){
  const who=vault10.who();if(who===owner)return;owner=who;clearTimeout(nap);until=0;busy++;error='';
  nodes.forEach(a=>{clearTimeout(a.fade);a.pause();a.currentTime=0});
  tracks.splice(built).forEach(x=>URL.revokeObjectURL(x[1]));
  const pref=preference().mix||{};
  ({mode='列表循环',favs=[],levels={},channel='Lo-Fi'}=pref);
  if(!pref.edition)levels={...levels,2:levels[3],3:levels[4]};
  if(!pool().length)channel='Lo-Fi';pos=pool()[0];nodes[0].src=tracks[pos][1];plan(true);
  if(ctx)equalize();if(who&&Object.hasOwn(pref,'history'))saveMix()
 }
 function equalize(){bass.gain.value=levels.low||0;treble.gain.value=levels.high||0}
 function graph(){
 if(!ctx&&window.AudioContext){
 ctx=new AudioContext();limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-9;limiter.ratio.value=10;limiter.knee.value=12;limiter.connect(ctx.destination);
 bass=ctx.createBiquadFilter();bass.type='lowshelf';bass.frequency.value=220;
 treble=ctx.createBiquadFilter();treble.type='highshelf';treble.frequency.value=3800;bass.connect(treble);treble.connect(limiter);equalize();
 for(const a of nodes){a.g=ctx.createGain();a.g.gain.value=0;ctx.createMediaElementSource(a).connect(a.g);a.g.connect(bass)}
 }
 return ctx?.resume()
 }
 function volume(i,v){const a=nodes[i];if(a.g)a.g.gain.setTargetAtTime(v*(levels.master??80)/100,ctx.currentTime,.09);else a.volume=v}
 function level(i,v){levels[i]=+v;if(i==='master')nodes.forEach((a,j)=>volume(j,(levels[j]??(j?22:48))/100));if(isNaN(+i)){if(ctx)equalize()}else volume(+i,v/100);saveMix()}
 async function toggle(i=0,force=false){
  const a=nodes[i];clearTimeout(a.fade);error='';
  if(!a.paused&&!force){volume(i,0);a.fade=setTimeout(()=>{a.pause();refresh()},290);return}
  const ticket=i?0:++busy;
  try{
   const ready=graph();volume(i,(levels[i]??(i?21:43))/100);
   await Promise.all([ready,a.play()]);
   if(!i&&ticket===busy&&window.MediaMetadata&&navigator.mediaSession)navigator.mediaSession.metadata=new MediaMetadata({title:tracks[pos][0],artist:tracks[pos][2]})
  }catch(e){if(i||ticket===busy)error='播放失败，请重试或选择其他曲目。'}
  refresh()
 }
 function select(n,advance=false){
  if(!tracks[n])return;
  if(advance&&mode==='随机')bag.shift();
  channel=tracks[n][3];pos=n;plan(!advance);
  nodes[0].src=tracks[pos][1];saveMix();refresh(true);return toggle(0,true)
 }
 function next(){
  const ids=pool();
  if(mode==='单曲循环')return select(ids[(ids.indexOf(pos)+1)%ids.length]);
  return select(up,true)
 }
 nodes[0].onended=()=>{if(until&&Date.now()>=until)return stop();select(up,true)};
 function tune(k){const id=tracks.findIndex(t=>t[3]===k);if(id>=0)return select(id)}
 function sleep(n){clearTimeout(nap);until=n?Date.now()+n*60000:0;if(n)nap=setTimeout(stop,n*60000);refresh()}
 function stop(){clearTimeout(nap);busy++;until=0;for(const a of nodes){clearTimeout(a.fade);a.pause()}refresh()}
 function duration(t){return t?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'本机'}
 function refresh(scroll=false){
  const box=$('mix10');if(!box)return;
  const y=$('queue12')?.scrollTop||0,open=$('ambient12')?.open;
  box.innerHTML=panel();$('ambient12').open=!!open;
  $('queue12').scrollTop=scroll?Math.max(0,$('queue12').querySelector('[aria-current=true]').offsetTop-44):y
 }
 function row(i,n,src){return `<div class="bar10 mixrow"><button onclick="radio10.toggle(${i})">${nodes[i].paused?'播放':'暂停'} · ${E(n)}</button><input type="range" aria-label="${E(n)}音量" value="${levels[i]??(i?21:43)}" oninput="radio10.level(${i},this.value)"><small>${E(src)}</small></div>`}
 function panel(){
  const ids=pool(),[title,,artist,,,source,license,album]=tracks[pos];
  const mins=Math.floor(ids.reduce((a,i)=>a+tracks[i][4],0)/60);
  return `<div class="channels12">${[...new Set(tracks.map(t=>t[3]))].map(k=>`<button aria-pressed="${k===channel}" onclick="radio10.tune('${k}')">${k}</button>`).join('')}</div>
  <div class="playing12">${row(0,title,artist)}<div>下一首　${E(tracks[up][0])}${mode==='单曲循环'?'（单曲循环）':''}</div>
  <div class="bar10"><button onclick="radio10.next()">下一首 ›</button><select aria-label="播放方式" onchange="radio10.mode(this.value)">${opt10(['列表循环','单曲循环','随机'],mode)}</select><button onclick="radio10.star()">${favs.includes(title)?'♥ 已收藏':'♡ 收藏'}</button></div></div>
  <div role="status">${E(error)}</div><small>${ids.length} 首 · 内置 ${Math.floor(mins/60)} 小时 ${mins%60} 分</small>
  <div id="queue12">${ids.map((i,j)=>`<button aria-current="${i===pos}" onclick="radio10.select(${i})"><small>${i===pos?'♫':j+1}</small><span>${E(tracks[i][0])}</span><small>${duration(tracks[i][4])}</small></button>`).join('')}</div>
  <details id="ambient12"><summary>环境混音 · 均衡器 · 定时</summary>
  <label>总音量<input type="range" value="${levels.master??80}" oninput="radio10.level('master',this.value)"></label>
  ${sounds.map(([n,,s],i)=>row(i+1,n,s)).join('')}
  <div class="bar10"><button onclick="radio10.scene(1)">雨夜钢琴</button><button onclick="radio10.scene(3)">雨与炉火</button><button onclick="radio10.scene(2)">列车琴声</button></div>
  ${['low','high'].map((k,i)=>`<label>${i?'高音':'低音'}<input type="range" min="-9" max="9" value="${levels[k]||0}" oninput="radio10.level('${k}',this.value)"></label>`).join('')}
  <div class="bar10">${[30,60,120,0].map(n=>`<button onclick="radio10.sleep(${n})">${n?n+' 分钟后停':'取消定时'}</button>`).join('')}</div></details>
  <div class="bar10"><button onclick="radio10.stop()">全部暂停</button>${until?'停止于 '+new Date(until).toLocaleTimeString():''}</div>
  <details><summary>收藏、导入与曲目来源</summary><p>${E(favs.join(' · ')||'暂无收藏')}</p><label>加入当前列表 · 本次有效<input type="file" multiple accept="audio/*" onchange="radio10.add(this.files)"></label>
  ${source?`<a target="_blank" rel="noopener" href="${E(source)}">${E(artist+' · '+album)}</a> · <a target="_blank" rel="noopener" href="${license}">授权</a><p>随站转码及音量调整，长录音分段。待人工试听。</p>`:'本机文件'}</details>`
 }
 function show(){reset();popup10('窗边电台','<div id="mix10"></div>');refresh(true)}
 function scene(n){stop();if(n===3){toggle(1,true);toggle(3,true)}else{tune('古典钢琴');toggle(n,true)}}
 if(navigator.mediaSession)for(const [key,fn] of Object.entries({play:()=>toggle(0,true),pause:stop,nexttrack:next,previoustrack:()=>{const ids=pool();select(ids[(ids.indexOf(pos)+ids.length-1)%ids.length])}}))try{navigator.mediaSession.setActionHandler(key,fn)}catch{}
 return {show,tune,scene,toggle,select,next,level,stop,sleep,reset,mode:v=>{mode=v;plan(true);saveMix();refresh()},star:()=>{const n=tracks[pos][0];favs=favs.includes(n)?favs.filter(x=>x!==n):[n,...favs];saveMix();refresh()},add:files=>{const n=tracks.length;for(const f of files)tracks.push([f.name,URL.createObjectURL(f),'本机',channel,0]);if(files.length)select(n)}}
})();
