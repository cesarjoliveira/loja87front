import { useEffect, useState } from 'react'
import { supabase } from '../services/auth'
import { api } from '../services/api'
import type { User } from '@supabase/supabase-js'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<any | null>(null) // will hold backend profile including role

  useEffect(() => {
    // pega sessão inicial
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      setLoading(false)
    })

    // escuta mudanças de auth (login / logout)
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  async function signOut() {
    await supabase.auth.signOut()
    setUser(null)
    setProfile(null)
  }

  // whenever the supabase user changes we try to load the profile from our API
  useEffect(() => {
    if (user) {
      api.get('/me').then(({ data }) => {
        setProfile(data)
      }).catch(() => {
        setProfile(null)
      })
    } else {
      setProfile(null)
    }
  }, [user])

  return {
    user,
    profile,
    loading,
    isAuthenticated: !!user,
    isAdmin: profile?.role === 'ADMIN',
    signOut
  }
}