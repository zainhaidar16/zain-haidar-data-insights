-- Only public copy and display settings belong in this row. Owner writes use existing admin RLS.
insert into public.site_settings(key,value) values ('zaini','{"enabled":true,"notes":""}'::jsonb) on conflict(key) do nothing;
create policy "Visitors read public Zaini settings" on public.site_settings for select to anon, authenticated using (key='zaini');
