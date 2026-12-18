'use strict';
const radio10=(()=>{
 let channel="",ctx,limiter,bass,treble,nap=0,pos=0,mode='列表循环',history=[],favs=[],levels={},owner='',error='',until=0;
 const tracks=[['肖邦 · 夜曲 Op.55 No.1','audio/p.ogg.mp3','Musopen · 公有领域'],['第一号吉姆诺佩迪 · 萨蒂','audio/piano.mp3','Teknopazzo · CC0']],sounds=[['窗雨','audio/rain.mp3','cori · 公有领域'],['冬风','audio/wind.mp3','Tvabutzku1234 · CC0'],['蒸汽列车','audio/train.mp3','David Lawrence · 公有领域'],['篝火木柴','audio/fire.wav.mp3','Dma62 · CC0']];
 const nodes=[tracks[0],...sounds].map(([n,url],i)=>{let a=new Audio();a.preload='none';a.src=url;a.loop=i>0;a.onerror=()=>{error='无法播放，请检查音频格式或网络';refresh()};return a});
 function saveMix(){savePref({mix:{mode,history,favs,levels}})}
 function reset(){
 if(owner===vault10.who())return;owner=vault10.who();clearTimeout(nap);until=0;
 nodes.forEach(a=>a.pause());tracks.splice(2).forEach(t=>URL.revokeObjectURL(t[1]));channel="";pos=0;nodes[0].src=tracks[0][1];
 ({mode='列表循环',history=[],favs=[],levels={}}=preference().mix||{});if(ctx)equalize()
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
 let a=nodes[i];error='';clearTimeout(a.fade);
 if(!a.paused&&!force){volume(i,0);a.fade=setTimeout(()=>{a.pause();refresh()},320);return}
 try{
 const r=graph();volume(i,(levels[i]??(i?22:48))/100);await Promise.all([r,a.play()]);
 if(!i){history=[tracks[pos][0],...history].slice(0,12);saveMix();if('mediaSession'in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:tracks[pos][0],artist:tracks[pos][2]})}
 }catch{error='未能播放，请点按重试或更换曲目'}refresh()
 }
 function select(n){pos=(n+tracks.length)%tracks.length;nodes[0].src=tracks[pos][1];toggle(0,true)}
 function pool(){return tracks.map((t,i)=>i).filter(i=>!channel||(tracks[i][3]||'古典钢琴')===channel)}
 function tune(name){
 channel=name;
 if(name==='自然声'){if(!nodes[0].paused)toggle(0);toggle(1,true);refresh();return}
 if(pool().length)select(pool()[0]);else{if(!nodes[0].paused)toggle(0);refresh()}
 }
 function next(){const ids=pool();if(!ids.length)return;const i=ids.indexOf(pos);select(ids[(i+(mode==='随机'&&ids.length>1?1+Math.floor(Math.random()*(ids.length-1)):1))%ids.length])}
 nodes[0].onended=()=>mode==='单曲循环'?select(pos):next();
 function sleep(n){clearTimeout(nap);until=n?Date.now()+n*60000:0;if(n)nap=setTimeout(stop,n*60000);refresh()}
 function stop(){for(const [i,a] of nodes.entries())if(!a.paused)toggle(i);until=0;clearTimeout(nap);refresh()}
 function refresh(){if($('mix10'))$('mix10').innerHTML=panel()}
 function row(i,n,source){return `<div class="bar10"><button onclick="radio10.toggle(${i})">${nodes[i].paused?'播放':'暂停'} · ${E(n)}</button><input aria-label="${E(n)}音量" type="range" value="${levels[i]??(i?22:48)}" oninput="radio10.level(${i},this.value)"><small>${E(source)}</small></div>`}
 function panel(){
 const [n,,src]=tracks[pos];return `<small>录音待人工试听</small><label>频道<select onchange="radio10.tune(this.value)"><option value="">全部音乐</option>${opt10(['古典钢琴','日系治愈','Lo-Fi','自然声'],channel)}</select></label><label>总音量<input type="range" value="${levels.master??80}" oninput="radio10.level('master',this.value)"></label><p role="status">${E(error)}</p>${pool().length?'':channel==='自然声'?'可独立混合下方环境声':'请在下方导入有使用权的本地曲目'}<section ${pool().length?'':'hidden'}><select aria-label="当前歌单"  onchange="radio10.select(+this.value)">${pool().map(i=>`<option value="${i}" ${i===pos?'selected':''}>${E(tracks[i][0])}</option>`).join('')}</select>${row(0,n,src)}
 <div class="bar10"><button onclick="radio10.next()">下一首</button><select aria-label="播放方式" onchange="radio10.mode(this.value)">${opt10(['列表循环','单曲循环','随机'],mode)}</select><button onclick="radio10.star()">${favs.includes(n)?'取消收藏':'收藏'}</button></div>
 </section><label ${channel==="自然声"?"hidden":""}>加入本地音乐 · 仅本次打开有效<input type="file" multiple accept="audio/*" onchange="radio10.add(this.files)"></label>
 <h3>窗边的声音</h3><div class="bar10"><button onclick="radio10.scene(1)">雨夜钢琴</button><button onclick="radio10.scene(2)">风与炉火</button><button onclick="radio10.scene(3)">列车琴声</button></div>${sounds.map(([n,,s],i)=>row(i+1,n,s)).join('')}
 <div class="bar10">${['low','high'].map((k,i)=>`<label>${i?'高音':'低音'}<input type="range" min="-9" max="9" value="${levels[k]||0}" oninput="radio10.level('${k}',this.value)"></label>`).join('')}</div>
 <div class="bar10"><button onclick="radio10.stop()">全部暂停</button>${[30,60,120,0].map(n=>`<button onclick="radio10.sleep(${n})">${n?n+' 分钟后停':'取消定时'}</button>`).join('')}${until?'停止于 '+new Date(until).toLocaleTimeString():''}</div>
 <details><summary>收藏与播放记录</summary>收藏　${E(favs.join(' · '))}<p>最近　${E(history.join(' · '))}</p></details>`
 }
 function show(){reset();popup10('窗边电台','<div id="mix10">'+panel()+'</div>')}
 if(navigator.mediaSession)for(const [key,fn] of Object.entries({play:()=>pool().length?toggle(0,true):toggle(1,true),pause:stop,nexttrack:next,previoustrack:()=>{const ids=pool();if(ids.length)select(ids[(ids.indexOf(pos)+ids.length-1)%ids.length])}})){try{navigator.mediaSession.setActionHandler(key,fn)}catch{}}
 function scene(n){
 clearTimeout(nap);until=0;
 for(const [i,a] of nodes.entries()){
 const use=i===n||(n===2?i===4:i===0);
 if(use){if(i===0)channel='';if(i===0&&pos!==0)select(0);else toggle(i,true)}
 else if(!a.paused)toggle(i)
 }
 }
 return {tune,scene,show,toggle,select,level,next,sleep,stop,reset,mode:v=>{mode=v;saveMix()},add:files=>{const start=tracks.length;for(const f of files)tracks.push([f.name,URL.createObjectURL(f),'本机',channel||'本地']);if(files.length)select(start);refresh()},star:()=>{const n=tracks[pos][0];favs=favs.includes(n)?favs.filter(x=>x!==n):[n,...favs];saveMix();refresh()}}
})();