export default {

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
      
      console.log(res.data.token, "This is access token")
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


