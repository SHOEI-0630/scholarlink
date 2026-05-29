import 'server-only'

import { createClient } from '@/lib/supabase/server'
import { hasSupabaseConfig } from '@/lib/supabase/env'

export type Application = {
  id: string
  scholarshipId: string
  scholarshipName: string
  applicantName: string
  status: 'applied' | 'reviewing' | 'interview' | 'final' | 'selected' | 'rejected'
  appliedAt: string | null
  source: string
}

export const mockApplications: Application[] = [
  { id: 'a1', scholarshipId: '1', scholarshipName: '未来テック奨学プログラム 2026', applicantName: '田中 太郎', status: 'reviewing', appliedAt: '2026-05-10', source: 'navi' },
  { id: 'a2', scholarshipId: '1', scholarshipName: '未来テック奨学プログラム 2026', applicantName: '佐藤 花子', status: 'interview', appliedAt: '2026-05-12', source: 'scholarlink' },
  { id: 'a3', scholarshipId: '2', scholarshipName: 'エンジニア育成奨学金 2026', applicantName: '鈴木 一郎', status: 'selected', appliedAt: '2026-06-05', source: 'navi' },
  { id: 'a4', scholarshipId: '2', scholarshipName: 'エンジニア育成奨学金 2026', applicantName: '高橋 美咲', status: 'applied', appliedAt: '2026-06-20', source: 'navi' },
]

type Row = Record<string, unknown>

export async function getApplications(companyId?: string): Promise<Application[]> {
  if (!hasSupabaseConfig()) {
    return mockApplications
  }

  try {
    const supabase = await createClient()
    let query = supabase
      .from('applications')
      .select('id, scholarship_id, status, applied_at, source, applicant_name, scholarships(name, company_id)')
      .order('applied_at', { ascending: false })

    const { data, error } = await query
    if (error) throw error

    const rows = (data ?? []) as Row[]
    return rows
      .filter((r) => {
        if (!companyId) return true
        const sch = r.scholarships as Row | null
        return sch?.company_id === companyId
      })
      .map((r) => {
        const sch = r.scholarships as Row | null
        return {
          id: String(r.id),
          scholarshipId: String(r.scholarship_id ?? ''),
          scholarshipName: typeof sch?.name === 'string' ? sch.name : '（不明）',
          applicantName: typeof r.applicant_name === 'string' ? r.applicant_name : '応募者',
          status: (typeof r.status === 'string' ? r.status : 'applied') as Application['status'],
          appliedAt: typeof r.applied_at === 'string' ? r.applied_at : null,
          source: typeof r.source === 'string' ? r.source : 'scholarlink',
        }
      })
  } catch (error) {
    console.warn('Falling back to mock applications:', error)
    return mockApplications
  }
}
