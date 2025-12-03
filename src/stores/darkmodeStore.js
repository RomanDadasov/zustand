import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useDarkmode = create(
  persist(
    (set) => ({
      isDarkModeActive: false,
      toggleDarkMode: () =>
        set((state) => ({
          isDarkModeActive: !state.isDarkModeActive,
        })),
    }),
    {
      name: 'darkmode-storage', // localStorage key
    }
  )
)
