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
    let currentLoadingUserId: string | null = null

    const loadUserProfile = async (userId: string): Promise<User | null> => {
      // Проверяем, не загружаем ли мы уже профиль этого пользователя
      if (currentLoadingUserId === userId) {
        console.log('Already loading profile for user:', userId)
        return null
      }

      currentLoadingUserId = userId
      console.log('Loading user profile for:', userId)
      
      try {
        // Прямой запрос без таймаута для максимальной скорости
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single()

        if (error) {
          console.log('Error loading profile, using fallback:', error.message)
          // Быстрый fallback из auth.user без дополнительного запроса
          const { data: { user: authUser } } = await supabase.auth.getUser()
          if (authUser) {
            const fallbackUser: User = {
              id: authUser.id,
              email: authUser.email || '',
              full_name: authUser.user_metadata?.full_name || authUser.email || 'Пользователь',
              role: 'student',
              created_at: authUser.created_at || new Date().toISOString()
            }
            console.log('Using fallback user:', fallbackUser.full_name)
            return fallbackUser
          }
          return null
        }

        console.log('Profile loaded:', data.full_name)
        return data as User
      } catch (err) {
        console.error('Exception loading profile:', err)
        // Последний fallback
        try {
          const { data: { user: authUser } } = await supabase.auth.getUser()
          if (authUser) {
            const fallbackUser: User = {
              id: authUser.id,
              email: authUser.email || '',
              full_name: authUser.user_metadata?.full_name || authUser.email || 'Пользователь',
              role: 'student',
              created_at: authUser.created_at || new Date().toISOString()
            }
            console.log('Exception fallback user:', fallbackUser.full_name)
            return fallbackUser
          }
        } catch (fallbackErr) {
          console.error('Fallback failed:', fallbackErr)
        }
        return null
      } finally {
        currentLoadingUserId = null
      }
    }

    const initAuth = async () => {
      console.log('AuthContext: initAuth started')
      try {
        const { data: { session } } = await supabase.auth.getSession()
        console.log('Session:', !!session?.user, 'userId:', session?.user?.id)
        
        if (session?.user && mounted) {
          setAuthUser(session.user)
          const profile = await loadUserProfile(session.user.id)
          if (mounted) {
            if (profile) {
              setUser(profile)
              console.log('User set in initAuth:', profile.full_name)
            } else {
              // Fallback если профиль не загрузился
              const fallbackUser: User = {
                id: session.user.id,
                email: session.user.email || '',
                full_name: session.user.user_metadata?.full_name || session.user.email || 'Пользователь',
                role: 'student',
                created_at: session.user.created_at || new Date().toISOString()
              }
              setUser(fallbackUser)
              console.log('Set fallback user in initAuth:', fallbackUser.full_name)
            }
          }
        }
      } catch (error) {
        console.error('Error initializing auth:', error)
      } finally {
        if (mounted) {
          console.log('AuthContext: setting isLoading to false in initAuth')
          setIsLoading(false)
        }
      }
    }

    initAuth()

    // Подписка на изменения аутентификации
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state changed:', event, !!session?.user, 'userId:', session?.user?.id)
        if (!mounted) return

        // Игнорируем только INITIAL_SESSION, т.к. он обработан в initAuth
        if (event === 'INITIAL_SESSION') {
          console.log('Ignoring INITIAL_SESSION - already handled in initAuth')
          return
        }

        // Обрабатываем все остальные события включая SIGNED_IN, SIGNED_OUT, TOKEN_REFRESHED
        setAuthUser(session?.user ?? null)
        
        if (session?.user) {
          // ВАЖНО: Сразу устанавливаем fallback пользователя, чтобы user не был null
          const fallbackUser: User = {
            id: session.user.id,
            email: session.user.email || '',
            full_name: session.user.user_metadata?.full_name || session.user.email || 'Пользователь',
            role: 'student',
            created_at: session.user.created_at || new Date().toISOString()
          }
          
          if (mounted) {
            console.log('Setting immediate fallback user for event:', event)
            setUser(fallbackUser)
            setIsLoading(false)
          }
          
          // Проверяем, не загружается ли уже профиль
          if (currentLoadingUserId !== session.user.id) {
            // Загружаем реальный профиль асинхронно в фоне
            loadUserProfile(session.user.id).then(profile => {
              if (mounted && profile) {
                setUser(profile)
                console.log('Updated to real profile:', profile.full_name)
              }
            }).catch(err => {
              console.error('Failed to load profile in background:', err)
              // Fallback уже установлен, ничего не делаем
            })
          }
        } else {
          setUser(null)
          if (mounted) {
            setIsLoading(false)
          }
        }
      }
    )

    return () => {
      console.log('AuthContext: cleanup')
      mounted = false
      currentLoadingUserId = null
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

  // Логируем текущее состояние при каждом рендере
  console.log('AuthProvider render:', { 
    hasUser: !!user, 
    userName: user?.full_name, 
    isLoading,
    hasAuthUser: !!authUser 
  })

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
