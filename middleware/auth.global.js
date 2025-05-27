export default defineNuxtRouteMiddleware((to) => {
  if (process.client) {
    const token =
      localStorage.getItem("accessToken");

    if (to.path === '/login' || to.path === '/products') {
      if (!token && to.path === '/products') {
        return navigateTo('/login');
      }

      if (token && to.path === '/login') {
        return navigateTo('/products');
      }
    }
  }
});
