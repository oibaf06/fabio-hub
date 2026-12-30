alter table public.fabio_hub_pasticcio drop constraint fabio_hub_pasticcio_check,
 add constraint fabio_hub_pasticcio_check check (case
 when item='page' then value between 0 and 2
 when item='start' or item in ('work_pesto','work_sauce','work_filling','work_tray1','work_tray2') then value between 0 and 1440
 when item in ('batches','pasta','speck','scamorza','pesto','pistacchi','olio','acqua','step_pesto','granella','grana','latte','burro','farina','sale','pepe','noce','step_sauce','step_filling','step_tray1','step_tray2','step_first','step_second','step_both','step_rest_one','step_rest_both') then value in (0,1)
 else false end);