import { create } from 'zustand';

type Language = 'en' | 'ha';

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (translations: Record<Language, string>) => string;
}

export const useLanguageStore = create<LanguageState>((set, get) => ({
  language: 'en',
  setLanguage: (lang) => set({ language: lang }),
  t: (translations) => translations[get().language],
}));
