'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { hasSupabaseConfig } from '@/lib/supabase/env'

export type ActionResult = { ok: boolean; message: string }

// 企業が奨学金を登録/公開する。status='active' でスカラシップナビの検索に出る。
export async function createScholarship(formData: FormData): Promise<ActionResult> {
  if (!hasSupabaseConfig()) {
    return {
      ok: false,
      message: 'Supabase未接続です。.env.local を設定すると登録できます（現在はデモ表示）。',
    }
  }

  const name = String(formData.get('name') ?? '').trim()
  const amount = String(formData.get('amount') ?? '').trim()
  if (!name || !amount) {
    return { ok: false, message: '奨学金名と金額は必須です。' }
  }

  const toArray = (v: FormDataEntryValue | null) =>
    String(v ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const { error } = await supabase.from('scholarships').insert({
      company_id: user?.id ?? null,
      name,
      amount,
      description: String(formData.get('description') ?? '') || null,
      requirements: String(formData.get('requirements') ?? '') || null,
      application_start: String(formData.get('application_start') ?? '') || null,
      deadline: String(formData.get('deadline') ?? '') || null,
      status: String(formData.get('status') ?? 'active'),
      organization: String(formData.get('organization') ?? ''),
      organization_type: String(formData.get('organization_type') ?? '民間企業'),
      duration: String(formData.get('duration') ?? ''),
      url: String(formData.get('url') ?? ''),
      target_school_types: toArray(formData.get('target_school_types')),
      target_grades: toArray(formData.get('target_grades')),
    })

    if (error) throw error

    revalidatePath('/company/scholarships')
    revalidatePath('/admin/scholarships')
    return { ok: true, message: '奨学金を登録しました。スカラシップナビの検索にも反映されます。' }
  } catch (e) {
    return { ok: false, message: `登録に失敗しました: ${(e as Error).message}` }
  }
}
