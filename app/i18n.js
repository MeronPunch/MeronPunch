'use strict';
// Translate navigation keys only. Never process document, message or profile text.
const terms11={
 zh:'常用|起居|阅读|研习|陪伴|管理|首页|个人空间|共同小屋|阁楼工坊|私人房间|朋友之间|思想花园|图书馆|阅读笔记|读后书评|思想档案|待读与投票|延伸阅读|年度回顾|私人书桌|文学创作室|读书会|共读日历|专注室|专注房间|静坐空间|聊天室|设置|搜索|信箱|偏好|＋ 灵感|全部|更多|书架|专注|书桌',
 ja:'お気に入り|暮らし|読書|学び|交流|管理|ホーム|マイページ|みんなの部屋|屋根裏|自分の部屋|友だち|思索の庭|図書館|読書ノート|書評|思索の記録|読みたい本・投票|関連図書|一年の記録|私の机|創作室|読書会|カレンダー|集中室|集中ルーム|静かな時間|チャット|設定|検索|手紙|個人設定|＋ 発想|一覧|その他|本棚|集中|机',
 en:'Pinned|Living|Reading|Study|Together|Manage|Home|Profile|Common room|Attic|My room|Friends|Garden|Library|Notes|Reviews|Ideas|Reading list|Further reading|Year in books|Private desk|Writing studio|Book club|Calendar|Focus lobby|Focus room|Stillness|Chat|Settings|Search|Mail|Preferences|＋ Idea|All|More|Shelf|Focus|Desk'
};
function navText11(){
 const keys=['常用','起居','阅读','研习','陪伴','管理','home','space','room7','loft','den','social7','memory','books','notes','reviews','themes','wishlist','links','year','desk','writing','meetings','salon','hall','focus','silence','talk','settings','search','mail','prefs','idea','all','more','shelf','timer','table'];
 const lang=preference().lang11||'zh',words=(terms11[lang]||terms11.zh).split('|');
 return {...Object.fromEntries(keys.map((k,i)=>[k,words[i]])),...({zh:{共读:'共读空间',home:'共读首页',draw:'共读书单',salon:'共读日历',a:'读书会',b:'书架',c:'笔记',d:'日历',e:'专注'},ja:{共读:'読書会',draw:'本の抽選',a:'読書会',b:'本棚',c:'ノート',d:'予定',e:'集中'},en:{共读:'Book club',draw:'Book draw',a:'Club',b:'Shelf',c:'Notes',d:'Dates',e:'Focus'}}[lang]||{})}
}
function translate11(){
 const t=navText11();
 for(const [name,keys] of Object.entries({dock10:['a','b','c','d','e','more'],bar10:['search','mail','prefs','idea','all']}))
 keys.forEach((k,i)=>$(name).children[i].textContent=t[k])
}
function language11(){return '<label>导航语言 · Navigation · ナビ<select id="locale11" onchange="savePref({lang11:this.value});render()">'+['zh','ja','en'].map((k,i)=>'<option value="'+k+'" '+(preference().lang11===k?'selected':'')+'>'+['简体中文','日本語','English'][i]+'</option>').join('')+'</select></label>'}
