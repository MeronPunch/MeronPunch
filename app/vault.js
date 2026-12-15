// Private notebook. No draft is inserted into the shared room.
const vault10=(()=>{
 let blocked=false,scope='',data=[],ticket=0,db,dirty=false,seq=0;
 const who=()=>identity?'cloud:'+connection.url+':'+identity:localPreview?(persistent?'device:':'demo:')+state.active:'';
 const open=()=>db??=new Promise((resolve,reject)=>{
 const q=indexedDB.open('hermit-v1-live',1);
 q.onupgradeneeded=()=>q.result.createObjectStore('shelves');
 q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error)
 });
 function status(msg){put95('saved10',msg);if($('conflict10'))$('conflict10').hidden=!blocked}
 async function load(){
 const k=who();if(scope===k)return;
 blocked=false;queue=Promise.resolve(true);ready='';clearTimeout(delay);scope=k;data=[];dirty=false;seq=0;const n=++ticket;
 if(!k)return;
 try{
 const base=await open(),r=base.transaction('shelves').objectStore('shelves').get(k);
 r.onsuccess=()=>{if(n!==ticket)return;data=r.result?.rows||[];seq=r.result?.seq||0;ready=k;render()};
 r.onerror=()=>toast('读取失败，请检查设备存储')
 }catch{toast('本机无法打开私人档案，请勿清理数据')}
 }
 let ready='',queue=Promise.resolve(true),delay;
 function commit(){
 if(blocked||scope!==who()||ready!==scope||!scope)return Promise.resolve(false);
 const k=scope,n=ticket,rows=structuredClone(data),expected=seq++;
 dirty=true;status('保存中…');
 queue=queue.then(async ok=>{if(!ok)throw Error('当前标签页存在保存冲突，先导出备份');
 const base=await open();
 await new Promise((resolve,reject)=>{
 const tx=base.transaction('shelves','readwrite'),s=tx.objectStore('shelves'),r=s.get(k);
 r.onsuccess=()=>{if((r.result?.seq||0)!==expected){tx.abort();return}s.put({seq:expected+1,rows},k)};
 tx.oncomplete=resolve;tx.onabort=()=>reject(Error('保存冲突或空间不足，请导出当前档案'))
 });
 if(ticket===n&&seq===expected+1){dirty=false;status('已保存到本机')}
 return true
 }).catch(e=>{if(n===ticket){blocked=true;status('未保存，请立即导出');toast(e.message)}return false});
 return queue
 }
 function schedule(){dirty=true;if(blocked){status('保存已暂停，请导出并刷新');return}status('编辑中');clearTimeout(delay);delay=setTimeout(commit,550)}
 function flush(){clearTimeout(delay);if(dirty)return commit();return queue}
 window.addEventListener('beforeunload',e=>{if(dirty){flush();e.preventDefault();e.returnValue=''}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
 function rows(){return scope===who()&&scope===ready?data:[]}
 function add(init={},write=true){
 if(!scope||ready!==scope||scope!==who())throw Error('档案载入中');
 const a={type:'思想',title:'',date:today(),body:'',links:[],history:[],...init,id:uid(),modified:Date.now()};
 data.unshift(a);if(write)commit();return a
 }
 function snap(a){const {history,...rest}=a;history.unshift(structuredClone(rest));commit()}
 function find(id){return rows().find(a=>a.id===id)}
 async function cloudSync(){
 if(!identity)return toast('云端副本需要登录隔离项目');
 const k=scope;if(!k||ready!==scope||!await flush()||k!==who())return;
 if(!confirm('把本机私人档案上传到当前测试项目的个人备份表？其他书房成员无权读取。'))return;
 const body=JSON.stringify(data),hash=await digest10(body);
 if(k!==who())return;
 const {error}=await client.from('hermit_snapshots').insert({payload:body,checksum:hash});
 toast(error?'备份失败，请检查迁移、大小和权限':'私人快照已保存')
 }
 async function pull(){
 if(!identity)return toast('请先登录');
 const k=scope,{data:items,error}=await client.from('hermit_snapshots').select('id,created_at').order('created_at',{ascending:false}).limit(30);
 if(k!==who())return;if(error||!items.length)return toast('未找到快照或无法读取');
 const n=prompt(items.map((a,i)=>(i+1)+' '+new Date(a.created_at).toLocaleString()).join('\n')+'\n输入序号，将以副本导入');
 if(!items[n-1])return;
 const r=await client.from('hermit_snapshots').select('payload,checksum').eq('id',items[n-1].id).single();
 if(r.error)return toast('下载失败');await restore(r.data,k)
 }
 async function restore(obj,k=scope){
 if(!obj?.payload||await digest10(obj.payload)!==obj.checksum)throw Error('校验失败');
 const docs=JSON.parse(obj.payload);
 if(k!==who()||!k||k!==ready||!Array.isArray(docs)||new Set(docs.map(a=>a?.id)).size!==docs.length||!docs.every(a=>a&&typeof a.id==='string'&&typeof a.title==='string'&&typeof a.body==='string'&&Array.isArray(a.links)&&Array.isArray(a.history)&&typeof a.type==='string'))throw Error('格式或身份错误');
 const ids=new Map(docs.map(d=>[d.id,uid()]));
 if(!confirm('将 '+docs.length+' 条档案作为副本导入，原件保留？'))return;
 for(const o of docs){const a={...o,id:ids.get(o.id),links:o.links.map(id=>ids.get(id)||id),history:[],title:o.title+' · 副本'};
 a.history=o.history.filter(v=>v&&typeof v.body==='string'&&Array.isArray(v.links)).map(v=>({...v,id:a.id,links:v.links.map(id=>ids.get(id)||id)}));data.push(a)}
 if(await commit())render()
 }
 function allowReload(){if(blocked&&confirm('只有已另存冲突副本后才能安全退出。确认已完成导出并重新加载？')){dirty=false;location.reload()}}
 return {isReady:()=>!!scope&&ready===scope&&scope===who(),blocked:()=>blocked,allowReload,load,commit,flush,schedule,rows,find,add,snap,cloudSync,pull,restore,who}
})();
async function digest10(s){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),b=>b.toString(16).padStart(2,'0')).join('')}
function download10(name,body,type='text/plain;charset=utf-8'){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([body],{type}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function backup10(){if(!vault10.isReady())return toast("尚未载入档案");
 const payload=JSON.stringify(vault10.rows()),checksum=await digest10(payload);
 download10('私人档案-'+today()+'.json',JSON.stringify({version:1,checksum,payload}),'application/json')
}
async function import10(file){if(!file)return;const owner=vault10.who();try{await vault10.restore(JSON.parse(await file.text()),owner)}catch(e){toast(e.message)}}
