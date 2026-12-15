'use strict';
// Registration in source pixels. The cat data is relative to (1000,160).
const art96={
 spring:{eyes:[306,268,339,257],cup:[490,314],page:[394,309,468,277,307,306],win:[664,1210,955,33,459,1104,222,369,791],outline:'M193 307 Q212 283 222 263 L234 221 234 198 264 205 Q293 186 318 196 L345 172 350 218 Q367 266 333 276 L304 296 262 344 221 344Z'},
 summer:{eyes:[317,280,352,268],cup:[506,328],page:[413,324,489,293,318,318],win:[635,1236,956,28,469,1129,213,365,752],outline:'M205 342 Q213 302 246 277 L241 215 274 222 Q299 200 323 206 L357 184 365 225 Q388 273 348 294 L318 314 289 349 226 361Z'},
 fall:{eyes:[332,273,370,262],cup:[521,325],page:[430,321,517,288,328,313],win:[666,1218,969,26,459,1119,209,357,791],outline:'M196 332 L231 266 Q236 208 279 196 L276 176 289 173 297 180 Q340 165 363 188 L382 171 386 216 Q404 272 362 286 L325 310 298 355 242 368Z'},
 winter:{eyes:[313,263,347,252],cup:[492,313],page:[403,308,478,281,312,304],win:[675,1221,961,30,465,1109,214,372,801],outline:'M208 344 Q204 290 241 260 L244 198 271 205 Q290 187 319 195 L350 170 357 211 Q374 260 338 276 L305 300 280 341 237 355Z'}
};
function atmosphere96(season,p,hr=new Date().getHours()){
 const d=p.skyData94,live=p.city94&&Number.isFinite(d?.code)&&Date.now()-d.at<1800000;
 const k=live?d.code:null,phase=phase96(hr)[0],day=phase!=='evening'&&phase!=='late';
 let fx=day?'sun':'night';
 if(k===null&&season==='winter')fx='snow';
 if(k===3)fx='cloud';
 if(k===45||k===48)fx='fog';
 if(k>=51)fx=season==='winter'||(k>=71&&k<=77)||k===85||k===86?'snow':'rain';
 return {day,phase,fx,season,live,heavy:k>=63}
}
let scene96=null,frame96=0,stamp96=0,catSource96=null,catKey96='',running96=false;
function animate96(){
 if(preference().low10)return false;const choice=preference().animate96;
 return typeof choice==='boolean'?choice:!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}
