import { create } from "zustand";

export type ToastType = "success" | "error" | "info";

type ToastState = {
  message: string;
  type: ToastType;
  visible: boolean;
  /** Bumped on every show, so a repeat toast restarts the dismiss timer. */
  id: number;
  showToast: (message: string, type?: ToastType) => void;
  hideToast: () => void;
};

export const useToastStore = create<ToastState>((set) => ({
  message: "",
  type: "info",
  visible: false,
  id: 0,
  showToast: (message, type = "info") =>
    set((state) => ({ message, type, visible: true, id: state.id + 1 })),
  hideToast: () => set({ visible: false }),
}));
