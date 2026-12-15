// View composition and session-scoped state
let persistent=false, chatTicket=0, streamVersion=0, streamState='连接中', chatDraft='';
function showStream(){
  const el=$('stream');
  if(el) el.textContent=identity?streamState:'登录后与朋友实时聊天';
}
const sections=['home','books','notes','focus','writing','room7','social7','meetings','reviews','themes','wishlist','links','year','settings'];
navs.sort((a,b)=>sections.indexOf(a[0])-sections.indexOf(b[0]));
window.addEventListener('offline',()=>{streamState='网络断开';showStream()});
window.addEventListener('online',()=>{if(identity)startRealtime()});
