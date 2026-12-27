import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { hasSupabase, supabase } from './supabase'

const AuthContext = createContext({
  session: null,
  profile: null,
  loading: true,
  profileFor: null,
  profileReady: false,
  signIn: async () => {},
  signUp: async () => {},
  signOut: async () => {},
  reloadProfile: async () => {},
})

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(hasSupabase)
  const [profileFor, setProfileFor] = useState(null) // أي مستخدم اتحمّل بروفايله

  useEffect(() => {
    if (!hasSupabase) {
      setLoading(false)
      return undefined
    }
    let alive = true
    supabase.auth.getSession().then(({ data }) => {
      if (!alive) return
      setSession(data.session ?? null)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next ?? null)
    })
    return () => {
      alive = false
      sub?.subscription?.unsubscribe?.()
    }
  }, [])

  const loadProfile = useCallback(async (userId) => {
    if (!hasSupabase || !userId) {
      setProfile(null)
      setProfileFor(null)
      return null
    }
    const { data } = await supabase
      .from('profiles')
      .select('id,email,role')
      .eq('id', userId)
      .maybeSingle()
    setProfile(data ?? null)
    setProfileFor(userId)
    return data ?? null
  }, [])

  useEffect(() => {
    loadProfile(session?.user?.id)
  }, [session?.user?.id, loadProfile])

  const signIn = useCallback(async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }, [])

  const signUp = useCallback(async (email, password) => {
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) throw error
  }, [])

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
    setProfile(null)
  }, [])

  const value = {
    session,
    profile,
    loading,
    profileFor,
    profileReady: Boolean(session) && profileFor === session?.user?.id,
    signIn,
    signUp,
    signOut,
    reloadProfile: () => loadProfile(session?.user?.id),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}

export const isStaff = (role) => role === 'owner' || role === 'admin'
