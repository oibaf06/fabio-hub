create table public.fabio_hub_pasticcio (
 item text primary key,
 value smallint not null,
 check (case
 when item='page' then value between 0 and 2
 when item='start' or item in ('work_sauce','work_filling','work_tray1','work_tray2') then value between 0 and 1440
 when item in ('batches','pasta','speck','scamorza','pesto','granella','grana','latte','burro','farina','sale','pepe','noce','step_sauce','step_filling','step_tray1','step_tray2','step_first','step_second','step_both','step_rest_one','step_rest_both') then value in (0,1)
 else false end)
);
alter table public.fabio_hub_pasticcio enable row level security;
revoke all on public.fabio_hub_pasticcio from anon, authenticated, public;
grant select,insert,update on public.fabio_hub_pasticcio to authenticated;
create policy household on public.fabio_hub_pasticcio for all to authenticated
using (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())))
with check (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())));
insert into public.fabio_hub_pasticcio(item,value) values
 ('page',0),('start',1440),('work_sauce',20),('work_filling',10),('work_tray1',10),('work_tray2',10),
 ('batches',0),('pasta',0),('speck',0),('scamorza',0),('pesto',0),('granella',0),('grana',0),('latte',0),('burro',0),('farina',0),('sale',0),('pepe',0),('noce',0),('step_sauce',0),('step_filling',0),('step_tray1',0),('step_tray2',0),('step_first',0),('step_second',0),('step_both',0),('step_rest_one',0),('step_rest_both',0);
