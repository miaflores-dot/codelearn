import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type ProgressStore = {
  completedLessons: Record<string, boolean>
  xp: number
  markLesson: (lessonId: string) => void
  resetProgress: () => void
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      completedLessons: {},
      xp: 0,
      markLesson: (lessonId) => {
        const already = get().completedLessons[lessonId]
        if (!already) {
          set((s) => ({
            completedLessons: { ...s.completedLessons, [lessonId]: true },
            xp: s.xp + 10,
          }))
        }
      },
      resetProgress: () => set({ completedLessons: {}, xp: 0 }),
    }),
    { name: 'codelearn-progress' }
  )
)
