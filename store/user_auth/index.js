import { defineStore } from "pinia";
import actions from "./actions";
export const useUserAuthStore = defineStore("auth", {
  state: () => ({
    count: 0,
  }),
  getters: {
    doubleCount: (state) => state.count * 2,
  },
  actions,
});
