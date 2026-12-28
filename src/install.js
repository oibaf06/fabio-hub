// Offer an install without interrupting navigation; browser consent is required.
let deferredPrompt=null,installedThisSession=false;
const installed=()=>installedThisSession||window.matchMedia('(display-mode: standalone)').matches||window.matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
const read=(key)=>{try{return localStorage.getItem(key)}catch{return null}};
const write=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
const sessionRead=()=>{try{return sessionStorage.getItem('fab-hub:install-dismissed')}catch{return null}};
const sessionDismiss=()=>{try{sessionStorage.setItem('fab-hub:install-dismissed','1')}catch{}};
const banner=document.querySelector('#installBanner');
function close(){if(banner)banner.hidden=true}
function show(force=false){if(!banner||installed()||(!force&&(read('fab-hub:installed')||sessionRead())))return;banner.hidden=false;}
function fallback(){
 if(!banner)return;
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 banner.querySelector('.install-detail').textContent=ios?'Tocca Condividi, poi Aggiungi alla schermata Home.':'Apri il menu del browser ⋮ e scegli Installa app oppure Aggiungi a schermata Home.';
 banner.querySelector('.install-now').hidden=true;
}
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredPrompt=event;if(banner)banner.querySelector('.install-now').hidden=false;if(!sessionRead())show(true)});
window.addEventListener('appinstalled',()=>{installedThisSession=true;deferredPrompt=null;write('fab-hub:installed','1');close()});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.action==='showInstall'){if(banner){banner.querySelector('.install-now').hidden=false;banner.querySelector('.install-detail').textContent='Aprilo con un tocco dalla schermata Home.'}show(true);return}
 if(b.id==='installDismiss'){sessionDismiss();close();return}
 if(b.id!=='installNow')return;
 if(deferredPrompt){const prompt=deferredPrompt;deferredPrompt=null;try{await prompt.prompt();const {outcome}=await prompt.userChoice;if(outcome==='accepted'){installedThisSession=true;write('fab-hub:installed','1');close()}else{sessionDismiss();close()}}catch{fallback()}return}
 if(typeof navigator.install==='function'){try{await navigator.install();installedThisSession=true;write('fab-hub:installed','1');close();return}catch{}}
 fallback();
});
if(!installed()&&!read('fab-hub:installed')&&!sessionRead())setTimeout(()=>show(),900);
if('serviceWorker' in navigator&&window.isSecureContext){navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(error=>console.warn('Installazione app:',error.message))}
