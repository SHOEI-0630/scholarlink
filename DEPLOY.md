# ScholarLink デプロイ手順

企業版（奨学金管理プラットフォーム）を Supabase + Vercel に公開する手順です。
コマンドはこのフォルダ（`scholarship-admin`）で実行してください。

---

## 1. GitHub にプッシュ

1. https://github.com/new で空のリポジトリを作成（例: `scholarlink`）。README等は付けない。
2. このフォルダで以下を実行（`<URL>` は作成したリポジトリのURLに置き換え）:

```bash
git remote add origin <URL>
git branch -M main
git push -u origin main
```

---

## 2. Supabase

1. https://supabase.com/dashboard でプロジェクトを作成。
2. 左メニュー **SQL Editor** → **New query** に `supabase/schema.sql` の中身を貼り付けて **Run**。
3. **Project Settings → API** から以下をコピー:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 3. Vercel

1. https://vercel.com/new で GitHub リポジトリを Import。
2. Framework は **Next.js** が自動検出される。
3. **Environment Variables** に以下を追加:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabaseの Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabaseの anon key |

4. **Deploy** を押す。

---

## ローカルで動かす

```bash
npm install
cp .env.local.example .env.local   # 値を埋める（任意。空でもUIは表示される）
npm run dev
```

ブラウザで http://localhost:3000 を開く。
