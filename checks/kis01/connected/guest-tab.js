// Two open copies of this guest share the pilot AND the story. A page
// showing an older checkpoint must not replace either half of a newer one.
// Leave the host's secondary session copy and unavailable-storage paths intact.
const kisTab=(()=>{
 const storyKey='kis-connected-story-01';
 const keys=[KEY,storyKey];
 const read=k=>{try{return localStorage.getItem(k)}catch{return undefined}};
 const last=new Map(keys.map(k=>[k,read(k)]));
 let stale=false;
 function pause(){
   if(stale)return;
   stale=true;
   const dialog=document.createElement('dialog');
   dialog.id='kisPaused';
   dialog.setAttribute('aria-label','A newer save');
   dialog.innerHTML='<h2>Game paused</h2><p>Your game changed in another window or tab. Open your latest save to keep playing.</p><button>Open latest save</button>';
   dialog.oncancel=e=>e.preventDefault();
   dialog.querySelector('button').onclick=()=>location.reload();
   document.body.append(dialog);
   dialog.showModal();
 }
 function current(){
   if(stale)return false;
   for(const key of keys){
     const before=last.get(key),now=read(key);
     if(now===before||now===undefined||before===undefined)continue;
     // Opening a second view can refresh only the save time.
     if(key===KEY&&before&&now){
       try{
         const a=JSON.parse(before),b=JSON.parse(now);
         delete a.t;delete b.t;
         if(JSON.stringify(a)===JSON.stringify(b)){last.set(key,now);continue}
       }catch{}
     }
     pause();return false;
   }
   return true;
 }
 function store(key,raw){
   if(!current())return false;
   localStorage.setItem(key,raw);
   last.set(key,raw);
   return true;
 }
 window.addEventListener('storage',event=>{
   if(keys.includes(event.key)&&event.storageArea===localStorage)current();
 });
 window.addEventListener('pageshow',()=>current());
 // Block a tap on an old choice even before the storage event arrives.
 for(const type of ['pointerdown','click','keydown']){
   window.addEventListener(type,e=>{
     if(e.target.closest?.('#kisPaused')||current())return;
     e.stopImmediatePropagation();e.preventDefault();
   },true);
 }
 return {current,store};
})();
