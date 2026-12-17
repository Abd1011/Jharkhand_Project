-- Run this in the Supabase SQL Editor once, before the first deploy.

create extension if not exists pgcrypto;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  nationality text not null,
  package text not null,
  accommodation text,
  start_date date not null,
  end_date date not null,
  group_size integer not null,
  special_requirements text,
  airport_pickup boolean not null default false,
  guide boolean not null default false,
  photography boolean not null default false,
  transportation boolean not null default false,
  preferred_contact text,
  newsletter boolean not null default false,
  status text not null default 'new'
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  inquiry_type text not null,
  subject text not null,
  message text not null,
  travel_dates text,
  group_size text,
  budget text,
  preferred_contact text,
  status text not null default 'new'
);

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique
);

-- The server uses the service role key, which bypasses row level security.
-- Enable RLS so the public anon key cannot read or write these tables.
alter table public.bookings enable row level security;
alter table public.messages enable row level security;
alter table public.subscribers enable row level security;
