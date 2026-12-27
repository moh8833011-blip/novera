import { SUPABASE } from './config'
import { supabase } from './supabase'

export const blankProject = {
  slug: '',
  title_ar: '',
  title_en: '',
  subtitle_ar: '',
  subtitle_en: '',
  summary_ar: '',
  summary_en: '',
  tags: [],
  url: '',
  kind: 'demo',
  published: false,
  sort_order: 0,
}

export async function listProjects({ all = false } = {}) {
  let query = supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })
  if (!all) query = query.eq('published', true)
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function createProject(row) {
  const { data, error } = await supabase.from('projects').insert(row).select().single()
  if (error) throw error
  return data
}

export async function updateProject(id, patch) {
  const { data, error } = await supabase
    .from('projects')
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteProject(id) {
  const { error } = await supabase.from('projects').delete().eq('id', id)
  if (error) throw error
}

export async function listTeam() {
  const { data, error } = await supabase
    .from('profiles')
    .select('id,email,role,created_at')
    .order('created_at', { ascending: true })
  if (error) throw error
  return data ?? []
}

// بنكتب بـ fetch مباشرة عشان نشوف حالة الرد الحقيقية.
// لو RLS منعت التعديل، بيرجع صفر صفوف من غير خطأ، وده اللي كان بيخلي التغيير يبان كأنه نجح.
async function restWrite(path, method, body, prefer = 'return=representation') {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session?.access_token) throw new Error('no-session')
  const res = await fetch(`${SUPABASE.url}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: SUPABASE.key,
      Authorization: `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
      Prefer: prefer,
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const detail = await res.text()
    throw new Error(`write-${res.status}:${detail.slice(0, 120)}`)
  }
  const rows = await res.json()
  if (!Array.isArray(rows) || !rows.length) throw new Error('no-rows-written')
  return rows[0]
}

export async function setRole(id, role) {
  return restWrite(`profiles?id=eq.${encodeURIComponent(id)}&select=id,email,role`, 'PATCH', { role })
}

export async function inviteMember(email, role) {
  return restWrite(
    'invites?on_conflict=email&select=email,role',
    'POST',
    { email: email.trim().toLowerCase(), role },
    'return=representation,resolution=merge-duplicates',
  )
}

export async function findProfileByEmail(email) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id,email,role')
    .ilike('email', email.trim())
    .maybeSingle()
  if (error) throw error
  return data ?? null
}

export async function listInvites() {
  const { data, error } = await supabase
    .from('invites')
    .select('email,role,created_at')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function cancelInvite(email) {
  return restWrite(`invites?email=eq.${encodeURIComponent(email)}&select=email`, 'DELETE')
}

// صف قاعدة البيانات -> نفس شكل المشاريع الثابتة في الموقع
export function toSiteProject(row) {
  return {
    slug: row.slug,
    kind: row.kind || 'demo',
    year: row.year || '2026',
    title: { ar: row.title_ar, en: row.title_en || row.title_ar },
    subtitle: { ar: row.subtitle_ar || '', en: row.subtitle_en || row.subtitle_ar || '' },
    summary: { ar: row.summary_ar || '', en: row.summary_en || row.summary_ar || '' },
    tags: row.tags ?? [],
    url: row.url || null,
    facts: [],
    fromDb: true,
  }
}

// حذف حساب من الفريق: الدالة في قاعدة البيانات هي اللي بتتحقق من الصلاحيات
// (مش نفسك، مش صاحب الموقع، والأدمن مش بيحذف أدمن) وبعدها بتحذف الحساب نفسه.
export async function deleteMember(id) {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session?.access_token) throw new Error('no-session')
  const res = await fetch(`${SUPABASE.url}/rest/v1/rpc/delete_member`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE.key,
      Authorization: `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ target: id }),
  })
  if (!res.ok) {
    const detail = await res.text()
    if (detail.includes('self')) throw new Error('self')
    if (detail.includes('owner_protected')) throw new Error('owner')
    if (detail.includes('admin_protected')) throw new Error('admin')
    throw new Error(`del-${res.status}`)
  }
}
