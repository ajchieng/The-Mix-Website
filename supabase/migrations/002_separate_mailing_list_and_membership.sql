alter table public.mailing_list_submissions
  alter column school drop not null,
  alter column message drop not null;

create table if not exists public.membership_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  school text not null,
  graduation_year integer not null,
  areas text[] not null,
  links text,
  motivation text not null,
  status text not null default 'new' check (status in ('new', 'reviewing', 'interview', 'accepted', 'declined')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.membership_applications enable row level security;

comment on table public.membership_applications is
  'Private membership applications. Access is restricted to trusted server-side clients.';
