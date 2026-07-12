import { create } from "zustand";
interface AccessState {
  accessToken: string;
  setAccessToken: (accessToken: string) => void;
}
export const useAccessTokenStore = create<AccessState>((set) => ({
  accessToken: "",
  setAccessToken: (accessToken: string) => set(() => ({ accessToken })),
}));
