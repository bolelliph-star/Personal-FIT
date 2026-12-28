alter type public.app_role add value if not exists 'admin';

-- Trusted app_metadata is set only through a server-side/admin operation.
-- Never use user_metadata for authorization because users can edit it.
create policy "Platform admins can read all profiles"
  on public.profiles for select to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'app_role') = 'admin');

create policy "Platform admins can read all trainer student links"
  on public.trainer_students for select to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'app_role') = 'admin');
