$('loginForm').addEventListener('submit',authenticate);render();accountGate();window.addEventListener('DOMContentLoaded',boot5);

$('loginForm').addEventListener('invalid',e=>{
  if(['loginKey','loginUrl'].includes(e.target.id))e.target.closest('details').open=true;
},true);
$('save92').addEventListener('change',()=>{
 $('saveHint').hidden=!$('save92').checked;
});
async function offerPassword92(username,password){
 try{
  if(!window.isSecureContext||!window.PasswordCredential||!navigator.credentials?.store)throw Error();
  await navigator.credentials.store(new window.PasswordCredential({id:username,password}));
 }catch{
  toast('请用系统密码管理器保存账号和密码，网站不会保存明文密码。');
 }
}
$('albums93').innerHTML=albums93.map((a,i)=>`<option value="${i}">${a[1]}</option>`).join('');
pick93(0);
