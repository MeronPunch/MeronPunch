// 只配置隔离项目的公开参数。未配置时禁止登录和注册。
window.CLUB_PROJECT={"url": "https://apoxjqutyugntwfhtqwr.supabase.co", "key": "sb_publishable_Y6M4SbU1l3LbrRUi0hMjnA_fRnH2O3l"};
const shelfStorage={
 getItem:k=>localStorage.getItem('hermit-v1-live:'+k),
 setItem:(k,v)=>localStorage.setItem('hermit-v1-live:'+k,v),
 removeItem:k=>localStorage.removeItem('hermit-v1-live:'+k)
}
