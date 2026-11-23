import { create } from 'zustand';

/** Sayt qidiruvi oynasi ochiq/yopiq (header tugmasi va Ctrl+K bitta holatni boshqaradi) */
export const useSearchStore = create<{ open: boolean; setOpen: (open: boolean) => void }>()((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));
