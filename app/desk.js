'use strict';
const types10='思想 问题 观点 私藏书 精读 文献 理论 专题 词典 课程 作家 人物 设定 情节 素材 灵感 小说 诗歌 散文 随笔 剧本 日记 梦境 纪念日 书签'.split(' ');
let kind10='',query10='',order10='日期',last10;
function live10(){return vault10.rows().filter(a=>!a.bin)}
function opt10(values,cur){return values.map(x=>`<option ${cur===x?'selected':''}>${E(x)}</option>`).join('')}
function label10(a){return E(a.title||'未命名')}
function link10(a){return `<button class="chip10" onclick="edit10('${a.id}')">${a.star?'★ ':''}${label10(a)}</button>`}
function desk10(){
 return `<section class="panel d10"><small>私人档案　·　仅存于当前浏览器，定期导出</small><h1>我的书桌</h1>
 <div class="bar10"><select aria-label="新建类型" id="kind10">${opt10(types10,types10.includes(kind10)?kind10:'思想')}</select><button class="btn" onclick="create10($('kind10').value)">＋ 新建</button><button onclick="random10()">随机回顾</button><button onclick="map10()">关系图</button><button onclick="annual10()">年度纪念册</button></div>
 <div class="bar10"><input aria-label="查找私人档案" placeholder="搜索题名、正文、标签…" value="${E(query10)}" oninput="query10=this.value;list10()"><select aria-label="类型筛选" onchange="kind10=this.selectedIndex?this.value:'';list10()">${opt10(['全部','收藏','待解','回收站',...types10],kind10)}</select><select aria-label="排序" onchange="order10=this.value;list10()">${opt10(['日期','最近修改','题名','自定序号'],order10)}</select></div>
 <div id="list10">${cards10()}</div></section>
 <details class="panel d10"><summary>数据与备份</summary><p>本机成员共用设备时可互相切换。私人内容请使用独立浏览器用户。备份含回收站和历史，未加密。</p><div class="bar10"><button onclick="backup10()">导出 JSON</button><button onclick="vault10.allowReload()" id="conflict10" ${vault10.blocked()?'':'hidden'}>已导出冲突，重新加载</button><label>校验并导入<input type="file" accept=".json" onchange="import10(this.files[0])"></label><button onclick="bulk10()">批量录入私藏书</button>${identity?'<button onclick="vault10.cloudSync()">上传个人快照</button><button onclick="vault10.pull().catch(e=>toast(e.message))">恢复快照</button>':''}</div></details>`
}
function match10(a,q){return [a.title,a.body,a.tags,a.origin,a.author,a.type,a.date,a.translation].join(' ').toLowerCase().includes(q.toLowerCase())}
function cards10(){
 const set=vault10.rows().filter(a=>!!a.bin===(kind10==='回收站')&&(!kind10||kind10==='回收站'||a.type===kind10||(kind10==='收藏'&&a.star)||(kind10==='待解'&&a.type==='问题'&&!a.done))&&match10(a,query10));
 set.sort((a,b)=>order10==='最近修改'?b.modified-a.modified:order10==='题名'?a.title.localeCompare(b.title,'zh'):order10==='自定序号'?+a.rank- +b.rank:String(b.date).localeCompare(String(a.date)));
 return set.map(a=>`<article class="entry10"><small>${E(a.date)} · ${E(a.type)} ${E(a.tags)}</small><div>${a.bin?'':link10(a)}${a.bin?label10(a):''}</div><p>${E(a.body.slice(0,110))}</p><div class="bar10">${a.bin?'':`<button onclick="change10('${a.id}','star')">${a.star?'取消收藏':'收藏'}</button>`}<button onclick="change10('${a.id}','bin')">${a.bin?'恢复':'移入回收站'}</button></div></article>`).join('')||'<p>这里还没有符合条件的档案。</p>'
}
function list10(){if($('list10'))$('list10').innerHTML=cards10()}
function change10(id,key){const a=vault10.find(id);a[key]=!a[key];last10=()=>change10(id,key);vault10.commit();list10();$('undo10')?.remove();$('list10').insertAdjacentHTML('beforebegin','<button id="undo10" onclick="last10()">撤销上一步</button>')}
function random10(){let r=live10();if(r.length)edit10(r[Math.floor(Math.random()*r.length)].id);else toast('还没有私人档案')}
function create10(type,init={}){if(!vault10.isReady())return toast("私人档案还未加载，请稍候");edit10(vault10.add({type,...init}).id)}
function bulk10(){
 const s=prompt('每行一本，书名与作者之间用 | 分隔，重复书名跳过');if(!s)return;
 const seen=new Set(live10().filter(a=>a.type==='私藏书').map(a=>a.title));
 let n=0;for(const line of s.split('\n')){const [title,author='']=line.split('|').map(x=>x.trim());if(title&&!seen.has(title)){seen.add(title);vault10.add({type:'私藏书',title,author},false);n++}}
 vault10.commit();list10();toast('已加入 '+n+' 本')
}
const editor10=document.createElement('dialog');editor10.className='folio10 d10';document.body.append(editor10);
let current10,owner10;
editor10.onclose=()=>{vault10.flush();editor10.replaceChildren();current10=null;list10()};
function field10(k,n,a,type='text'){return `<label>${n}<input type="${type}" data-k="${k}" value="${E(a[k])}"></label>`}
function edit10(id){
 const a=vault10.find(id);if(!a||a.bin)return;
 if(current10)vault10.flush();current10=a;owner10=vault10.who();
 const related=live10().filter(b=>a.links.includes(b.id)||b.links.includes(a.id)).sort((x,y)=>String(x.date).localeCompare(String(y.date)));
 editor10.innerHTML=`<div class="bar10"><button onclick="editor10.close()">← 返回</button><small id="saved10" role="status">本机草稿</small><button onclick="vault10.snap(current10);edit10(current10.id)">保存版本</button><button onclick="editor10.classList.toggle('zen10')">沉浸</button></div>
 <input class="title10" aria-label="标题" data-k="title" placeholder="标题" value="${E(a.title)}">
 <div class="bar10"><select data-k="type" aria-label="档案类型">${opt10(types10,a.type)}</select>${field10('date','日期',a,'date')}${field10('tags','标签 / 多级分类',a)}
 ${a.type==='问题'?`<label><input type="checkbox" data-k="done" ${a.done?'checked':''}> 已解决</label>`:''}</div>
 <details ${['私藏书','文献'].includes(a.type)?'open':''}><summary>书目、出处与阅读记录</summary><div class="bar10">${[['author','作者'],['translator','译者'],['publisher','出版社'],['year','出版年'],['isbn','ISBN'],['edition','版次'],['progress','页码 / 总页数'],['score','私人评分'],['mood','心情'],['loan','借给谁 / 归还日'],['rank','自定序号','number']].map(([k,n,t])=>field10(k,n,a,t)).join('')}<label>关联共读书<select data-k="book"><option value="">无</option>${state.books.map(b=>`<option value="${E(b.id)}" ${b.id===a.book?'selected':''}>${E(b.title)}</option>`).join('')}</select></label></div></details>
 <div class="bar10"><button onclick="wrap10('**','**')">粗体</button><button onclick="wrap10('## ','')">分章</button><button onclick="wrap10('> ','')">引用</button><button onclick="wrap10('|甲|乙|\\n|---|---|\\n| | |','')">表格</button><button onclick="preview10()">预览</button><button onclick="$('text10').classList.toggle('paper10')">稿纸</button><button onclick="$('pair10').hidden=!$('pair10').hidden">对照</button></div>
 <div class="split10"><section id="pair10" ${a.origin||a.translation||a.type==='精读'?'':'hidden'}><textarea data-k="origin" placeholder="原文">${E(a.origin)}</textarea><textarea data-k="translation" placeholder="译文 / 对照稿">${E(a.translation)}</textarea></section>
 <textarea aria-label="正文" id="text10" data-k="body" placeholder="正文 · 支持 Markdown">${E(a.body)}</textarea><article id="preview10" hidden></article></div>
 <div class="bar10"><small id="count10">${a.body.length} 字符</small><button onclick="revisit10()">今天重新审视</button><button onclick="annotate10()">批注选段</button><button onclick="outline10()">目录</button></div>
 <div>${media10(a)}</div><h3>关联与观点沿革</h3>${related.map(b=>`<div>${E(b.date)} · ${link10(b)} ${E(b.body.slice(0,90))}</div>`).join('')}
 <details><summary>管理双向链接</summary>${live10().filter(b=>b!==a).map(b=>`<label><input type="checkbox" data-rel="${b.id}" ${a.links.includes(b.id)?'checked':''}>${label10(b)}</label>`).join('')}</details>
 <details><summary>历史版本 · ${a.history.length}</summary>${a.history.map((b,i)=>`<p>${E(b.date)} ${label10(b)} · ${E(b.body.slice(0,60))} <button onclick="restore10(${i})">恢复并保留现稿</button></p>`).join('')}</details>
 <div class="bar10">${['TXT','Markdown','Word','EPUB','APA','BibTeX','打印 / PDF','书签 PNG'].map((n,i)=>`<button onclick="export10(${i})">${n}</button>`).join('')}</div>`;
 editor10.oninput=e=>{
 const el=e.target,k=el.dataset.k,r=el.dataset.rel;
 if(k)a[k]=el.type==='checkbox'?el.checked:el.value;
 else if(r)a.links=el.checked?[...a.links,r]:a.links.filter(id=>id!==r);else return;
 a.modified=Date.now();vault10.schedule();put95('count10',a.body.length+' 字符');
 };
 if(!editor10.open)editor10.showModal();editor10.scrollTop=0;
}
function revisit10(){const a=current10;create10('观点',{title:a.title,links:[a.id],book:a.book})}
function annotate10(){const t=$('text10'),s=t.value.slice(t.selectionStart,t.selectionEnd);if(s)create10('精读',{title:'批注 · '+current10.title,origin:s,links:[current10.id]});else t.placeholder='请先选中正文'}
function restore10(i){const a=current10,b=a.history[i];vault10.snap(a);for(const k of Object.keys(a))if(k!=='history')delete a[k];Object.assign(a,structuredClone(b),{id:b.id,modified:Date.now()});vault10.commit();edit10(a.id)}

