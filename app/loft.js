'use strict';
// Coordinates are floor tiles, projected to a 2:1 isometric grid.
const furniture11=[
 [0,1,'书柜','#a86545'],[1,0,'书柜','#bd7750'],[4,0,'台灯','#d99449'],[5,0,'书桌','#ac6645'],[5,1,'椅子','#739386'],[7,3,'唱片机','#795048'],[0,5,'信箱','#ad4945'],[2,7,'床','#758997'],[7,6,'绿植','#77904e'],[0,3,'绿植','#6e9567']
];
function loft11(){
 const canvas=$('loft11');if(!canvas)return;
 const c=canvas.getContext('2d'),m=preference(),items=structuredClone(m.furn11||furniture11),quiet=page==='silence',motion=animate96();
 let [x,y]=m.place11||[3,3],route=[],pose=m.pose11||'阅读',light=m.light11!==false,selected=-1,edit=false,undo=[],last=0,weather=m.sky11||'雨夜',next=0;
 const xy=(i,j)=>[480+(i-j)*52,175+(i+j)*26];
 const polygon=(pts,fill,stroke='#452d3344')=>{c.beginPath();for(const p of pts)c.lineTo(...p);c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=1.1;c.stroke()};
 const ellipse=(a,b,r,s,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(a,b,r,s,0,0,7);c.fill()};
 const rect=(a,b,w,h,color)=>{c.fillStyle=color;c.fillRect(a,b,w,h)};
 function box(a,b,w,h,z,dye){
 const t=[[a-w,b],[a,b-w/2],[a+w,b],[a,b+w/2]],u=t.map(([p,q])=>[p,q-h]);
 for(const i of [2,3]){const j=(i+1)%4,p=[t[i],t[j],u[j],u[i]];polygon(p,dye);polygon(p,i===2?'#33162155':'#58171822')}
 polygon(u,dye);polygon(u,'#fff6bc33')
 }
 function glow(a,b,r){const g=c.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,'#ffe7a48c');g.addColorStop(1,'#ff9f3a00');rect(a-r,b-r,2*r,2*r,g)}
 function wall(right){
 c.save();c.translate(480,175);c.transform(right?1:-1,.5,0,1,0,0);rect(0,-164,416,164,right?'#94634e':'#724b46');
 for(let i=0;i<416;i+=13){rect(i,-164,2,164,'#50303855');rect(i+2,-164,1,164,'#f1c08255')}
 rect(0,-169,420,9,'#482937');rect(0,-16,420,16,'#523039');rect(144,-146,180,115,'#4d2d35');
 rect(151,-139,166,101,weather==='晴午'?'#9bd9dd':weather==='雪夜'?'#7086aa':'#414971');
 for(let i=0;i<17;i++){const h=12+(i*37)%43;rect(151+i*9.7,-38-h,10,h,'#293951');rect(154+i*9.7,-32-h,3,4,'#ffcc79')}
 if(weather!=='晴午')for(let i=0;i<70;i++){
 const a=154+(i*47)%159,b=-138+(i*79+next*(weather==='雨夜'?.11:.025))%90;
 if(weather==='雨夜')rect(a,b,1,8,'#b8dbea96');else ellipse(a,weather==='星夜'?-137+i%36:b,1.5,1.5,'#fff')
 }
 for(const i of [151,205,259,312])rect(i,-140,5,107,'#613b37');
 rect(149,-97,170,5,'#613b37');rect(133,-36,201,8,'#cf8759');
 for(let i=0;i<20;i++){const a=i*21,b=-161+Math.abs(Math.sin(i*.5))*22;ellipse(a,b,3,5,'#ffe899');if(light)glow(a,b,17)}
 c.restore()
 }
 function object(item,i){
 const [u,v,name,color]=item,[a,b]=xy(u+.5,v+.5);
 ellipse(a,b,48,21,'#34172f55');c.save();c.translate(a,b);if(item[4])c.scale(-1,1);
 if(name==='书柜'){
 box(0,0,49,111,0,color);c.transform(1,.5,0,1,-47,-23);
 for(let j=0;j<3;j++){rect(3,-104+j*34,40,28,'#3d2933');for(let k=0;k<6;k++){let h=17+(j*7+k*5)%11;rect(5+k*6,-76+j*34-h,5,h,['#cf7359','#9cb6a4','#e4bd75','#7893aa'][(k+j)%4]);rect(5+k*6,-81+j*34,5,1,'#f8de97')}}
 }else if(name==='绿植'){
 box(0,0,23,24,0,'#be7256');for(let j=0;j<9;j++)ellipse(Math.sin(j*8)*18,-36-j*3,9,15,j%2?color:'#abc483')
 }else if(name==='床'){box(0,0,54,24,0,color);box(0,-24,48,8,0,'#f7dfbc');box(0,-32,39,6,0,color)}
 else if(name==='椅子'){box(0,0,30,26,0,color);polygon([[-30,-26],[0,-11],[0,-40],[-30,-55]],color)}
 else{
 box(0,0,42,40,0,color);box(0,-40,46,5,0,'#de9b64');
 if(name==='台灯'){rect(-3,-86,6,39,'#512d35');polygon([[-21,-69],[21,-69],[11,-96],[-11,-96]],light?'#ffe196':'#96664b');if(light)glow(0,-72,112)}
 if(name==='书桌'){polygon([[-30,-47],[-12,-56],[14,-43],[-4,-34]],'#ffefce');rect(12,-60,13,14,'#a1c2b2')}
 if(name==='唱片机'){ellipse(0,-49,24,12,'#352834');ellipse(0,-49,7,4,'#ffaf66')}
 if(name==='信箱'){box(0,-48,28,24,0,'#c05c46');rect(-21,-62,17,3,'#4c2630')}
 }
 c.restore();if(i===selected){c.fillStyle='#fff7cb';c.font='bold 18px sans-serif';c.fillText(name,a-18,b-133)}
 }
 function actor(){
 const [a,b]=xy(x+.5,y+.5),f=character7(state.active),t=motion?Math.sin(next/300)*2:0;
 ellipse(a,b,29,12,'#27142d66');
 for(const k of [-1,1])ellipse(a+k*11,b-4+(route.length?k*Math.sin(next/55)*4:0),9,6,'#553334');
 ellipse(a,b-21+t,22,22,f.shirt);ellipse(a,b-55+t,30,29,f.hair);ellipse(a,b-49+t,24,20,f.skin);
 for(const k of [-1,1]){ellipse(a+k*10,b-50+t,3,pose==='休息'||next%5200>4980?.7:4,'#402532');ellipse(a+k*16,b-44+t,4,2,'#ed9781')}
 for(let j=-2;j<=2;j++)ellipse(a+j*10,b-67+t,9,8,f.hair);
 if(pose==='阅读'||pose==='写作')for(const k of [-1,1])polygon([[a,b-23],[a+k*21,b-31],[a+k*21,b-14],[a,b-7]],'#fff1ce');
 if(pose==='喝茶'){rect(a-10,b-32,21,17,'#b6d7c1');ellipse(a,b-32,11,4,'#966149')}
 }
 function paint(t=0){
 if(!canvas.isConnected)return;
 if(!document.hidden&&t-last>40||!last){
 last=t;next=motion?t:0;
 if(route.length){const [u,v]=route[0],d=Math.hypot(x-u,y-v);if(d<.15){x=u;y=v;route.shift();if(!route.length)savePref({place11:[x,y],pose11:pose})}else{x+=(u-x)*.15/d;y+=(v-y)*.15/d}}
 c.setTransform(1.5,0,0,1.5,0,0);c.clearRect(0,0,960,640);
 wall(false);wall(true);
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)polygon([xy(i,j),xy(i+1,j),xy(i+1,j+1),xy(i,j+1)],(i+j)%2?'#bb805d':'#ca9065');
 ellipse(480,389,181,90,'#884b45');ellipse(480,389,171,85,'#ebb87b');ellipse(480,389,164,81,'#a2524d');
 const order=items.map(([i,j],n)=>[i+j,()=>object(items[n],n)]);order.push([x+y,actor],[10,()=>{
 const a=507+Math.sin(next/1500)*33;ellipse(a,456,28,15,'#9b5734');ellipse(a,449,19,17,'#f3bc73');
 for(const k of [-1,1]){polygon([[a+k*17,448],[a+k*15,428],[a+k*4,437]],'#f3bc73');ellipse(a+k*7,448,2,2,'#503232')}
 }]);order.sort((a,b)=>a[0]-b[0]).forEach(z=>z[1]());
 if(light)glow(480,343,214);else rect(0,0,960,640,'#14123854')
 }
 if(motion||route.length)requestAnimationFrame(paint)
 }
 function walk(i,j,action){
 const queue=[[[Math.round(x),Math.round(y)]]],seen=new Set();
 while(queue.length){const path=queue.shift(),[u,v]=path.at(-1);
 if(seen.has(u+','+v))continue;seen.add(u+','+v);
 if(Math.abs(u-i)+Math.abs(v-j)<=(action?1:0)){
 route=path;pose=action||'站立';if(!motion){x=u;y=v;route=[];savePref({place11:[x,y],pose11:pose});paint()}return
 }
 for(const [r,s] of [[1,0],[-1,0],[0,1],[0,-1]]){
 const a=u+r,b=v+s;if(a>=0&&b>=0&&a<8&&b<8&&!items.some(q=>q[0]===a&&q[1]===b))queue.push([...path,[a,b]])
 }
 }
 }
 function hit(i,j){
 if(i<0||j<0||i>=8||j>=8)return;
 const n=items.findIndex(a=>a[0]===i&&a[1]===j),name=items[n]?.[2];
 if(edit){
 if(n>=0)selected=n;
 else if(selected>=0&&!(Math.round(x)===i&&Math.round(y)===j)){undo.push(structuredClone(items));items[selected].splice(0,2,i,j)}
 put95('hint11',selected<0?'先选家具':items[selected][2]+' · 点空位摆放');if(!motion)paint();return
 }
 if(name==='台灯'){light=!light;savePref({light11:light});if(!motion)paint();return}
 if(name==='唱片机')return radio10.show();
 if(!quiet&&name==='书柜')return go('books');
 if(!quiet&&name==='信箱')return inbox10();
 if(!quiet&&name==='书桌'){walk(i,j,'阅读');$('hint11').innerHTML='书桌 · <button onclick="go(&quot;writing&quot;)">进入创作室</button> <button onclick="go(&quot;desk&quot;)">打开私人书桌</button>';return}
 walk(i,j,name?({'床':'休息','椅子':'阅读','书桌':'写作'}[name]||'喝茶'):null)
 }
 canvas.onpointerdown=e=>{
 const r=canvas.getBoundingClientRect(),a=(e.clientX-r.left)/r.width*960,b=(e.clientY-r.top)/r.height*640;
 const obj=items.filter(([i,j,k])=>{const [u,v]=xy(i+.5,j+.5);return Math.abs(a-u)<36&&b>v-(k==='书柜'?115:60)&&b<v+11}).sort((x,y)=>y[0]+y[1]-x[0]-x[1])[0];
 if(obj)return hit(obj[0],obj[1]);
 hit(Math.floor((b-175)/52+(a-480)/104),Math.floor((b-175)/52-(a-480)/104))
 };
 if($('edit11')){
 $('edit11').onclick=()=>{edit=!edit;$('tools11').hidden=!edit;put95('edit11',edit?'保存布局':'布置');if(!edit){selected=-1;savePref({furn11:items});put95('hint11','已保存至本机')}}
 $('turn11').onclick=()=>{if(selected>=0){undo.push(structuredClone(items));items[selected][4]=!items[selected][4];if(!motion)paint()}};
 $('undoLoft').onclick=()=>{if(undo.length)items.splice(0,items.length,...undo.pop());if(!motion)paint()}
 }
 paint()
}
