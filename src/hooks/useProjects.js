import { useEffect, useState } from 'react'
import { projects as staticProjects } from '../content/pages'
import { hasSupabase } from '../lib/supabase'
import { listProjects, toSiteProject } from '../lib/db'

// المشاريع المنشورة من قاعدة البيانات الأول، وبعدها الثابتة اللي مش متكررة.
// لو قاعدة البيانات فاضية أو وقعت، الموقع بيفضل شغال بالستة الثابتين.
export function useProjects() {
  const [items, setItems] = useState(staticProjects)
  const [ready, setReady] = useState(!hasSupabase)

  useEffect(() => {
    if (!hasSupabase) return undefined
    let alive = true
    listProjects()
      .then((rows) => {
        if (!alive) return
        if (rows.length) {
          const fromDb = rows.map(toSiteProject)
          const seen = new Set(fromDb.map((p) => p.slug))
          setItems([...fromDb, ...staticProjects.filter((p) => !seen.has(p.slug))])
        }
        setReady(true)
      })
      .catch(() => {
        if (alive) setReady(true)
      })
    return () => {
      alive = false
    }
  }, [])

  return { items, ready }
}
