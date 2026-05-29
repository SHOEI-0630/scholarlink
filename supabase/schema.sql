-- ScholarLink Database Schema
-- Run this in your Supabase SQL editor

-- Users are managed by Supabase Auth
-- profiles table extends auth.users
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  role text not null check (role in ('admin', 'student', 'company')),
  name text not null,
  avatar_url text,
  created_at timestamptz default now()
);

-- Row Level Security
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check ((select auth.uid()) = id);

create policy "Users can update own profile." on profiles
  for update using ((select auth.uid()) = id);

-- Company profiles
create table company_profiles (
  id uuid references profiles(id) on delete cascade primary key,
  company_name text not null,
  description text,
  website text,
  logo_url text
);

alter table company_profiles enable row level security;

create policy "Company profiles are viewable by everyone." on company_profiles
  for select using (true);

create policy "Companies can manage their own profile." on company_profiles
  for all using (
    exists (
      select 1 from profiles
      where profiles.id = (select auth.uid())
      and profiles.role = 'company'
      and profiles.id = company_profiles.id
    )
  );

-- Student profiles
create table student_profiles (
  id uuid references profiles(id) on delete cascade primary key,
  university text,
  faculty text,
  grade text,
  major_category text,
  bio text,
  gpa_level text
);

alter table student_profiles enable row level security;

create policy "Student profiles are viewable by everyone." on student_profiles
  for select using (true);

create policy "Students can manage their own profile." on student_profiles
  for all using ((select auth.uid()) = id);

