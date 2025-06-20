export default {


  async getUserProfile() {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.get($API.GET_USER_PROFILE);
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },

  async editUserName(payload) {
  const { $API, $axios } = useNuxtApp();
  try {
    const res = await $axios.patch($API.EDIT_USERNAME, payload); 
    return res;
  } catch (error) {
    console.error('Error updating username:', error);
    throw error;
  }
},

  async registerUser(payload) {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.post($API.USER_REGISTER, payload);
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },

  async loginUser(payload) {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.post($API.USER_LOGIN, payload);
      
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

  async forgetpasswordUser(payload) {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.post($API.USER_FORGET_PASSWORD, payload);
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },

  async verifypasswordUser(payload) {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.post($API.USER_VERIFY_PASSWORD_OTP, payload);
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },

  async resetpasswordUser(payload) {
    const { $API, $axios } = useNuxtApp();
    try {
      let res = await $axios.post($API.USER_RESET_PASSWORD, payload);
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  },

 async logoutUser() {
  const { $API, $axios } = useNuxtApp();
  try {
    let res = await $axios.post($API.USER_LOGOUT);
    localStorage.removeItem("accessToken");
    return res;
  } catch (error) {
    console.log(error);
    return error;
  }
},
  
};


