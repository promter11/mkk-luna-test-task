export default defineNuxtRouteMiddleware((to, from) => {
  if (!from.name && to.path !== "/") {
    return navigateTo("/");
  }
});
