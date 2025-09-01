// context/UsersContext.jsx
import { createContext, useContext } from 'react'
import useUsers from '../hooks/useUsers'

const UsersContext = createContext()

export const UsersProvider = ({ children }) => {
  const usersState = useUsers()
  return (
    <UsersContext.Provider value={usersState}>
      {children}
    </UsersContext.Provider>
  )
}

export const useUsersContext = () => useContext(UsersContext)
