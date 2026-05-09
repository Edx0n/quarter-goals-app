import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GoalStore } from '../types/goals';

export const useGoalStore = create<GoalStore>()(persist((set) => ({
  objectives: [],
  addObjective: (title) => set((state) => ({ objectives: [...state.objectives, { id: crypto.randomUUID(), title, keyResults: [] }] })),
  addKeyResult: (objId, title, target) => set((state) => ({
    objectives: state.objectives.map((o) => o.id === objId ? { ...o, keyResults: [...o.keyResults, { id: crypto.randomUUID(), title, current: 0, target }] } : o)
  })),
  updateKeyResult: (objId, krId, current) => set((state) => ({
    objectives: state.objectives.map((o) => o.id === objId ? { ...o, keyResults: o.keyResults.map((kr) => kr.id === krId ? { ...kr, current } : kr) } : o)
  }))
}), { name: 'goals-storage' })));