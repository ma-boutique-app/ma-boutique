const b=document.createElement('button');
b.id='inst';b.type='button';b.textContent='Installer l’application';
b.style.cssText='display:none;position:fixed;right:12px;bottom:84px;z-index:8;background:#ffc425;color:#14603e;border:0;border-radius:24px;padding:12px 18px;font-weight:700';
document.body.appendChild(b);
const h=document.querySelector('#login h2');
if(h){
 const g=document.createElement('div');
 g.style.cssText='display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;margin-bottom:10px';
 for(const n of ['ventes','stock','bilan']){
  const i=new Image();i.src='image-'+n+'.png';i.alt=n;
  i.style.cssText='width:80%;border-radius:12px;scroll-snap-align:start';
  g.appendChild(i);
 }
 h.after(g);
}
(()=>{
 const b=document.getElementById('inst');
 if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 let ev=null;
 if(ios)b.style.display='block';
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;b.style.display='block'});
 addEventListener('appinstalled',()=>b.style.display='none');
 b.onclick=async()=>{
  if(ev){ev.prompt();await ev.userChoice;ev=null;b.style.display='none'}
  else if(ios){b.textContent='Touchez Partager, puis « Sur l’écran d’accueil »'}
 };
})();
