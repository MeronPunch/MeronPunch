// A4 image PDF for predictable local glyph rendering. Native print remains available.
async function paper12(name,text){
 const c=document.createElement('canvas');c.width=1240;c.height=1754;
 const g=c.getContext('2d'),parts=[],offsets=[0],pages=[];let size=0,y=0;
 function put(s){const v=typeof s==='string'?new TextEncoder().encode(s):s;parts.push(v);size+=v.length}
 function obj(i,s){offsets[i]=size;put(i+' 0 obj\n'+s+'\nendobj\n')}
 put('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 function begin(){
  g.fillStyle='white';g.fillRect(0,0,1240,1754);
  g.fillStyle='#436153';g.font='24px sans-serif';g.fillText('隐修读书会',112,100);
  g.fillText(String(pages.length+1),1080,1665);g.fillRect(112,123,1016,2);
  g.fillStyle='#242b26';y=195
 }
 async function finish(){
  const blob=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.94))
  const i=3+pages.length*3;pages.push(i+' 0 R')
  obj(i,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Art '+(i+2)+' 0 R >> >> /Contents '+(i+1)+' 0 R >>')
  const cmd='q 595 0 0 842 0 0 cm /Art Do Q\n'
  obj(i+1,'<< /Length '+cmd.length+' >>\nstream\n'+cmd+'endstream')
  offsets[i+2]=size;put((i+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+blob.size+' >>\nstream\n')
  put(new Uint8Array(await blob.arrayBuffer()));put('\nendstream\nendobj\n')
 }
 begin()
 let first=true
 for(const para of text.replace(/\r\n?/g,'\n').split('\n')){
  g.font=first?'bold 42px serif':'30px serif'
  let line='',width=0
  async function row(){
   if(y>1580){const font=g.font;await finish();begin();g.font=font}
   g.fillText(line,112,y,1016);y+=first?72:53;line='';width=0
  }
  for(const ch of para){const w=g.measureText(ch).width;if(width+w>1016)await row();line+=ch;width+=w}
  await row();first=false
 }
 await finish();obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.join(' ')+'] >>')
 const x=size;put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n')
 for(const n of offsets.slice(1))put(String(n).padStart(10,'0')+' 00000 n \n')
 put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF')
 download10(name+'.pdf',new Blob(parts),'application/pdf')
}
function document12(format,title,fields){
 const name=(title||'笔记').replace(/[\\/:*?"<>|]/g,'-').slice(0,80)
 const body=[title,...fields].filter(Boolean).join('\n\n')
 if(format==='print')return print10(body)
 if(format==='pdf'){toast('正在排版 PDF');return paper12(name,body).catch(()=>alert('生成失败，请选择打印并另存 PDF'))}
 return word12(name,body)
}
function sharedPaper12(button,format){
 const n=state.notes.find(n=>n.id===button.dataset.id)
 if(n)document12(format,n.title||n.type,[[member(n.member),bookTitle(n.book),n.location,n.date].filter(Boolean).join(' · '),n.content,n.tags])
}
function word12(s,body){
 const z={},put=(k,v)=>z[k]=fflate.strToU8(v);
 const lines=body.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').split('\n').map(E);

 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
 put('_rels/.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
 put('word/document.xml','<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+lines.map(l=>'<w:p><w:r><w:t xml:space="preserve">'+l+'</w:t></w:r></w:p>').join('')+'</w:body></w:document>');
 return download10(s+'.docx',fflate.zipSync(z),'application/vnd.openxmlformats-officedocument.wordprocessingml.document')
 }
