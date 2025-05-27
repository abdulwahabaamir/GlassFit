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
    const res = await $axios.post($API.ADMIN_LOGIN, payload);
    
    if (res.status === 200) {
      const accessToken = res.data.token || res.data.data?.token || res.data;

      useCookie('accessToken').value = accessToken;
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
    useCookie('accessToken').value = null;
    return res;
  } catch (error) {
    console.log(error);
    return error;
  }
},
  
};


