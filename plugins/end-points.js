export default defineNuxtPlugin((nuxtApp) => {
  const url = {

    //User Auth
    USER_REGISTER: `/users/register`,
    USER_LOGIN: `/users/login`,
    USER_FORGET_PASSWORD: `/users/forget-password`,
    USER_VERIFY_PASSWORD_OTP: `/users/verify-password-otp`,
    USER_RESET_PASSWORD: `/users/reset-password`,
    USER_LOGOUT: `/users/logout`,

    //Admin Auth
    ADMIN_REGISTER: `/admin/register`,
    ADMIN_LOGIN: `/admin/login`,
    ADMIN_LOGOUT: `/admin/logout`,

    //Product
    CREATE_PRODUCTS:`/products/create`,
    GET_PRODUCT:`/products/`,
    GET_ALL_PRODUCT: `/products`,
    UPDATE_PRODUCT: `/products/update/`,
    DELETE_PRODUCT: `/products/delete/`,
  };
  nuxtApp.provide("API", url);
});
