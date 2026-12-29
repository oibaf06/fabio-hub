alter table public.fabio_hub_focaccia
 drop constraint fabio_hub_focaccia_value_check,
 add constraint fabio_hub_focaccia_value_check check (value between 0 and 4 or (item ~ '^flavor_[0-3]$' and value in (5,6)) or (item in ('start_0','start_1') and value between 0 and 1440)
 or (item ~ '^(work|wait)_(0_[0-6]|1_[0-3])$' and value between 0 and 1440));
