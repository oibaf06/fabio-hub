import './focaccia.css';

const flavors = [
 ['🧅 Cipolla e rosmarino','0,50–1 €',{bianca:1,rosmarino:0,grosso:0},'Affetta la cipolla finissima e massaggiala con olio e sale prima di infornare.'],
 ['🧀 Rossa e scamorza','2–3 €',{rossa:1,scamorza:75,pepe:0},'Inforna con la cipolla a velo. Aggiungi scamorza e pepe negli ultimi 8–10 minuti.'],
 ['🫒 Pomodorini secchi e olive','1,50–2,50 €',{secchi:40,olive:40,origano:0},'Premi le olive nella pasta con l’origano. Unisci i pomodorini sgocciolati a pezzetti negli ultimi 5 minuti.'],
 ['🥔 Patate e rosmarino','0,50–1 €',{patate:1,rosmarino:0,grosso:0,pepe:0},'Taglia le patate a lamelle di 1 mm. Condisci e disponi in un solo strato prima della cottura.'],
 ['🍅 Pomodorini e origano','1–2 €',{freschi:125,aglio:0.5,origano:0,basilico:0},'Affonda i pomodorini tagliati a metà, profuma con aglio e origano. Basilico fresco all’uscita.'],
 ['🌿 Rosmarino e sale grosso','0,30–0,60 €',{rosmarino:0,grosso:0},'Passa gli aghi di rosmarino in poco olio, distribuiscili sulla salamoia e premi leggermente. Aggiungi poco sale grosso prima di infornare.'],
 ['🫒 Cipolla e olive taggiasche','2–3 €',{bianca:0.5,taggiasche:40},'Affetta finemente la cipolla, condiscila con poco olio e distribuiscila sulla pasta. Premi le olive sgocciolate nei buchini. Evita altro sale.']
];
const names={taggiasche:'Olive taggiasche denocciolate, sgocciolate',bianca:'Cipolle bianche',rossa:'Cipolle rosse',rosmarino:'Rosmarino',grosso:'Sale grosso',pepe:'Pepe',scamorza:'Scamorza affumicata',secchi:'Pomodorini secchi sott’olio, sgocciolati',olive:'Olive nere denocciolate',origano:'Origano',patate:'Patate medie',aglio:'Aglio',freschi:'Pomodorini ciliegino',basilico:'Basilico facoltativo'};
function extras(choices){
 const sums={};
 for(const n of choices)for(const [k,v] of Object.entries(flavors[n][2])) sums[k]=(sums[k]||0)+v;
 return Object.entries(sums).map(([k,v])=>[k+'_'+v*2,names[k],!v?'q.b.':k==='aglio'?v.toLocaleString('it')+' sp.':v>=40?v+' g':v.toLocaleString('it')]);
}
const base=[['farina','Farina tipo 0','800 g'],['lievito','Lievito di birra','6 g fresco o 2 g secco'],['sale','Sale fino','24 g + q.b.'],['olio','Olio extravergine','140 g + teglie'],['mais','Farina da polenta','q.b.']];
const phases=[
 ['🌙 La sera prima',[
 'Disponi 800 g di farina a fontana. Unisci il lievito (sbriciolalo se fresco) e 560 g di acqua a temperatura ambiente. Impasta.|15 min di riposo',
 'Aggiungi 24 g di sale con altri 3 cucchiai d’acqua. Strizza l’impasto tra le mani per incorporarli.|15 min di riposo',
 'Incorpora 40 g di olio poco alla volta. È la dose che ti suggerisco, sul foglio manca.|15 min di riposo',
 ...[1,2,3].map(n=>'Pieghe '+n+'/3 · Solleva un lembo e ripiegalo al centro. Ruota la ciotola e ripeti sui quattro lati.|40 min di riposo'),
 'Ungi due teglie e spolverale di farina da polenta. Dividi l’impasto a metà, trasferiscilo nelle teglie e copri.|In frigo tutta la notte']],
 ['☀️ La mattina dopo',[
 'Togli entrambe le teglie dal frigo e lasciale lievitare coperte a temperatura ambiente.|1 ora e 30 min',
 'Preriscalda il forno ventilato a 220 °C. Emulsiona 100 g di olio con 60 g d’acqua e un pizzico di sale.',
 'Allarga delicatamente la pasta, fai i buchini con i polpastrelli e distribuisci la salamoia sulle due teglie. Segui i consigli per ogni teglia.',
 'Inforna a 220 °C ventilato. Controlla che il fondo sia dorato prima di sfornare.|25–30 min']]
];
const unsetTime=1440;
function clock(minutes){
 return [Math.floor(minutes/60)%24,minutes%60].map(n=>String(n).padStart(2,'0')).join(':');
}
function procedure(tips,row,data){
 const custom=data.fridge_mode===1;
 const fridgeMinutes=data.wait_0_6 || 480;
 let morning;
 return phases.map(([title,steps],p)=>{
  const manual=data['start_'+p]??unsetTime;
  const begin=p && custom ? morning??unsetTime : manual;
  const input=p && custom
   ? '<p><strong>'+(morning===undefined?'Imposta l’ora di inizio della sera per calcolare il ritiro dal frigo.':'Fuori dal frigo alle '+clock(morning))+'</strong></p>'
   : '<label class="start-time">Ora di inizio · '+(p?'mattina':'sera')+'<input type="time" data-key="start_'+p+'" value="'+(manual===unsetTime?'':clock(manual))+'"></label>';
  let elapsed=0;
  const rows=steps.map((step,i)=>{
   const [label,duration]=step.split('|');
   const hours=Math.floor(elapsed/60), minutes=elapsed%60;
   const time=[hours && hours+' h',minutes && minutes+' min'].filter(Boolean).join(' ') || '0 min';
   const total=begin+elapsed;
   const at=begin===unsetTime?'':clock(total)+(total>=1440?' (+'+Math.floor(total/1440)+' g)':'')+' · ';
   const start='<small>⏱ '+at+'+'+time+'</small><br>';
   const id=p+'_'+i;
   const fridge=id==='0_6', oven=id==='1_3';
   const work=data['work_'+id]??0;
   const wait=fridge?(custom?fridgeMinutes:0):p?[90,0,0,25][i]:[15,15,15,40,40,40][i];
   const field=(key,name,value,min=0)=>'<label>'+name+' (min)<input type="number" inputmode="numeric" min="'+min+'" max="1440" step="1" data-key="'+key+'_'+id+'" value="'+value+'"></label>';
   const mode=fridge?'<label>Lievitazione in frigo<select data-key="fridge_mode"><option value="0">Tutta la notte</option><option value="1" '+(custom?'selected':'')+'>Durata personalizzata</option></select></label>'+(custom?field('wait','Durata in frigo',fridgeMinutes,1):''):'';
   const fields='<div class="minutes">'+field('work','Lavorazione',work)+mode+'</div>';
   elapsed+=work+wait;
   if(fridge && wait && begin!==unsetTime) morning=(begin+elapsed)%1440;
   const finish=mins=>begin===unsetTime?'+'+mins+' min':clock(begin+mins)+(begin+mins>=1440?' (+'+Math.floor((begin+mins)/1440)+' g)':'');
   const end=oven?'<p><strong>Fine cottura stimata · '+finish(elapsed)+' – '+finish(elapsed+5)+'</strong></p>':'';
   return row(['step_'+id,start+label,fridge?'':duration])+fields+end+(p===1&&i===2?'<aside>'+tips+'</aside>':'');
  }).join('');
  const note=p?(custom?'Orario calcolato dalla durata in frigo.':'Inserisci l’ora in cui togli le teglie dal frigo.'):'Gli orari includono i minuti di lavorazione e i riposi fissi della ricetta.';
  return '<article><h2>'+title+'</h2>'+input+'<p>'+note+'</p>'+rows+'</article>';
 }).join('');
}
export function focaccia(root,db){
 const table='fabio_hub_focaccia';
 let data={},page=null,busy=false;
 const status=()=>root.querySelector('[role=status]');
 const row=([key,label,qty])=>'<label class="fr"><input type="checkbox" data-key="'+key+'" '+(data[key]?'checked':'')+'><span>'+label+'</span>'+(qty?'<b>'+qty+'</b>':'')+'</label>';
 function draw(){
  const choices=[0,1,2,3].map(i=>data['flavor_'+i]??(i<2?5:6));
  const items=[...base,...extras(choices)];
  const count=items.filter(([k])=>data[k]).length;
  const tips=choices.map((n,i)=>{
   const whole=n===choices[i^1];
   if(whole && i%2) return '';
   const tray=whole?1+i/2:['1A','1B','2A','2B'][i];
   return '<p><strong>Teglia '+tray+' · '+flavors[n][0]+'</strong><br>'+flavors[n][3]+'</p>';
  }).join('');
  root.innerHTML=`<header><small>RICETTARIO DI CASA　♡　02 TEGLIE</small><h1>La focaccia</h1>Ciao Principessina! 👑 Sono ChatGPT, il tuo assistente di cucina. Tu scegli i gusti, io preparo la lista. A Fabio lasciamo le teglie da lavare!</header>
  <nav>${['Gusti','Spesa '+count+'/'+items.length,'Procedimento'].map((t,i)=>'<button data-page="'+i+'" aria-pressed="'+(page===i)+'">'+t+'</button>').join('')}</nav>
  <div role="status"></div>
  ${page===0?`<article><h2>Due teglie, quattro metà</h2>Scegli lo stesso gusto due volte per una teglia intera.
  ${choices.map((n,i)=>'<label class="pick">'+['1A','1B','2A','2B'][i]+'<select data-key="flavor_'+i+'">'+flavors.map(([name],j)=>'<option value="'+j+'" '+(j===n?'selected':'')+'>'+name+'</option>').join('')+'</select></label>').join('')}</article>
  <h2>Sette idee economiche</h2>Stime per una teglia intera, impasto escluso.
  ${flavors.map(([name,cost,_,tip],i)=>'<article><small>'+cost+'</small><h3>'+name+'</h3>'+extras([i,i]).map(([,s,q])=>s+' '+q).join(' · ')+'<p>'+tip+'</p></article>').join('')}`:
  page===1?`<article><h2>Spesa condivisa</h2><progress max="${items.length}" value="${count}"></progress>${count===items.length?'Tutto pronto! ♡':'Da prendere · '+(items.length-count)}
  <h3>Impasto e salamoia</h3>${base.map(row).join('')}<p>Acqua di casa · 560 g + 3 cucchiai per il sale e 60 g per la salamoia.</p>
  <h3>Per i gusti scelti</h3>${items.slice(base.length).map(row).join('')}</article>`:
  procedure(tips,row,data)}`;
 }
 async function load(){
  if(busy||!root.isConnected)return;
  busy=true;
  try{
   const {data:rows,error}=await db.from(table).select('item,value');
   if(error)throw error;
   data=Object.fromEntries(rows.map(r=>[r.item,r.value]));
   page??=data.page??0;
   draw();
  }catch{root.innerHTML='<p>Lista non disponibile. <button data-retry>Riprova</button></p>'}
  finally{busy=false}
 }
 root.onclick=e=>{
  if(e.target.hasAttribute('data-retry'))load();
  if(e.target.dataset.page!==undefined&&!busy) save('page',Number(e.target.dataset.page));
 };
 root.onchange=async e=>{
  const el=e.target,item=el.dataset.key,value=el.type==='time'
   ? (el.value ? el.valueAsNumber/60000 : unsetTime)
   : el.type==='checkbox'?Number(el.checked):Number(el.value);
  if(el.type==='number' && (el.value==='' || !Number.isInteger(value) || value<Number(el.min) || value>1440)){
   draw();
   status().textContent='Inserisci un numero intero da '+el.min+' a 1440 minuti.';
   return;
  }
  return save(item,value);
 };
 async function save(item,value){
  if(busy){draw();return}
  busy=true;
  root.querySelectorAll('input,select,button').forEach(x=>x.disabled=true);
  status().textContent='Salvataggio…';
  try{
   const {error}=await db.from(table).upsert({item,value}).select('item').single();
   if(error)throw error;
   data[item]=value;
   if(item==='page') page=value;
   draw();
   status().textContent='Salvato su Supabase ✓';
   root.querySelector('[data-key="'+item+'"]')?.focus({preventScroll:true});
  }catch{draw();status().textContent='Modifica non salvata. Riprova.'}
  finally{busy=false}
 };
 root.textContent='Carico la ricetta…';load();
 const focus=()=>root.isConnected?load():window.removeEventListener('focus',focus);
 window.addEventListener('focus',focus);
}
