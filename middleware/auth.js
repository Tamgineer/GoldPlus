//import necessary libraries

export default defineNuxtRouteMiddleware((to, from) => {
    //if not authenticated redirect to login
    const authenticated = true;

    if(authenticated === false){
        return navigateTo("/login");
    }
})