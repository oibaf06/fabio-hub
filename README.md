# Fabio Hub

Hub personale, con primo modulo **La Cambusa**: gestione di frigo, dispensa, freezer, quantità, scadenze, scorte basse e lista della spesa.

## Avvio

```bash
npm ci
npm run dev
npm run build
npm run preview
```

Il frontend è un'app Vite statica; sorgenti in `src/`, build in `dist/`. L'HTML e la cartella `pages-assets/` nella radice sono generati: non modificarli a mano. Il progetto usa la chiave pubblicabile Supabase: nessuna chiave di servizio nel codice.

## Accesso

1. Crea un utente in Supabase Dashboard > Authentication > Users. Per email/password crealo con email confermata.
2. Abilita l'utente nel modulo condiviso eseguendo nella SQL Editor, sostituendo l'email:

```sql
insert into public.fabio_hub_members(user_id)
select id from auth.users where lower(email) = lower('email@example.com')
on conflict do nothing;
```

La tabella dei membri può anche essere aggiornata dalla dashboard, inserendo l'UUID dell'utente. Solo i membri autorizzati possono accedere all'inventario; RLS protegge dati e scritture. Le tabelle dell'album esistente non vengono modificate.

### Google OAuth

In Authentication > Sign In / Providers > Google configura il client ID e secret in Supabase, seguendo la [guida ufficiale](https://supabase.com/docs/guides/auth/social-login/auth-google). In URL Configuration aggiungi l'URL effettivo del sito tra i Redirect URLs. La callback Google da autorizzare è `https://ilpybnvmzinmbbgsafbe.supabase.co/auth/v1/callback`. L'account Google deve appartenere a un membro: il login non concede accesso automatico.

## Database

La migrazione in `supabase/migrations` è già stata applicata al progetto **progetti**. I dati della Cambusa sono salvati nel database e non sono riportati nel repository. La UI non offre registrazione pubblica.

## Deployment

Deploy della cartella `dist/` su un host statico HTTPS, oppure Vercel con preset Vite, install command `npm ci`, build command `npm run build`, output `dist`. 

### GitHub Pages

Il sito è pubblicato dalla branch `main`, cartella `/ (root)`, all'indirizzo <https://oibaf06.github.io/fabio-hub/>. Dopo aver modificato i sorgenti, esegui `npm run build:pages` e committa anche gli asset generati nella radice; GitHub Pages pubblicherà automaticamente la nuova build al push. Non pubblicare direttamente il sorgente Vite. Per Google OAuth, aggiungi anche l'URL GitHub Pages ai Redirect URLs di Supabase, senza rimuovere quelli esistenti.
