import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('../components/Main.vue'),
    meta: { title: 'Arup Group — Engineering a more sustainable world' }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../components/About.vue'),
    meta: { title: 'About — Arup Group' }
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../components/Contactus.vue'),
    meta: { title: 'Contact us — Arup Group' }
  },
  {
    path: '/workers',
    name: 'workers',
    component: () => import('../components/Workers.vue'),
    meta: { title: 'Our people — Arup Group' }
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('../components/Services.vue'),
    meta: { title: 'Our services — Arup Group' }
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('../components/Projects.vue'),
    meta: { title: 'Our projects — Arup Group' }
  },
  {
    path: '/projects/:id',
    name: 'project-detail',
    component: () => import('../components/ProjectDetail.vue'),
    meta: { title: 'Project — Arup Group' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notfound',
    component: () => import('../components/NotFound.vue'),
    meta: { title: 'Page not found — Arup Group' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  const title = to.meta.title
  if (typeof title === 'string') {
    document.title = title
  }
})

export default router
