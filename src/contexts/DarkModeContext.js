import { createContext } from 'react'

export const DarkModeContext = createContext({
  mode: 'system',
  setMode: () => {},
  dark: false,
})