function wrap10(x,y){let t=$('text10');t.setRangeText(x+t.value.slice(t.selectionStart,t.selectionEnd)+y,t.selectionStart,t.selectionEnd,'end');t.dispatchEvent(new Event('input',{bubbles:true}));t.focus()}
function preview10(){let p=$('preview10');p.hidden=!p.hidden;if(!p.hidden)p.innerHTML=DOMPurify.sanitize(marked.parse(current10.body),{ALLOWED_TAGS:'p h1 h2 h3 h4 em strong ul ol li br table th td tr tbody thead blockquote pre code del hr'.split(' '),ALLOWED_ATTR:[]})}
function outline10(){const rows=[...current10.body.matchAll(/^#{1,6} .+$/gm)];if(!rows.length)return alert('使用 # 卷名 或 ## 章名 创建目录');const i=prompt(rows.map((x,i)=>(i+1)+' '+x[0]).join('\n'));if(rows[i-1]){const t=$('text10');t.focus();t.setSelectionRange(rows[i-1].index,rows[i-1].index+rows[i-1][0].length);t.blur();t.focus()}}
function annual10(){let year=prompt('纪念册年份',today().slice(0,4));if(!/^\d{4}$/.test(year))return;download10(year+'纪念册.html','<!doctype html><meta charset=utf-8><style>body{margin:8% auto;width:min(90%,42em);background:#faf5e8;color:#41352b;line-height:2}article{white-space:pre-wrap}</style><h1>'+year+' · 隐修</h1>'+live10().filter(a=>String(a.date).startsWith(year)).sort((a,b)=>String(a.date).localeCompare(String(b.date))).map(a=>'<h2>'+label10(a)+'</h2>'+E(a.date)+' · '+E(a.type)+'<article>'+E(a.body)+'</article>').join(''),'text/html')}
function export10(i){
 const a=current10,s=a.title||'未命名',body=s+'\n\n'+a.body;
 if(i<2)return download10(s+(i?'.md':'.txt'),body);
 if(i===4)return download10(s+'.txt',[a.author||'佚名','('+(a.year||'n.d.')+')',s,a.publisher].filter(Boolean).join('. ')+'.');
 if(i===5)return download10(s+'.bib','@book{item'+a.id.replaceAll('-','')+',\n'+['author','year','title','publisher','isbn'].filter(k=>a[k]).map(k=>'  '+k+'={'+String(a[k]).replace(/[{}]/g,'')+'}').join(',\n')+'\n}');
 if(i===6)return print10(body);
 if(i===7){
 const c=document.createElement('canvas');c.width=630;c.height=1680;const g=c.getContext('2d');g.fillStyle='#23483e';g.fillRect(0,0,630,1680);g.strokeStyle='#e1bd89';g.strokeRect(25,25,580,1630);g.fillStyle='#f4dfad';g.font='40px serif';g.fillText('✦　'+s,70,170,490);g.font='34px serif';let y=310,x=70;for(const ch of a.body){if(x>520||ch==='\n'){x=70;y+=62}if(y>1430)break;if(ch!=='\n'){g.fillText(ch,x,y);x+=g.measureText(ch).width}}g.fillText('隐修　·　'+a.date,70,1550,490);return c.toBlob(b=>download10(s+'.png',b,'image/png'))
 }
 const z={},put=(k,v)=>z[k]=fflate.strToU8(v);
 const lines=body.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').split('\n').map(E);
 if(i===2){
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
 put('_rels/.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
 put('word/document.xml','<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+lines.map(l=>'<w:p><w:r><w:t xml:space="preserve">'+l+'</w:t></w:r></w:p>').join('')+'</w:body></w:document>');
 return download10(s+'.docx',fflate.zipSync(z),'application/vnd.openxmlformats-officedocument.wordprocessingml.document')
 }
 z.mimetype=[fflate.strToU8('application/epub+zip'),{level:0}];
 put('META-INF/container.xml','<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="book.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
 put('book.opf',`<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">urn:uuid:${a.id}</dc:identifier><dc:title>${E(s)}</dc:title><dc:language>zh</dc:language><meta property="dcterms:modified">${new Date().toISOString().slice(0,19)}Z</meta></metadata><manifest><item id="book" properties="nav" href="book.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="book"/></spine></package>`);
 put('book.xhtml',`<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>${E(s)}</title></head><body><nav epub:type="toc"><ol><li><a href="#start">${E(s)}</a></li></ol></nav><section id="start">${lines.map(l=>'<p>'+l+'</p>').join('')}</section></body></html>`);
 download10(s+'.epub',fflate.zipSync(z),'application/epub+zip')
}
function print10(s){const w=window.open('','_blank');if(!w)return alert('请允许弹窗后重试');w.opener=null;w.document.body.style='white-space:pre-wrap;line-height:1.9;margin:8%';w.document.body.textContent=s;w.print()}
function map10(){
 const rows=live10().filter(a=>a.links.length||live10().some(b=>b.links.includes(a.id))).slice(0,36);
 if(!rows.length)return toast('在档案内管理双向链接后，这里会显示关系图');
 const xy=i=>[400+280*Math.cos(6.283*i/rows.length),390+300*Math.sin(6.283*i/rows.length)];
 let svg='<svg viewBox="0 0 800 800" width="100%">';
 rows.forEach((a,i)=>a.links.forEach(id=>{const j=rows.findIndex(b=>b.id===id);if(j>=0)svg+=`<line x1="${xy(i)[0]}" y1="${xy(i)[1]}" x2="${xy(j)[0]}" y2="${xy(j)[1]}" stroke="#be905b" stroke-width="3"/>`}));
 rows.forEach((a,i)=>svg+=`<text text-anchor="middle" fill="currentColor" font-size="22" x="${xy(i)[0]}" y="${xy(i)[1]}">${E(a.title.slice(0,9))}</text>`);
 popup10('关联档案 · 前 36 项',svg+'</svg>'+rows.map(link10).join(''))
}
