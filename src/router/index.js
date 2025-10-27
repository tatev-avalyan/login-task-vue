import Vue from 'vue';
import VueRouter from 'vue-router';
import Login from "../pages/Login";
import Users from "../pages/Users";
const routes = [
    {
        path: "/",
        redirect: "/login"
    },
    {
        path: '/login',
        name: 'Login',
        component: Login
    },
    {
        path: '/users',
        name: 'Users',
        component: Users
    }
    
]
Vue.use(VueRouter)

const router = new VueRouter({
    mode: 'history',
    routes
})

export default router