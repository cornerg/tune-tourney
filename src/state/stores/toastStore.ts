import { create } from "zustand";
import type { ToastItem, ToastType } from "../../models/types/ToastItem.ts";

interface ShowToastParams {
  title: string;
  message: string;
  type?: ToastType | null | undefined;
  duration?: number | null | undefined;
}

interface UseToastState {
  toastItems: ToastItem[];
  showToast: (params: ShowToastParams) => void;
  hideToast: (toastId: string) => void;
  setToasts: (toastItems: ToastItem[]) => void;
}

export const useToast = create<UseToastState>()((set, getState) => ({
  toastItems: [],
  showToast: ({ title, message, type, duration }: ShowToastParams) => {
    const id = crypto.randomUUID();
    const newDuration = duration ?? 4000;
    const timeoutId = window.setTimeout(
      () => getState().hideToast(id),
      newDuration,
    );
    const newItem: ToastItem = {
      created: Date.now(),
      id,
      title,
      message,
      type: type ?? "default",
      duration: newDuration,
      timeoutId,
    };
    set((state) => ({ toastItems: [...state.toastItems, newItem] }));
  },
  hideToast: (toastId: string) => {
    set((state) => ({
      toastItems: state.toastItems.filter((item) => item.id !== toastId),
    }));
  },
  setToasts: (toastItems: ToastItem[]) => {
    set((state) => ({ ...state, toastItems }));
  },
}));
