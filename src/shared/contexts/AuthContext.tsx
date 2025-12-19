import { createContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { supabase } from '@/shared/api/supabaseClient'
import type { User as SupabaseUser } from '@supabase/supabase-js'
import type { User } from '@/shared/types'

type AuthContextType = {
  user: User | null
  authUser: SupabaseUser | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, fullName: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Экспортируем контекст отдельно для использования в хуке
export { AuthContext }

type AuthProviderProps = {
  children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null)
  const [authUser, setAuthUser] = useState<SupabaseUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Проверка текущей сессии при загрузке
  useEffect(() => {
    let mounted = true
    let loadingPromise: Promise<User | null> | null = null

    const loadUserProfile = async (userId: string): Promise<User | null> => {
      // Если уже загружаем этот профиль, возвращаем существующий промис
      if (loadingPromise) {
        console.log('Reusing existing profile loading promise')
        return loadingPromise
      }

      console.log('Loading user profile for:', userId)
      
      loadingPromise = (async () => {
        try {
          console.log('Creating Supabase query with timeout...')
          
          // Создаём промис с таймаутом 5 секунд
          const timeoutPromise = new Promise((_, reject) => {
            setTimeout(() => reject(new Error('Query timeout after 5s')), 5000)
          })
          
          const queryPromise = (async () => {
            const query = supabase
              .from('profiles')
              .select('*')
              .eq('id', userId)
              .single()
            
            console.log('Query created, executing...')
            const result = await query
            console.log('Query executed, result:', result)
            return result
          })()
          
          // Race между запросом и таймаутом
          const result = await Promise.race([queryPromise, timeoutPromise]) as any
          
          const { data, error } = result

          if (error) {
            console.error('Error loading profile:', error)
            // Fallback: пытаемся получить данные из auth.user
            console.log('Trying fallback: getting user from auth...')
            const { data: { user: authUser } } = await supabase.auth.getUser()
            if (authUser) {
              return {
                id: authUser.id,
                email: authUser.email || '',
                full_name: authUser.user_metadata?.full_name || 'Пользователь',
                role: 'student',
                created_at: authUser.created_at || new Date().toISOString()
              } as User
            }
            return null
          }

          console.log('Profile loaded successfully:', data)
          return data as User
        } catch (err) {
          console.error('Failed to load user profile:', err)
          // Fallback: пытаемся получить данные из auth.user с таймаутом
          console.log('Trying fallback after error: getting user from auth...')
          try {
            const fallbackTimeout = new Promise((_, reject) => {
              setTimeout(() => reject(new Error('Fallback timeout')), 3000)
            })
            
            const getUserPromise = supabase.auth.getUser()
            
            const result = await Promise.race([getUserPromise, fallbackTimeout]) as any
            const { data: { user: authUser } } = result
            
            console.log('Fallback user loaded:', !!authUser)
            
            if (authUser) {
              const fallbackUser = {
                id: authUser.id,
                email: authUser.email || '',
                full_name: authUser.user_metadata?.full_name || authUser.email || 'Пользователь',
                role: 'student',
                created_at: authUser.created_at || new Date().toISOString()
              } as User
              console.log('Returning fallback user:', fallbackUser)
              return fallbackUser
            }
          } catch (fallbackErr) {
            console.error('Fallback also failed:', fallbackErr)
          }
          return null
        } finally {
          loadingPromise = null
        }
      })()

      return loadingPromise
    }

    const initAuth = async () => {
      console.log('AuthContext: initAuth started')
      try {
        const { data: { session } } = await supabase.auth.getSession()
        console.log('Session:', !!session?.user)
        
        if (session?.user && mounted) {
          setAuthUser(session.user)
          const profile = await loadUserProfile(session.user.id)
          if (mounted && profile) {
            setUser(profile)
            console.log('User set:', !!profile)
          }
        }
      } catch (error) {
        console.error('Error initializing auth:', error)
      } finally {
        if (mounted) {
          console.log('AuthContext: setting isLoading to false')
          setIsLoading(false)
        }
      }
    }

    initAuth()

    // Подписка на изменения аутентификации
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state changed:', event, !!session?.user)
        if (!mounted) return

        // Игнорируем INITIAL_SESSION и SIGNED_IN при загрузке, т.к. мы уже загрузили в initAuth
        if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') {
          console.log('Ignoring', event, '- already handled in initAuth')
          return
        }

        // Обрабатываем только SIGNED_OUT и другие события
        setAuthUser(session?.user ?? null)
        
        if (session?.user) {
          const profile = await loadUserProfile(session.user.id)
          if (mounted && profile) {
            setUser(profile)
            console.log('User set from auth state change:', !!profile)
          }
        } else {
          setUser(null)
        }
        
        // Убеждаемся, что loading завершен
        if (mounted) {
          setIsLoading(false)
        }
      }
    )

    return () => {
      console.log('AuthContext: cleanup')
      mounted = false
      loadingPromise = null
      subscription.unsubscribe()
    }
  }, [])

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      throw error
    }
  }

  const signUp = async (email: string, password: string, fullName: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })

    if (error) {
      throw error
    }

    // Создаем или обновляем профиль пользователя
    // Используем upsert чтобы избежать конфликта, если профиль уже создан триггером
    if (data.user) {
      // Сначала проверяем, существует ли профиль
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', data.user.id)
        .single()

      if (!existingProfile) {
        // Профиль не существует, создаем его
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            email: email,
            full_name: fullName,
            role: 'student',
            created_at: new Date().toISOString(),
          })

        if (profileError) {
          console.error('Error creating profile:', profileError)
          // Не бросаем ошибку, если профиль уже существует (конфликт ключа)
          if (!profileError.message?.includes('duplicate key')) {
            throw profileError
          }
        }
      } else {
        console.log('Profile already exists, skipping creation')
      }
    }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    
    if (error) {
      throw error
    }
    
    setUser(null)
    setAuthUser(null)
  }

  const value = {
    user,
    authUser,
    isLoading,
    signIn,
    signUp,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
