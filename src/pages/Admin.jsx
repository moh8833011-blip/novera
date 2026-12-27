import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { isStaff, useAuth } from '../lib/auth'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import { countriesForLang, loadVisitors, pagesForLang, readVisitorsCache } from '../lib/visitors'
import { GOATCOUNTER } from '../lib/config'
import { blankProject, cancelInvite, createProject, deleteMember, deleteProject, findProfileByEmail, inviteMember, listInvites, listProjects, listTeam, setRole, updateProject } from '../lib/db'

const COPY = {
  ar: {
    eyebrow: 'لوحة التحكم', welcome: 'أهلاً بيك', site: 'الموقع', signOut: 'خروج',
    visitors: 'الزوار', projects: 'المشاريع', team: 'الفريق',
    today: 'النهارده', week: 'الأسبوع', month: 'الشهر',
    topPages: 'أكثر الصفحات', topCountries: 'أكثر البلاد', refresh: 'تحديث الأرقام', detailed: 'اللوحة التفصيلية',
    loading: 'بنجيب الأرقام…',
    updatedAt: (t) => `آخر تحديث ${t}`, staleNote: 'مش قادرين نجيب أرقام جديدة دلوقتي — دي آخر أرقام وصلت.',
    refreshing: 'بنحدّث…',
    errorTitle: 'مش قادرين نجيب أرقام الزوار دلوقتي.',
    errorBody: 'الأرقام نفسها متسجلة ومحفوظة، بس الاتصال بيها مقطوع لحظة. جرّب تاني بعد شوية.',
    retry: 'حاول تاني', noVisits: 'لسه مفيش زيارات متسجلة.', noVisitsHint: 'أول ما حد يفتح الموقع، الأرقام هتظهر هنا لوحدها.',
    noCountries: 'لسه مفيش بيانات بلاد.',
    noProjects: 'مفيش مشاريع في قاعدة البيانات لسه. الموقع بيعرض الستة الثابتين لحد ما تضيف واحد.',
    projectsNote: 'المشاريع المنشورة هنا هي اللي بتظهر في «أعمالنا» على الموقع.',
    newProject: 'مشروع جديد', editProject: 'تعديل مشروع', saved: 'اتحفظ.', save: 'حفظ', cancel: 'إلغاء',
    edit: 'تعديل', remove: 'حذف', publish: 'انشره', unpublish: 'اخفيه', published: 'منشور', hidden: 'مخفي',
    slug: 'الاسم المختصر (بالإنجليزي، بدون مسافات)', titleAr: 'الاسم بالعربي', titleEn: 'الاسم بالإنجليزي',
    kind: 'نوع المشروع', kindDemo: 'نموذج تجريبي', kindReal: 'مشروع حقيقي', subtitle: 'سطر تعريفي',
    summary: 'وصف قصير', tags: 'التقنيات (بينهم فاصلة)', url: 'لينك المشروع (اختياري)', order: 'الترتيب',
    isPublished: 'منشور على الموقع',
    roleOwner: 'صاحب الموقع', roleAdmin: 'أدمن', roleMember: 'عضو',
    addByEmail: 'أضف حد بالإيميل', email: 'الإيميل', role: 'الصلاحية', invite: 'سجّل الدعوة',
    inviteDone: 'الدعوة اتسجلت. لما يعمل حساب بالإيميل ده، بياخد الصلاحية دي على طول.',
    inviteNoAccount: 'الإيميل ده لسه معملش حساب. ابعتهوله يعمل حساب من صفحة الدخول، وبعدها هتلاقيه هنا وتقدر تغيّر دوره. الدعوة محفوظة وهتتطبق لوحده.',
    inviteRoleSet: 'الحساب موجود، وصلاحيته اتغيرت على طول.',
    pendingInvites: 'دعوات مستنية', cancelInvite: 'إلغاء',
    ownerOnly: 'إضافة الناس وتغيير الصلاحيات لصاحب الموقع بس.',
    noAccess: 'الحساب ده مش عليه صلاحية لدخول لوحة التحكم.',
    noAccessHint: 'لو المفروض يكون معاك صلاحية، كلّم صاحب الموقع يضيف إيميلك من صفحة الفريق.',
    errDuplicate: 'الاسم المختصر (slug) مستخدم قبل كده.', errSave: 'مش قادرين نحفظ. جرّب تاني.',
    errDelete: 'مش قادرين نحذف المشروع.', errPublish: 'مش قادرين نغيّر حالة النشر.',
    errTeam: 'مش قادرين نقرأ الفريق دلوقتي.', errInvite: 'مش قادرين نسجل الدعوة.',
    errRole: 'مش قادرين نغيّر الصلاحية. جرّب تحديث الصفحة الأول.', errProjects: 'مش قادرين نقرأ المشاريع دلوقتي.',
    roleSaved: 'اتغيرت الصلاحية. صاحب الحساب محتاج يعمل تحديث للصفحة عشان يشوفها.',
    removeMember: 'حذف', removeConfirm: (e) => `متأكد إنك عايز تحذف ${e}؟`, removeYes: 'احذف', removeNo: 'إلغاء',
    removed: 'الحساب اتشال من الفريق.', errRemoveSelf: 'مش ممكن تحذف حسابك إنت.', errRemoveOwner: 'مش ممكن تحذف حساب صاحب الموقع.',
    errRemoveAdmin: 'الأدمن مش بيقدر يحذف أدمن تاني.', errRemove: 'مش قادرين نحذف الحساب دلوقتي. جرّب تاني.',
    confirmDelete: (t) => `تحذف مشروع «${t}»؟`, langSwitch: 'English',
  },
  en: {
    eyebrow: 'Dashboard', welcome: 'Welcome back', site: 'Site', signOut: 'Sign out',
    visitors: 'Visitors', projects: 'Projects', team: 'Team',
    today: 'Today', week: 'This week', month: 'This month',
    topPages: 'Top pages', topCountries: 'Top countries', refresh: 'Refresh', detailed: 'Detailed dashboard',
    loading: 'Loading the numbers…',
    updatedAt: (t) => `Updated ${t}`, staleNote: 'We could not reach the numbers right now; these are the last ones we had.',
    refreshing: 'Refreshing…',
    errorTitle: 'We could not load the visitor numbers.',
    errorBody: 'The numbers are recorded and safe; the connection to them dropped for a moment. Try again shortly.',
    retry: 'Try again', noVisits: 'No visits recorded yet.', noVisitsHint: 'The numbers appear here as soon as someone opens the site.',
    noCountries: 'No country data yet.',
    noProjects: 'No projects in the database yet. The site shows the six built-in ones until you add one.',
    projectsNote: 'Published projects here are what appears under Work on the site.',
    newProject: 'New project', editProject: 'Edit project', saved: 'Saved.', save: 'Save', cancel: 'Cancel',
    edit: 'Edit', remove: 'Delete', publish: 'Publish', unpublish: 'Hide', published: 'Published', hidden: 'Hidden',
    slug: 'Short name (English, no spaces)', titleAr: 'Arabic name', titleEn: 'English name',
    kind: 'Project type', kindDemo: 'Demo', kindReal: 'Real project', subtitle: 'One-line summary',
    summary: 'Short description', tags: 'Tech (comma separated)', url: 'Project link (optional)', order: 'Order',
    isPublished: 'Published on the site',
    roleOwner: 'Owner', roleAdmin: 'Admin', roleMember: 'Member',
    addByEmail: 'Add someone by email', email: 'Email', role: 'Role', invite: 'Save invite',
    inviteDone: 'Invite saved. When that email signs up, it gets this role straight away.',
    inviteNoAccount: 'That email has no account yet. Send them to the sign-in page to create one; they will appear here afterwards and you can change their role. The invite is saved and applies automatically.',
    inviteRoleSet: 'The account exists, so its role was changed straight away.',
    pendingInvites: 'Pending invites', cancelInvite: 'Cancel',
    ownerOnly: 'Only the owner can add people and change roles.',
    noAccess: 'This account has no access to the dashboard.',
    noAccessHint: 'If it should, ask the owner to add your email from the team page.',
    errDuplicate: 'That short name (slug) is already used.', errSave: 'Could not save. Try again.',
    errDelete: 'Could not delete the project.', errPublish: 'Could not change the publish state.',
    errTeam: 'Could not load the team.', errInvite: 'Could not save the invite.',
    errRole: 'Could not change the role. Reload the page and try again.', errProjects: 'Could not load the projects.',
    roleSaved: 'Role updated. That person needs to reload the page to see it.',
    removeMember: 'Remove', removeConfirm: (e) => `Remove ${e} from the team?`, removeYes: 'Remove', removeNo: 'Cancel',
    removed: 'The account was removed from the team.', errRemoveSelf: 'You cannot remove your own account.', errRemoveOwner: 'The owner account cannot be removed.',
    errRemoveAdmin: 'An admin cannot remove another admin.', errRemove: 'Could not remove that account. Try again.',
    confirmDelete: (t) => `Delete “${t}”?`, langSwitch: 'عربي',
  },
}

