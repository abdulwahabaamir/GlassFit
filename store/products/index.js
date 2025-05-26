import { defineStore } from "pinia";
import actions from "./actions";
export const useProductsStore = defineStore("product", {
  state: () => ({
    count: 0,
  }),
  getters: {
    doubleCount: (state) => state.count * 2,
  },
  actions,
});
