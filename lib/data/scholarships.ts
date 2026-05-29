import 'server-only'

import { createClient } from '@/lib/supabase/server'
import { hasSupabaseConfig } from '@/lib/supabase/env'

// ScholarLink と スカラシップナビ で共有する奨学金テーブルの行。
export type Scholarship = {
  id: string
  name: string
  amount: string
  description: string | null
  requirements: string | null
  applicationStart: string | null
  deadline: string | null
  status: 'draft' | 'active' | 'closed'
  organization: string
  organizationType: string
  duration: string
  url: string
  applicants: number
  selected: number
  createdAt: string | null
}

// Supabase未接続時に使うモックデータ(企業ダッシュボードの初期表示用)。
export const mockScholarships: Scholarship[] = [
  {
    id: '1', name: '未来テック奨学プログラム 2026', amount: '月額5万円',
    description: '理工系・情報系学生を対象とした奨学金プログラム', requirements: 'GPA3.0以上',
    applicationStart: '2026-04-01', deadline: '2026-06-30', status: 'active',
    organization: '未来テック株式会社', organizationType: '民間企業', duration: '最長2年',
    url: '', applicants: 23, selected: 0, createdAt: '2026-03-01',
  },
  {
    id: '2', name: 'エンジニア育成奨学金 2026', amount: '月額7万円',
    description: 'ソフトウェアエンジニアを目指す学生への奨学金', requirements: '情報系学部生',
    applicationStart: '2026-06-01', deadline: '2026-08-31', status: 'active',
    organization: '未来テック株式会社', organizationType: '民間企業', duration: '最長3年',
    url: '', applicants: 11, selected: 2, createdAt: '2026-05-01',
  },
  {
    id: '3', name: 'デザイン人材奨学プログラム', amount: '月額4万円',
    description: 'UI/UXデザインを学ぶ学生の支援', requirements: 'デザイン系専攻',
    applicationStart: '2026-07-01', deadline: '2026-10-31', status: 'draft',
    organization: '未来テック株式会社', organizationType: '民間企業', duration: '最長2年',
    url: '', applicants: 0, selected: 0, createdAt: '2026-06-15',
  },
]

type Row = Record<string, unknown>

function str(v: unknown, fallback = ''): string {
  return typeof v === 'string' ? v : fallback
}

function mapRow(row: Row, counts: { applicants: number; selected: number }): Scholarship {
  return {
    id: str(row.id),
    name: str(row.name),
    amount: str(row.amount),
    description: typeof row.description === 'string' ? row.description : null,
    requirements: typeof row.requirements === 'string' ? row.requirements : null,
    applicationStart: typeof row.application_start === 'string' ? row.application_start : null,
    deadline: typeof row.deadline === 'string' ? row.deadline : null,
    status: (str(row.status, 'active') as Scholarship['status']),
    organization: str(row.organization),
    organizationType: str(row.organization_type, '民間企業'),
    duration: str(row.duration),
    url: str(row.url),
    applicants: counts.applicants,
    selected: counts.selected,
    createdAt: typeof row.created_at === 'string' ? row.created_at : null,
  }
}

// 全奨学金を取得(管理者向け)。companyId を渡すとその企業のものだけ。
export async function getScholarships(companyId?: string): Promise<Scholarship[]> {
  if (!hasSupabaseConfig()) {
    return mockScholarships
  }

  try {
    const supabase = await createClient()
    let query = supabase.from('scholarships').select('*').order('created_at', { ascending: false })
    if (companyId) query = query.eq('company_id', companyId)

    const { data, error } = await query
    if (error) throw error

    // 応募数・採用数を集計
    const ids = (data ?? []).map((r) => (r as Row).id as string)
    const counts = await getApplicationCounts(ids)

    return (data ?? []).map((r) =>
      mapRow(r as Row, counts[(r as Row).id as string] ?? { applicants: 0, selected: 0 })
    )
  } catch (error) {
    console.warn('Falling back to mock scholarships:', error)
    return mockScholarships
  }
}

async function getApplicationCounts(
  scholarshipIds: string[]
): Promise<Record<string, { applicants: number; selected: number }>> {
  const result: Record<string, { applicants: number; selected: number }> = {}
  if (scholarshipIds.length === 0) return result

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('applications')
      .select('scholarship_id, status')
      .in('scholarship_id', scholarshipIds)

    if (error) throw error
    for (const row of data ?? []) {
      const r = row as Row
      const sid = r.scholarship_id as string
      if (!result[sid]) result[sid] = { applicants: 0, selected: 0 }
      result[sid].applicants += 1
      if (r.status === 'selected') result[sid].selected += 1
    }
  } catch {
    // 集計失敗時は0扱い
  }
  return result
}