function toggle96Motion(){savePref({animate96:!animate96()});sync96()}
function sync96(){
 status96();if(!window.requestAnimationFrame)return;
 const root=document.body.dataset,s=root.season94,valid=Object.hasOwn(art96,s);
 const valley=valid&&root.skin==='village',cat=valid&&page==='home'&&!!$('cat96');
 const info=atmosphere96(s,preference());
 root.phase96=valley?info.phase:'off';root.sky96=valley&&info.day?'day':'night';root.fx96=valley?info.fx:'none';
 const play=animate96(),toggle=$('toggle96');
 if(toggle){toggle.hidden=!valid;toggle.style.display=valid?'':'none';toggle.textContent=play?'Ⅱ':'▶';toggle.title=play?'暂停动态效果':'开启动效';toggle.setAttribute('aria-label',toggle.title)}
 const active=play&&!document.hidden&&(valley||cat);
 if(cat&&play&&catKey96!==s){
 catKey96=s;catSource96=new Image();
 const bg=getComputedStyle(document.body).getPropertyValue('--cat95').trim();
 catSource96.src=bg.replace(/^url\(["']?/,'').replace(/["']?\)$/,'')
 }
 scene96={...info,cat,valley};
 $('valley96').style.display=active&&valley?'block':'none';
 if($('cat96'))$('cat96').style.display=active&&cat?'block':'none';
 if(!active){if(frame96)cancelAnimationFrame(frame96);frame96=0;running96=false}
 else if(!running96){running96=true;frame96=requestAnimationFrame(loop96)}
}
const frac96=x=>x-Math.floor(x), rand96=i=>frac96(Math.sin(i*71.612+20.83)*9143.4);
function loop96(t){
 if(!running96)return;
 frame96=requestAnimationFrame(loop96);
 if(t-stamp96<40)return;
 stamp96=t;
 const s=scene96,hero=$('cat96');
 if(s.valley){
 const v=$('valley96'),w=window.innerWidth,h=window.innerHeight;
 if(v.width!==w||v.height!==h){v.width=w;v.height=h}
 const ctx=v.getContext('2d');ctx.clearRect(0,0,w,h);weatherLayer96(ctx,s,w,h,t/1000,false)
 }
 if(s.cat&&hero&&hero.getBoundingClientRect().bottom>0){
 if(hero.width!==1922){hero.width=1922;hero.height=818}
 frameCat96(hero.getContext('2d'),s,t/1000)
 }
}
function weatherLayer96(c,s,w,h,t,inside){
 const {fx,day,season}=s;
 c.save();
 if(fx==='rain'||fx==='snow'||fx==='cloud'||fx==='fog'){
 c.fillStyle=fx==='fog'?'#d8dce274':fx==='cloud'?'#8396ab45':'#32446342';c.fillRect(0,0,w,h)
 }else if(day){
 const x=w*(.42+.055*Math.sin(t*.26)),g=c.createRadialGradient(x,0,0,x,0,h*.97);
 g.addColorStop(0,inside?'#fff2a6b5':'#fff0b250');g.addColorStop(1,'#fff3be00');c.fillStyle=g;c.fillRect(0,0,w,h)
 }
 const wet=fx==='rain'||fx==='snow',leaf=season==='spring'||season==='fall';
 const count=wet?(fx==='rain'?(s.heavy?270:150):115):leaf?22:35;
 for(let i=0;i<(inside?count:count*Math.min(2,w/800));i++){
 const f=rand96(i+1),a=rand96(i+2.3),b=rand96(i+8.3);
 const speed=fx==='rain'?1.2+f:fx==='snow'?.07+.11*f:.045+.065*f;
 const y=frac96(b+t*speed)*(h+60)-30;
 const x=fx==='rain'?a*(w+h*.22)-y*.22:a*w+Math.sin(t*(.6+f)+i)*25;
 if(fx==='rain'){
 c.strokeStyle='rgba(218,239,255,'+(.18+.42*f)+')';c.lineWidth=.7+f;c.beginPath();c.moveTo(x,y);c.lineTo(x-4-f*3,y+18+f*14);c.stroke()
 }else if(fx==='snow'){
 c.fillStyle='rgba(255,252,249,'+(.4+.57*f)+')';c.beginPath();c.arc(x,y,1+f*2.9,0,6.29);c.fill()
 }else if(leaf){
 c.fillStyle=season==='spring'?'#ffcfdfda':i%2?'#f79c4bcc':'#ce5939dd';
 c.beginPath();c.ellipse(x,y,3+f*3,1.3+Math.abs(Math.sin(t+i))*1.8,t*.9+i,0,6.29);c.fill()
 }else if(fx==='night'||fx==='sun'){
 c.fillStyle='rgba(255,244,154,'+(.44+.4*Math.sin(i+t*1.6))+')';c.beginPath();c.arc(x,h-y,1+2*f,0,6.29);c.fill()
 }
 }
 c.restore()
}
function pane96(c,art,s,t){
 const [x,right,mid,top,base,bar,y1,y2,leftBar]=art.win;
 c.save();c.beginPath();c.moveTo(x,base);c.lineTo(x,y1);
 c.bezierCurveTo(x+40,top-60,right-55,top-58,right,y1);
 c.lineTo(right,y2+15);c.quadraticCurveTo(right-100,y2-13,right-167,base);c.lineTo(x+146,base);c.lineTo(x+148,y2+25);c.lineTo(x+55,y2);c.lineTo(x,base);c.closePath();c.clip();
 c.beginPath();c.rect(x,0,right-x,base);
 for(const y of [y1,y2])c.rect(x,y-8,right-x,17);
 for(const a of [x,leftBar,mid,bar])c.rect(a-8,0,16,base);
 c.clip('evenodd');c.translate(x,top);
 weatherLayer96(c,s,right-x,base-top,t,true);c.restore()
}
function blink96(c,x,y,z,n){
 if(n<=0)return;
 c.save();c.translate(x,y);c.rotate(-.24);c.scale(z,z);
 const g=c.createLinearGradient(-13,-6,12,6);g.addColorStop(0,'#f7c294');g.addColorStop(1,'#ffebc7');
 const h=-10+19*n;
 c.fillStyle=g;c.beginPath();c.moveTo(-14,-10);c.lineTo(13,-10);c.lineTo(13,h-3);c.quadraticCurveTo(1,h+3,-14,h-3);c.closePath();c.fill();
 c.strokeStyle='#643a27';c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(-12,h-4);c.quadraticCurveTo(0,h+2,10,h-4);c.stroke();c.restore()
}
function page96(c,book,u){
 if(u<=0||u>=1)return;
 const [x,y,rx,ry,lx,ly]=book,theta=Math.PI*u*u*(3-2*u),arc=Math.sin(theta),side=Math.cos(theta);
 // Project parallel paper strips about the tilted binding with a delayed free edge.
 function point(w,h){
 const a=theta-.33*arc*w+.09*arc*h,d=Math.cos(a)*w,rise=Math.sin(a)*w;
 return [x+d*(d>0?rx-x:x-lx)-h*23+rise*7,y+(d>0?ry-y:ly-y)*Math.abs(d)-rise*78-h*18-7*Math.sin(Math.PI*w)]
 }
 function line(a,b,h,n=20){for(let i=0;i<=n;i++){const [px,py]=point(a+(b-a)*i/n,h);c.lineTo(px,py)}}
 c.save();c.globalAlpha=Math.min(1,u*9,(1-u)*8);
 const g=c.createLinearGradient(x-25,y-93,x+20,y);g.addColorStop(0,'#fffbe0');g.addColorStop(.6,side>0?'#ffe7b6':'#ffd094');g.addColorStop(1,'#d78644');
 c.beginPath();c.moveTo(x,y);line(0,1,0);line(1,0,1);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle='#fee3a8';c.lineWidth=1.7;c.stroke();
 c.strokeStyle='#a864424d';c.lineWidth=.9;for(let i=1;i<5;i++){c.beginPath();line(.13,.85,i/6);c.stroke()}
 c.restore()
}
function frameCat96(c,s,t){
 const art=art96[s.season];if(!art)return;
 c.clearRect(0,0,1922,818);pane96(c,art,s,t);
 c.save();c.translate(1000,160);
 const [a,b,x,y]=art.eyes,[cx,cy]=art.cup;
 const u=(t%23-6)/1.46,turn=u>0&&u<1?Math.sin(Math.PI*u):0;
 const breath=.5-.5*Math.cos(t*1.62),lift=-3.1*breath+turn*1.9;
 c.save();c.translate(.7*breath+turn*2,lift);
 if(catSource96?.naturalWidth&&catKey96===s.season){
 c.save();c.clip(new Path2D(art.outline));c.drawImage(catSource96,-1000,-160,1922,818);c.restore()
 }
 const blink=Math.max(0,1-Math.abs(t%6.83-2.3)/.155,1-Math.abs(t%13.66-9.54)/.13);
 blink96(c,a,b,1,Math.min(1,blink*1.55));blink96(c,x,y,.83,Math.min(1,blink*1.55));
 c.restore();
 page96(c,art.page,u);
 // Wisps follow the rising warm air and diffuse as they cool.
 for(let j=0;j<3;j++){
 const p=frac96(t*.33+j/3);
 c.strokeStyle='rgba(255,241,208,'+(.39*Math.sin(p*Math.PI))+')';c.lineWidth=2+p*5;c.lineCap='round';c.beginPath();
 for(let i=0;i<32;i++){
 const v=p*98+i*1.65;
 c.lineTo(cx+Math.sin(v*.078+t*1.7+j)*(.14*v+2)+5*(j-1),cy-v)
 }c.stroke()
 }
 c.restore()
}
if(window.requestAnimationFrame){
 document.addEventListener('visibilitychange',sync96);
 setInterval(()=>{if(!document.hidden&&document.body.dataset.phase96!==phase96(new Date().getHours())[0]&&document.body.dataset.phase96!=='off')sync96()},1000);
 setInterval(()=>{if(!document.hidden){season94();if((identity||localPreview)&&page!=='focus'&&page!=='home')paintWeather94()}},60000)
}

function phase96(h){
 return h<5||h>=23?['late','夜深了']:h<9?['dawn','早上好']:h<11?['morning','上午好']:h<14?['noon','中午好']:h<18?['afternoon','下午好']:['evening','晚上好']
}
function activity96(p=preference(),f=focusFor()){
 if(p.hidden)return '';
 if(p.mood9)return p.mood9;
 return !f.end?'':f.mode!=='work'?'休息中':({study:'学习中',research:'研究中',write:'创作中'}[f.kind]||'阅读中')
}
function status96(){
 const stateText=manual94(),label=[stateText,activity96()].filter(Boolean).join(' · ')+' ▾';
 for(const el of document.querySelectorAll('#sideStatus96,.presence96')){
 if(el.textContent!==label)el.textContent=label;
 el.dataset.mood96=stateText
 }
}
