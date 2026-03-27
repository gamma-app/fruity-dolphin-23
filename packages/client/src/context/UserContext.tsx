import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import Cookies from 'js-cookie'
import { useQuery } from '@apollo/client'
import { GET_USER, GET_USERS } from '../graphql/users'

export interface User {
  id: string
  name: string
  avatarUrl: string | null
  role: string
}

interface UserContextValue {
  currentUser: User | null
  setCurrentUser: (user: User) => void
  loading: boolean
}

const UserContext = createContext<UserContextValue>({
  currentUser: null,
  setCurrentUser: () => {},
  loading: true,
})

export const useUser = () => useContext(UserContext)

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUserState] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const savedUserId = typeof window !== 'undefined' ? Cookies.get('userId') : undefined

  const { data } = useQuery(GET_USER, {
    variables: { id: savedUserId },
    skip: !savedUserId,
  })

  useEffect(() => {
    if (data?.user) {
      setCurrentUserState(data.user)
      setLoading(false)
    } else if (!savedUserId) {
      setLoading(false)
    }
  }, [data, savedUserId])

  const setCurrentUser = useCallback((user: User) => {
    setCurrentUserState(user)
    Cookies.set('userId', user.id, { expires: 365 })
  }, [])

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser, loading }}>
      {children}
    </UserContext.Provider>
  )
}
