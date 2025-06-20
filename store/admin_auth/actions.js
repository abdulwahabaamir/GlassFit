export default {

  async getAdminProfile() {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.get($API.GET_ADMIN_PROFILE);
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },

  async registerAdmin(payload) {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.post($API.ADMIN_REGISTER, payload);
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },

  async loginAdmin(payload) {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.post($API.ADMIN_LOGIN, payload);      
      if (res.status == 200) {
        let accessToken = res.data.token || res.data.data?.token || res.data;
        localStorage.setItem("accessToken",accessToken)
      }
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },


 async logoutAdmin() {
  const { $API, $axios } = useNuxtApp();
  try {
    let res = await $axios.post($API.ADMIN_LOGOUT);
    localStorage.removeItem("accessToken");
    return res;
  } catch (error) {
    console.log(error);
    return error;
  }
},
  
};


