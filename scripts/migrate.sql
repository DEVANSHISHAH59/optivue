-- OptiVue – Run this in the Supabase SQL Editor (once)
-- https://supabase.com/dashboard/project/furfnuluxyjkuqtsmnwz/sql

-- Products table
create table if not exists products (
  id               serial primary key,
  name             text not null,
  category         text not null,
  description      text,
  price            numeric(10,2) not null,
  image            text,
  stock_quantity   integer default 0,
  created_at       timestamptz default now()
);

-- Prescriptions table
create table if not exists prescriptions (
  id           serial primary key,
  product_id   integer references products(id),
  product_name text,
  r_sph        numeric(5,2),
  r_cyl        numeric(5,2),
  r_axis       integer,
  r_add        numeric(5,2),
  l_sph        numeric(5,2),
  l_cyl        numeric(5,2),
  l_axis       integer,
  l_add        numeric(5,2),
  pd           numeric(5,2),
  notes        text,
  created_at   timestamptz default now()
);

-- Orders table
create table if not exists orders (
  id               serial primary key,
  product_id       integer references products(id),
  product_name     text,
  product_category text,
  quantity         integer default 1,
  total_price      numeric(10,2),
  prescription_id  integer references prescriptions(id),
  created_at       timestamptz default now()
);
