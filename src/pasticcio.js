import {recipe} from './recipe.js';
import './pasticcio.css';

const ingredients=[
 ['pasta','Sfoglie fresche sottili da forno',720],
 ['speck','Speck a fette',360],
 ['scamorza','Scamorza affumicata',504],
 ['pistacchi','Pistacchi sgusciati non salati per il pesto',240],['olio','Olio extravergine di oliva delicato',84],['acqua','Acqua fredda',48],
 ['granella','Granella di pistacchi non salati',96],
 ['grana','Parmigiano (36 g per il pesto, 168 g per gli strati)',204],
 ['latte','Latte intero',2040,'ml'],
 ['burro','Burro',168],
 ['farina','Farina 00',168],
 ['sale','Sale fino'],['pepe','Pepe nero'],['noce','Noce moscata']
];
const qty=([,,amount,unit='g'],n=1)=>amount?amount/n+' '+unit:'q.b.';
const rows=(items,render)=>items.map(render).join('');
const clock=t=>[Math.floor(t/60)%24,t%60].map(n=>String(n).padStart(2,'0')).join(':');
function method(data,row){
 const begin=data.start??1440, separate=data.batches===1;
 let elapsed=0;
 const at=t=>(begin===1440?'':clock(begin+t)+(begin+t>=1440?' (+'+Math.floor((begin+t)/1440)+' g)':'')+' · ')+'+'+t+' min';
 const step=(key,title,detail,work,wait=0)=>{
  const minutes=data['work_'+key]??work;
  const stamp=at(elapsed);
  elapsed+=(minutes??0)+wait;
  return row(['step_'+key,'<small>'+stamp+'</small><h3>'+title+'</h3>'+detail,wait?wait+' min':''])+
   (work===undefined?'':'<div class="minutes"><label>Lavorazione (min)<input type="number" min="0" max="1440" step="1" inputmode="numeric" data-key="work_'+key+'" value="'+minutes+'"></label></div>');
 };
 const prep=step('pesto','Pesto di pistacchi fatto in casa','Trita a impulsi 240 g di pistacchi sgusciati non salati, tenendo separata la granella. Aggiungi 36 g di Parmigiano e versa a filo 84 g di olio extravergine delicato. Frulla a brevi intervalli, raccogliendo il composto dalle pareti. Aggiungi gradualmente 48 g di acqua fredda fino a ottenere una crema. Usa tutti i 408 g nella besciamella.',10)+step('sauce','Besciamella al pistacchio','Scalda 2,04 l di latte. Sciogli 168 g di burro, incorpora 168 g di farina e mescola per 2 minuti. Versa il latte poco alla volta, lavorando con la frusta. Quando la salsa vela il cucchiaio, spegni. Unisci tutto il pesto fatto in casa, poca noce moscata e pepe. Assaggia prima di salare. Dividi la salsa a metà.',20)+
 step('filling','Prepara il ripieno','Taglia 504 g di scamorza a cubetti e 360 g di speck a striscioline. Rosola metà dello speck per 2 minuti senza olio. Dividi tutto tra le teglie. Preriscalda il forno a '+(separate?'180 °C statico.':'170 °C ventilato.'),10)+
 rows([1,2],n=>step('tray'+n,'Componi la teglia '+n,'Vela il fondo di besciamella. Alterna 360 g di sfoglie con la salsa, 180 g di speck, 252 g di scamorza, 84 g di parmigiano e 24 g di granella. Forma 4–5 strati. Copri bene gli angoli e termina con besciamella e formaggi.',10));
 const bake=(id,title,detail)=>step(id,title,detail+' Controlla dopo 25 minuti e sforna quando la pasta è tenera e la superficie dorata. Segui anche i tempi sulla confezione delle sfoglie.',undefined,30);
 let oven=separate?bake('first','Inforna la prima teglia','Cuoci a 180 °C statico sul ripiano centrale.'):bake('both','Inforna entrambe le teglie','Cuoci a 170 °C ventilato su due livelli. Scambia le teglie a metà cottura se la doratura è irregolare.');
 if(separate) oven+=bake('second','Sforna la prima e inforna la seconda','Distribuisci 24 g di granella sulla prima e lasciala riposare mentre la seconda cuoce a 180 °C statico.');
 oven+=step(separate?'rest_one':'rest_both','Granella e riposo',separate?'Completa la seconda teglia con 24 g di granella.':'Distribuisci gli ultimi 24 g di granella su ciascuna teglia.',undefined,10);
 return '<article><h2>Organizza la cucina</h2><label class="start-time">Ora di inizio<input type="time" data-key="start" value="'+(begin===1440?'':clock(begin))+'"></label>'+
 '<label>Cottura<select data-key="batches"><option value="0">Insieme · ventilato</option><option value="1" '+(separate?'selected':'')+'>Una alla volta · statico</option></select></label>'+
 '<aside><small>IN TAVOLA · STIMA</small><h2>'+at(elapsed)+'</h2>Calcolo con 30 minuti di forno per infornata e 10 di riposo.</aside></article><article><h2>Preparazione</h2>'+prep+'</article><article><h2>Forno e servizio</h2>'+oven+'</article>';
}
export function pasticcio(root,db){
 root.classList.add('pasticcio');
 recipe(root,db,'fabio_hub_pasticcio',(root,data,page,row)=>{
  const count=ingredients.filter(([key])=>data[key]).length;
  const header='<header><small>RICETTARIO DI CASA　♡　02 TEGLIE</small><h1>Il pasticcio</h1>Pistacchio, speck e scamorza affumicata<br><strong>12 porzioni · 6 per teglia</strong></header>';
  const nav='<nav>'+rows(['Dosi','Spesa '+count+'/'+ingredients.length,'Procedimento'],(name,i)=>'<button data-page="'+i+'" aria-pressed="'+(page===i)+'">'+name+'</button>')+'</nav><div role="status"></div>';
  root.innerHTML=header+nav+(page===0?
   '<article><h2>Due teglie da 24 × 30 cm</h2><p>Prepara 408 g di pesto fatto in casa. Fai una sola besciamella e dividila a metà. Scegli sfoglie che vadano direttamente in forno.</p><table><thead><tr><th>Ingrediente</th><th>Totale</th><th>Per teglia</th></tr></thead><tbody>'+rows(ingredients,x=>'<tr><td>'+x[1]+'</td><td>'+qty(x)+'</td><td>'+qty(x,2)+'</td></tr>')+'</tbody></table><aside>🌿 Per una finitura croccante, tieni da parte 48 g di granella da aggiungere dopo la cottura.</aside></article>':
   page===1?'<article><h2>Spesa per 12</h2><progress max="'+ingredients.length+'" value="'+count+'"></progress>'+(count===ingredients.length?'Tutto pronto! ♡':'Da prendere · '+(ingredients.length-count))+rows(ingredients,x=>row([x[0],x[1],qty(x)]))+'</article>':method(data,row));
 });
}