-- Scholarships
-- 統合テーブル: ScholarLink(企業登録) と スカラシップナビ(学生検索) で共有する。
-- 企業はScholarLinkで登録し、status='active' のものがスカラシップナビの検索結果に出る。
create table scholarships (
  id uuid default gen_random_uuid() primary key,
  company_id uuid references profiles(id) on delete set null,
  name text not null,
  amount text not null,
  description text,
  requirements text,
  application_start date,
  deadline date,
  status text default 'active' check (status in ('draft', 'active', 'closed')),

  -- スカラシップナビ(検索サイト)用の表示・絞り込みフィールド
  organization      text not null default '',
  organization_type text not null default '民間企業',
  duration          text not null default '',
  url               text not null default '',
  target_school_types  text[] not null default '{}',
  target_grades        text[] not null default '{}',
  gpa_requirement      text,
  income_requirement   text,
  region               text[],
  research_field       text[],
  major_field          text,
  nationality_required boolean not null default false,
  study_abroad_required boolean not null default false,
  selection_methods    text[] not null default '{}',
  can_combine          boolean not null default false,
  has_employment_condition boolean not null default false,
  required_documents   jsonb not null default '[]',

  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table scholarships enable row level security;

-- スカラシップナビ(未ログインの学生)からも公開中の奨学金を読めるようにする
create policy "Active scholarships are viewable by everyone." on scholarships
  for select using (status = 'active' or company_id = (select auth.uid()));

create policy "Companies can manage their own scholarships." on scholarships
  for all using (company_id = (select auth.uid()));

create index if not exists idx_scholarships_deadline on scholarships(deadline);
create index if not exists idx_scholarships_school_types on scholarships using gin(target_school_types);

-- Applications
create table applications (
  id uuid default gen_random_uuid() primary key,
  scholarship_id uuid references scholarships(id) on delete cascade,
  student_id uuid references profiles(id) on delete cascade,
  status text default 'applied' check (status in ('applied', 'reviewing', 'interview', 'final', 'selected', 'rejected')),
  applied_at timestamptz default now(),
  updated_at timestamptz default now(),
  notes text,
  unique(scholarship_id, student_id)
);

alter table applications enable row level security;

create policy "Students can view their own applications." on applications
  for select using (student_id = (select auth.uid()));

create policy "Companies can view applications for their scholarships." on applications
  for select using (
    exists (
      select 1 from scholarships
      where scholarships.id = applications.scholarship_id
      and scholarships.company_id = (select auth.uid())
    )
  );

create policy "Admins can view all applications." on applications
  for select using (
    exists (
      select 1 from profiles
      where profiles.id = (select auth.uid())
      and profiles.role = 'admin'
    )
  );

create policy "Students can create applications." on applications
  for insert with check (student_id = (select auth.uid()));

-- Recipients
create table recipients (
  id uuid default gen_random_uuid() primary key,
  application_id uuid references applications(id) on delete cascade unique,
  student_id uuid references profiles(id) on delete cascade,
  scholarship_id uuid references scholarships(id) on delete cascade,
  start_date date,
  end_date date,
  current_activity text,
  activity_updated_at timestamptz
);

alter table recipients enable row level security;

create policy "Recipients are viewable by relevant parties." on recipients
  for select using (
    student_id = (select auth.uid())
    or exists (
      select 1 from scholarships
      where scholarships.id = recipients.scholarship_id
      and scholarships.company_id = (select auth.uid())
    )
    or exists (
      select 1 from profiles
      where profiles.id = (select auth.uid())
      and profiles.role = 'admin'
    )
  );

-- Conversations
create table conversations (
  id uuid default gen_random_uuid() primary key,
  student_id uuid references profiles(id),
  company_id uuid references profiles(id),
  scholarship_id uuid references scholarships(id),
  created_at timestamptz default now(),
  last_message_at timestamptz default now(),
  unique(student_id, company_id, scholarship_id)
);

alter table conversations enable row level security;

create policy "Users can view their own conversations." on conversations
  for select using (
    student_id = (select auth.uid())
    or company_id = (select auth.uid())
  );

-- Messages
create table messages (
  id uuid default gen_random_uuid() primary key,
  conversation_id uuid references conversations(id) on delete cascade,
  sender_id uuid references profiles(id),
  content text not null,
  created_at timestamptz default now(),
  read_at timestamptz
);

alter table messages enable row level security;

create policy "Conversation participants can view messages." on messages
  for select using (
    exists (
      select 1 from conversations
      where conversations.id = messages.conversation_id
      and (conversations.student_id = (select auth.uid()) or conversations.company_id = (select auth.uid()))
    )
  );

create policy "Conversation participants can send messages." on messages
  for insert with check (
    sender_id = (select auth.uid())
    and exists (
      select 1 from conversations
      where conversations.id = messages.conversation_id
      and (conversations.student_id = (select auth.uid()) or conversations.company_id = (select auth.uid()))
    )
  );

-- Posts
create table posts (
  id uuid default gen_random_uuid() primary key,
  author_id uuid references profiles(id) on delete cascade,
  content text not null,
  image_url text,
  created_at timestamptz default now()
);

alter table posts enable row level security;

create policy "Posts are viewable by everyone." on posts
  for select using (true);

create policy "Companies can manage their own posts." on posts
  for all using (author_id = (select auth.uid()));

-- Scouts
create table scouts (
  id uuid default gen_random_uuid() primary key,
  company_id uuid references profiles(id) on delete cascade,
  student_id uuid references profiles(id) on delete cascade,
  scholarship_id uuid references scholarships(id),
  message text not null,
  status text default 'sent' check (status in ('sent', 'read', 'replied', 'declined')),
  created_at timestamptz default now()
);

alter table scouts enable row level security;

create policy "Students can view scouts sent to them." on scouts
  for select using (student_id = (select auth.uid()));

create policy "Companies can manage their scouts." on scouts
  for all using (company_id = (select auth.uid()));

-- Indexes for performance
create index on applications(student_id);
create index on applications(scholarship_id);
create index on scholarships(company_id);
create index on messages(conversation_id);
create index on conversations(student_id);
create index on conversations(company_id);
create index on scouts(student_id);
create index on scouts(company_id);

-- scholarships.updated_at を自動更新
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger scholarships_updated_at
  before update on scholarships
  for each row execute function update_updated_at();

-- スカラシップナビ(検索サイト)が学生の応募を匿名で作成できるようにする補助。
-- 学生がスカラシップナビ側でSupabase authを持たないため、applicant_name 等を保持する任意カラム。
alter table applications add column if not exists applicant_name text;
alter table applications add column if not exists applicant_email text;
alter table applications add column if not exists source text default 'scholarlink';
-- student_id を任意化(スカラシップナビからの匿名応募を許容)
alter table applications alter column student_id drop not null;

-- スカラシップナビからの応募(未ログイン)を受け付けるポリシー
create policy "Anyone can apply via navi." on applications
  for insert with check (source = 'navi');
