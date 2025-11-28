import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext({})

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [session, setSession] = useState(null)
    const [loading, setLoading] = useState(true)
    const [isAdmin, setIsAdmin] = useState(false)

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session)
            setUser(session?.user ?? null)
            if (session?.user) checkAdmin(session.user.id)
            else setLoading(false)
        })

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
            setUser(session?.user ?? null)
            if (session?.user) checkAdmin(session.user.id)
            else {
                setIsAdmin(false)
                setLoading(false)
            }
        })

        return () => subscription.unsubscribe()
    }, [])

    const checkAdmin = async (userId) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', userId)
                .single()

            if (error) throw error
            if (data?.role === 'admin') setIsAdmin(true)
            else setIsAdmin(false)
        } catch (error) {
            console.error('Error checking admin role:', error)
            setIsAdmin(false)
        } finally {
            setLoading(false)
        }
    }

    const signUp = (email, password, metadata) => {
        return supabase.auth.signUp({
            email,
            password,
            options: {
                data: metadata,
            },
        })
    }

    const signIn = (email, password) => {
        return supabase.auth.signInWithPassword({
            email,
            password,
        })
    }

    const signOut = () => {
        return supabase.auth.signOut()
    }

    return (
        <AuthContext.Provider value={{ user, session, loading, isAdmin, signUp, signIn, signOut }}>
            {!loading && children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    return useContext(AuthContext)
}
