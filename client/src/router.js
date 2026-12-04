import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import TripDetails from './views/TripDetails.vue'
import About from './views/About.vue'
import Blog from './views/Blog.vue'
import Article from './views/Article.vue'
import Admin from './views/Admin.vue'
import Account from './views/Account.vue'
const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: () => ({ top: 0, behavior: 'instant' }),
  routes: [
    { path: '/', component: Home },
    { path: '/trips/:id', component: TripDetails },
    { path: '/about', component: About },
    { path: '/blog', component: Blog },
    { path: '/blog/:id', component: Article },
    { path: '/admin', component: Admin },
    { path: '/account', component: Account }
  ]
})
export default router
