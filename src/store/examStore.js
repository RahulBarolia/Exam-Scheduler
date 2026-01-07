import { create } from "zustand";

export const useExamStore = create((set) => ({
  exams: [],
  setExams: (data) => set({ exams: data }),
}));