function VisitorsPanel({ c, lang }) {
  const cached = readVisitorsCache()
  const [data, setData] = useState(cached?.data ?? null)
  const [state, setState] = useState(cached ? 'ready' : 'loading')
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)
  const nf = (n) => Number(n ?? 0).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')
  const clock = (iso) => {
    try {
      return new Date(iso).toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' })
    } catch {
      return ''
    }
  }

  const load = useCallback(async () => {
    setBusy(true)
    setFailed(false)
    try {
      const next = await loadVisitors({ lang })
      setData(next)
      setState('ready')
    } catch {
      setFailed(true)
      setState((prev) => (prev === 'ready' ? 'ready' : 'error'))
    } finally {
      setBusy(false)
    }
  }, [lang])

  useEffect(() => { load() }, [load])

  if (state === 'loading' && !data) {
    return (
      <div className="adm-skeleton">
        <div className="adm-stats">
          {[0, 1, 2].map((i) => <div key={i} className="adm-stat adm-stat--ghost"><span /><b /></div>)}
        </div>
        <p className="adm-note">{c.loading}</p>
      </div>
    )
  }

  if (state === 'error' && !data) {
    return (
      <div className="adm-empty">
        <h3>{c.errorTitle}</h3>
        <p>{c.errorBody}</p>
        <button type="button" className="btn btn--primary btn--sm" onClick={load} disabled={busy}>
          {busy ? c.refreshing : c.retry}
        </button>
      </div>
    )
  }

  const pages = pagesForLang(data, lang)
  const countries = countriesForLang(data, lang)

  return (
    <div className="adm-visitors">
      <div className="adm-stats">
        {[[c.today, data?.today], [c.week, data?.week], [c.month, data?.month]].map(([label, value]) => (
          <div key={label} className="adm-stat">
            <span>{label}</span>
            <strong>{nf(value)}</strong>
          </div>
        ))}
      </div>

      {failed ? <p className="adm-note adm-note--warn">{c.staleNote}</p> : null}

      <div className="adm-lists">
        <div className="adm-card">
          <h3>{c.topPages}</h3>
          {pages.length ? (
            <ul className="adm-list">
              {pages.map((p) => <li key={p.label}><span>{p.label}</span><b>{nf(p.count)}</b></li>)}
            </ul>
          ) : (
            <div className="adm-card__empty"><p>{c.noVisits}</p><span>{c.noVisitsHint}</span></div>
          )}
        </div>
        <div className="adm-card">
          <h3>{c.topCountries}</h3>
          {countries.length ? (
            <ul className="adm-list">
              {countries.map((x) => <li key={x.label}><span>{x.label}</span><b>{nf(x.count)}</b></li>)}
            </ul>
          ) : <p className="adm-note">{c.noCountries}</p>}
        </div>
      </div>

      <div className="adm-foot">
        <button type="button" className="adm-link" onClick={load} disabled={busy}>
          {busy ? c.refreshing : c.refresh}
        </button>
        {data?.fetchedAt ? <span className="adm-sep">·</span> : null}
        {data?.fetchedAt ? <span className="adm-stamp">{c.updatedAt(clock(data.fetchedAt))}</span> : null}
        <span className="adm-sep">·</span>
        <a href={GOATCOUNTER.dashboard} target="_blank" rel="noreferrer">{c.detailed}</a>
      </div>
    </div>
  )
}

