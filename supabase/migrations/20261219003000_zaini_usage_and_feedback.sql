create table public.zaini_events(
id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(), conversation uuid not null,
topic text not null check(topic in ('Job match','Projects','Services','Experience','Skills','Hiring','Other')),
result text not null check(result in ('ai','search','offline','limit','failed')),
input_tokens int not null check(input_tokens between 0 and 100000),
output_tokens int not null check(output_tokens between 0 and 20000),helpful boolean);
create index zaini_time on public.zaini_events(created_at);
alter table public.zaini_events enable row level security;
revoke all on public.zaini_events from public,anon,authenticated;
create function public.zaini_record(c uuid,t text,r text,i int,o int) returns uuid language plpgsql security definer set search_path='' as $$
declare token uuid;
begin
if (select count(*) from public.zaini_events where created_at>now()-interval '1 minute')>=120 then return null;end if;
delete from public.zaini_events where created_at<now()-interval '30 days';
insert into public.zaini_events(conversation,topic,result,input_tokens,output_tokens) values(c,t,r,i,o) returning id into token;
return token;
end $$;
create function public.zaini_vote(token uuid,v boolean) returns boolean language plpgsql security definer set search_path='' as $$
begin
update public.zaini_events set helpful=v where id=token and helpful is null and v is not null and created_at>now()-interval '1 day';
return found;
end $$;
create function public.zaini_summary() returns jsonb language plpgsql security definer set search_path='' as $$
begin
if not coalesce(public.has_role(auth.uid(),'admin'::public.app_role),false) then raise exception 'admin required';end if;
return (with events as (select * from public.zaini_events where created_at>=now()-interval '30 days')
select jsonb_build_object('conversations',count(distinct conversation),'questions',count(*),'ai',count(*) filter(where result='ai'),'failures',count(*) filter(where result in ('offline','failed')),'limited',count(*) filter(where result='limit'),'positive',count(*) filter(where helpful),'negative',count(*) filter(where helpful=false),'input',coalesce(sum(input_tokens),0),'output',coalesce(sum(output_tokens),0),'topics',(select jsonb_object_agg(topic,n) from (select topic,count(*) as n from events group by topic) b)) from events);
end $$;
revoke all on function public.zaini_record(uuid,text,text,int,int),public.zaini_vote(uuid,boolean),public.zaini_summary() from public,anon,authenticated;
grant execute on function public.zaini_record(uuid,text,text,int,int),public.zaini_vote(uuid,boolean) to anon,authenticated;
grant execute on function public.zaini_summary() to authenticated;
notify pgrst,'reload schema';
