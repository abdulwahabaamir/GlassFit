import { defineStore } from 'pinia'
import actions from './actions'

export const useProductsStore = defineStore('product', {
  state: () => ({
    products: [],
    isLoading: false,
    error: null,
    selectedProductId: null,
    selectedProductName: null,
    selectedProductPrice: null,
    selectedMaterial: null,
    selectedShape: null,
    selectedFrame: null,
    selectedLens: null,
    selectedVision: null,
    selectedMeasurements: null,
    selectedEyePrescription: {
      rightEye: { sph: '0.00', cyl: '0.00', axis: null },
      leftEye: { sph: '0.00', cyl: '0.00', axis: null }
    },
    selectedPupillaryDistance: '63'
  }),

  getters: {
    productCount: (state) => state.products.length,
  },

  actions: actions,

  persist: {
    storage: localStorage,
    pick: [
      "selectedProductId", "selectedProductName", "selectedProductPrice",
      "selectedMaterial", "selectedShape", "selectedFrame", "selectedLens",
      "selectedVision", "selectedMeasurements", "selectedEyePrescription",
      "selectedPupillaryDistance"
    ],
  },
})