function ProjectsPanel({ c }) {
  const [rows, setRows] = useState([])
  const [draft, setDraft] = useState(null)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const refresh = useCallback(async () => {
    try { setRows(await listProjects({ all: true })) } catch { setMsg(c.errProjects) }
  }, [c])

  useEffect(() => { refresh() }, [refresh])

  const change = (field, value) => setDraft((d) => ({ ...d, [field]: value }))

  const save = async (e) => {
    e.preventDefault()
    if (!draft) return
    setBusy(true)
    setMsg('')
    try {
      const payload = {
        slug: draft.slug.trim(),
        title_ar: draft.title_ar.trim(),
        title_en: draft.title_en?.trim() || draft.title_ar.trim(),
        subtitle_ar: draft.subtitle_ar?.trim() || '',
        subtitle_en: draft.subtitle_en?.trim() || draft.subtitle_ar?.trim() || '',
        summary_ar: draft.summary_ar?.trim() || '',
        summary_en: draft.summary_en?.trim() || draft.summary_ar?.trim() || '',
        tags: typeof draft.tags === 'string' ? draft.tags.split(',').map((t) => t.trim()).filter(Boolean) : draft.tags ?? [],
        url: draft.url?.trim() || null,
        kind: draft.kind || 'demo',
        published: Boolean(draft.published),
        sort_order: Number(draft.sort_order) || 0,
      }
      if (draft.id) await updateProject(draft.id, payload)
      else await createProject(payload)
      setDraft(null)
      setMsg(c.saved)
      refresh()
    } catch (err) {
      setMsg(/duplicate|unique/i.test(err?.message ?? '') ? c.errDuplicate : c.errSave)
    } finally {
      setBusy(false)
    }
  }

  const togglePublish = async (row) => {
    try { await updateProject(row.id, { published: !row.published }); refresh() } catch { setMsg(c.errPublish) }
  }

  const remove = async (row) => {
    if (!window.confirm(c.confirmDelete(row.title_ar))) return
    try { await deleteProject(row.id); refresh() } catch { setMsg(c.errDelete) }
  }

  return (
    <div className="adm-projects">
      <div className="adm-head-row">
        <p className="adm-note">{c.projectsNote}</p>
        <button type="button" className="btn btn--primary btn--sm" onClick={() => setDraft({ ...blankProject })}>{c.newProject}</button>
      </div>

      {msg ? <p className="adm-msg">{msg}</p> : null}

      {draft ? (
        <form className="adm-form" onSubmit={save}>
          <h3>{draft.id ? c.editProject : c.newProject}</h3>
          <div className="adm-form-grid">
            <label><span>{c.slug}</span><input value={draft.slug} onChange={(e) => change('slug', e.target.value)} required dir="ltr" placeholder="my-project" /></label>
            <label><span>{c.titleAr}</span><input value={draft.title_ar} onChange={(e) => change('title_ar', e.target.value)} required /></label>
            <label><span>{c.titleEn}</span><input value={draft.title_en ?? ''} onChange={(e) => change('title_en', e.target.value)} dir="ltr" /></label>
            <label><span>{c.kind}</span>
              <select value={draft.kind} onChange={(e) => change('kind', e.target.value)}>
                <option value="demo">{c.kindDemo}</option>
                <option value="real">{c.kindReal}</option>
              </select>
            </label>
            <label className="adm-span2"><span>{c.subtitle}</span><input value={draft.subtitle_ar ?? ''} onChange={(e) => change('subtitle_ar', e.target.value)} /></label>
            <label className="adm-span2"><span>{c.summary}</span><textarea rows={3} value={draft.summary_ar ?? ''} onChange={(e) => change('summary_ar', e.target.value)} /></label>
            <label><span>{c.tags}</span><input value={Array.isArray(draft.tags) ? draft.tags.join(', ') : draft.tags ?? ''} onChange={(e) => change('tags', e.target.value)} dir="ltr" placeholder="HTML, WhatsApp" /></label>
            <label><span>{c.url}</span><input value={draft.url ?? ''} onChange={(e) => change('url', e.target.value)} dir="ltr" placeholder="/demos/my-project/" /></label>
            <label><span>{c.order}</span><input type="number" value={draft.sort_order ?? 0} onChange={(e) => change('sort_order', e.target.value)} dir="ltr" /></label>
            <label className="adm-check"><input type="checkbox" checked={Boolean(draft.published)} onChange={(e) => change('published', e.target.checked)} /><span>{c.isPublished}</span></label>
          </div>
          <div className="adm-form-actions">
            <button type="submit" className="btn btn--primary btn--sm" disabled={busy}>{busy ? '…' : c.save}</button>
            <button type="button" className="btn btn--quiet btn--sm" onClick={() => setDraft(null)}>{c.cancel}</button>
          </div>
        </form>
      ) : null}

      {rows.length ? (
        <ul className="adm-rows">
          {rows.map((row) => (
            <li key={row.id} className="adm-row">
              <div className="adm-row__main">
                <strong>{row.title_ar}</strong>
                <span className="adm-row__meta" dir="ltr">{row.slug}</span>
              </div>
              <span className={`adm-pill${row.published ? ' adm-pill--on' : ''}`}>{row.published ? c.published : c.hidden}</span>
              <div className="adm-row__actions">
                <button type="button" className="adm-link" onClick={() => togglePublish(row)}>{row.published ? c.unpublish : c.publish}</button>
                <button type="button" className="adm-link" onClick={() => setDraft({ ...blankProject, ...row, tags: row.tags ?? [] })}>{c.edit}</button>
                <button type="button" className="adm-link adm-link--danger" onClick={() => remove(row)}>{c.remove}</button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="adm-empty"><p>{c.noProjects}</p></div>
      )}
    </div>
  )
}

function TeamPanel({ c }) {
  const { profile } = useAuth()
  const isOwner = profile?.role === 'owner'
  const [team, setTeam] = useState([])
  const [invites, setInvites] = useState([])
  const [email, setEmail] = useState('')
  const [inviteRole, setInviteRole] = useState('admin')
  const [confirmId, setConfirmId] = useState(null)
  const [msg, setMsg] = useState('')
  const labels = { owner: c.roleOwner, admin: c.roleAdmin, member: c.roleMember }

  const refresh = useCallback(async () => {
    try {
      setTeam(await listTeam())
      setInvites(await listInvites())
    } catch { setMsg(c.errTeam) }
  }, [c])

  useEffect(() => { refresh() }, [refresh])

  const invite = async (e) => {
    e.preventDefault()
    setMsg('')
    try {
      const existing = await findProfileByEmail(email)
      await inviteMember(email, inviteRole)
      setEmail('')
      if (existing) {
        // الحساب موجود بالفعل: بنغيّر صلاحيته على طول
        if (existing.role !== inviteRole) await setRole(existing.id, inviteRole)
        setMsg(c.inviteRoleSet)
      } else {
        setMsg(c.inviteNoAccount)
      }
      refresh()
    } catch { setMsg(c.errInvite) }
  }

  const removeMember = async (m) => {
    setMsg('')
    try {
      await deleteMember(m.id)
      setConfirmId(null)
      setMsg(c.removed)
      refresh()
    } catch (err) {
      const k = err?.message ?? ''
      setMsg(/self/.test(k) ? c.errRemoveSelf : /owner/.test(k) ? c.errRemoveOwner : /admin/.test(k) ? c.errRemoveAdmin : c.errRemove)
    }
  }

  const changeRole = async (id, next) => {
    setMsg('')
    try {
      await setRole(id, next)
      setMsg(c.roleSaved)
      refresh()
    } catch { setMsg(c.errRole) }
  }

  // مين ينفع يتحذف: مش نفسك، مش صاحب الموقع، والأدمن مش بيحذف أدمن
  const canRemove = (m) => {
    if (!profile?.id || m.id === profile.id) return false
    if (m.role === 'owner') return false
    if (profile.role === 'admin' && m.role === 'admin') return false
    return profile.role === 'owner' || profile.role === 'admin'
  }

  return (
    <div className="adm-team">
      {msg ? <p className="adm-msg">{msg}</p> : null}
      <ul className="adm-rows">
        {team.map((m) => (
          <li key={m.id} className="adm-row">
            <div className="adm-row__main">
              <strong dir="ltr">{m.email}</strong>
            </div>
            {canRemove(m) && confirmId === m.id ? (
              <div className="adm-confirm">
                <span>{c.removeConfirm(m.email)}</span>
                <button type="button" className="adm-btn-danger" onClick={() => removeMember(m)}>{c.removeYes}</button>
                <button type="button" className="adm-btn-quiet" onClick={() => setConfirmId(null)}>{c.removeNo}</button>
              </div>
            ) : canRemove(m) ? (
              <button type="button" className="adm-btn-remove" onClick={() => setConfirmId(m.id)}>{c.removeMember}</button>
            ) : null}
            {isOwner && m.role !== 'owner' ? (
              <div className="adm-rolebtns" role="group" aria-label={c.role}>
                {['admin', 'member', 'owner'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`adm-rolebtn${m.role === r ? ' is-on' : ''}`}
                    aria-pressed={m.role === r}
                    onClick={() => changeRole(m.id, r)}
                  >
                    {labels[r]}
                  </button>
                ))}
              </div>
            ) : (
              <span className="adm-pill adm-pill--on">{labels[m.role] ?? m.role}</span>
            )}
          </li>
        ))}
      </ul>

      {isOwner ? (
        <form className="adm-form adm-invite" onSubmit={invite}>
          <h3>{c.addByEmail}</h3>
          <div className="adm-form-grid">
            <label><span>{c.email}</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required dir="ltr" /></label>
            <label><span>{c.role}</span>
              <select value={inviteRole} onChange={(e) => setInviteRole(e.target.value)}>
                <option value="admin">{c.roleAdmin}</option>
                <option value="owner">{c.roleOwner}</option>
                <option value="member">{c.roleMember}</option>
              </select>
            </label>
          </div>
          <div className="adm-form-actions">
            <button type="submit" className="btn btn--primary btn--sm">{c.invite}</button>
          </div>
        </form>
      ) : <p className="adm-note">{c.ownerOnly}</p>}

      {invites.length ? (
        <div className="adm-card adm-card--invites">
          <h3>{c.pendingInvites}</h3>
          <ul className="adm-list">
            {invites.map((i) => (
              <li key={i.email}>
                <span dir="ltr">{i.email} · {labels[i.role] ?? i.role}</span>
                {isOwner ? <button type="button" className="adm-link adm-link--danger" onClick={async () => { await cancelInvite(i.email); refresh() }}>{c.cancelInvite}</button> : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

export default function Admin() {
  const { session, profile, loading, profileFor, signOut } = useAuth()
  const { lang, setLang } = useLang()
  const navigate = useNavigate()
  const [tab, setTab] = useState('visitors')
  const c = COPY[lang] ?? COPY.ar
  const labels = { owner: c.roleOwner, admin: c.roleAdmin, member: c.roleMember }

  useSeo({ title: lang === 'ar' ? 'لوحة التحكم | Novera' : 'Dashboard | Novera', description: '', path: '/admin' })

  useEffect(() => {
    const tag = document.querySelector('meta[name="robots"]')
    const before = tag?.getAttribute('content')
    if (tag) tag.setAttribute('content', 'noindex, nofollow')
    return () => { if (tag && before) tag.setAttribute('content', before) }
  }, [])

  if (loading) return <section className="section"><div className="container"><div className="adm-loader" aria-hidden="true" /></div></section>
  if (!session) return <Navigate to="/login" replace />
  // لحد ما نعرف صلاحية الحساب، منقررش حاجة
  // لحد ما بروفايل الحساب الحالي يوصل، منقررش حاجة
  if (profileFor !== session.user.id) return <section className="section"><div className="container"><div className="adm-loader" aria-hidden="true" /></div></section>

  // الأعضاء العاديين مش بيشوفوا أي رسالة صلاحية — بيرجعوا الموقع عادي
  if (!isStaff(profile?.role)) return <Navigate to="/" replace />

  return (
    <section className="section adm">
      <div className="container">
        <div className="adm-top">
          <div className="adm-top__id">
            <p className="eyebrow"><span className="eyebrow__dot" aria-hidden="true" />{c.eyebrow}</p>
            <h1 className="adm-title">{c.welcome}</h1>
            <p className="adm-sub">
              <span dir="ltr">{profile?.email ?? ''}</span>
              {profile?.role ? <span className="adm-rolebadge">{labels[profile.role] ?? profile.role}</span> : null}
            </p>
          </div>
          <div className="adm-top__actions">
            <button type="button" className="adm-chip" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{c.langSwitch}</button>
            <Link className="adm-link" to="/">{c.site}</Link>
            <button type="button" className="adm-link" onClick={async () => { await signOut(); navigate('/login', { replace: true }) }}>{c.signOut}</button>
          </div>
        </div>

        <div className="adm-layout">
            <nav className="adm-side" aria-label={c.eyebrow}>
              <button type="button" className={tab === 'visitors' ? 'is-active' : ''} onClick={() => setTab('visitors')}>{c.visitors}</button>
              <button type="button" className={tab === 'projects' ? 'is-active' : ''} onClick={() => setTab('projects')}>{c.projects}</button>
              <button type="button" className={tab === 'team' ? 'is-active' : ''} onClick={() => setTab('team')}>{c.team}</button>
            </nav>
          <div className="adm-main">
            {tab === 'visitors' ? <VisitorsPanel c={c} lang={lang} /> : null}
            {tab === 'projects' ? <ProjectsPanel c={c} /> : null}
            {tab === 'team' ? <TeamPanel c={c} /> : null}
          </div>
        </div>
      </div>
    </section>
  )
}
