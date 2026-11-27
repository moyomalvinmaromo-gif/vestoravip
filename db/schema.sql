create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  netlify_user_id text unique not null,
  email text,
  display_name text,
  created_at timestamptz not null default now()
);
create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references members(id) on delete cascade,
  vip_level text not null check (vip_level in ('VIP 1','VIP 2','VIP 3','VIP 4','VIP 5')),
  amount numeric(10,2) not null check (amount > 0),
  ecocash_reference text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewer_note text,
  unique(ecocash_reference)
);
create index if not exists payments_status_idx on payments(status);
create index if not exists payments_member_idx on payments(member_id);
