const unsetTime=1440;
export function recipe(root,db,table,render){
 let data={},page=null,busy=false;
 const status=()=>root.querySelector('[role=status]');
 const row=([key,label,qty])=>'<label class="fr"><input type="checkbox" data-key="'+key+'" '+(data[key]?'checked':'')+'><span>'+label+'</span>'+(qty?'<b>'+qty+'</b>':'')+'</label>';
 function draw(){render(root,data,page,row)}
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
