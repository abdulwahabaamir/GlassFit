export default defineNuxtPlugin((nuxtApp) => {
  const url = {
    //User Auth
    USER_REGISTER: `/users/register`,
    USER_LOGIN: `/users/login`,
    USER_FORGET_PASSWORD: `/users/forget-password`,
    USER_VERIFY_PASSWORD_OTP: `/users/verify-password-otp`,
    USER_RESET_PASSWORD: `/users/reset-password`,
    USER_LOGOUT: `/users/logout`,
    GET_USER_PROFILE: `/users/profile`,
    EDIT_USERNAME:`/users/name/update`,

    //Admin Auth
    ADMIN_REGISTER: `/admin/register`,
    ADMIN_LOGIN: `/admin/login`,
    ADMIN_LOGOUT: `/admin/logout`,
    GET_ADMIN_PROFILE: `/admin/profile`,

    //Product
    CREATE_PRODUCT: `/products/create`,
    GET_ALL_PRODUCTS: `/products`,
    GET_PRODUCT: (id) => `/products/${id}`,
    UPDATE_PRODUCT: (id) => `/products/update/${id}`,
    DELETE_PRODUCT: (id) => `/products/delete/${id}`,
  };
  nuxtApp.provide("API", url);
});
