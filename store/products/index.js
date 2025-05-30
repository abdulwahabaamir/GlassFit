import { defineStore } from "pinia";
import actions from "./actions";
export const useProductsStore = defineStore("product", {
  state: () => ({
    products: [], 
    isLoading: false,
    error: null
  }),
  getters: {
    productCount: (state) => state.products.length,
  },
  actions,
});
