export default {
  setSelectedProduct(id) {
      this.selectedProductId = id;
    },
    setSelectedProductName(name) {
      this.selectedProductName = name;
    },
    setSelectedProductPrice(price) {
      this.selectedProductPrice = price;
    },
    setSelectedMaterial(material) {
      this.selectedMaterial = material;
    },
    setSelectedShape(shape) {
      this.selectedShape = shape;
    },
    setSelectedFrame(frame) {
      this.selectedFrame = frame;
    },
    setSelectedLens(lens) {
      this.selectedLens = lens;
    },
    setSelectedVision(vision) {
      this.selectedVision = vision;
    },
    setEyePrescription(prescription) {
      this.selectedEyePrescription = prescription;
    },
    setPupillaryDistance(pd) {
      this.selectedPupillaryDistance = pd || '63';
    },
    setMeasurements(measurements) {
      this.selectedMeasurements = measurements;
    },
    resetSelections() {
    this.selectedProductId = null
    this.selectedProductName = null
    this.selectedProductPrice = null
    this.selectedMaterial = null
    this.selectedShape = null
    this.selectedFrame = null
    this.selectedLens = null
    this.selectedVision = null
    this.selectedMeasurements = null
    this.selectedEyePrescription = {
      rightEye: { sph: '0.00', cyl: '0.00', axis: null },
      leftEye: { sph: '0.00', cyl: '0.00', axis: null }
    }
    this.selectedPupillaryDistance = '63'
  },


  async createProduct(payload) {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.post($API.CREATE_PRODUCT, payload, {
        headers: {
          'Content-Type':'multipart/form-data'
        }
      });
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },

   async getAllProducts() {
      const { $API, $axios } = useNuxtApp();
      try {
        this.isLoading = true;
        let res = await $axios.get($API.GET_ALL_PRODUCTS);
        if (res.data && res.data.products) {
          this.products = res.data.products;
        }
        return res;
      } catch (error) {
        this.error = error;
        console.log(error);
        return error;
      } finally {
        this.isLoading = false;
      }
    },

  async getProduct(id) {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.get($API.GET_PRODUCT(id));
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },

  async updateProduct(id,payload ) {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.put($API.UPDATE_PRODUCT(id), payload);
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },

  async deleteProduct(id) {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.delete($API.DELETE_PRODUCT(id));
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },

};
