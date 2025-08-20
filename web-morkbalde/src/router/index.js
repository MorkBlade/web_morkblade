
    import { createRouter, createWebHistory } from 'vue-router'
    import HomeView from '@/views/home/HomeView.vue'  // 页面组件需提前创建

    const routes = [
      { 
        path: '/', 
        name: 'home',
        component: HomeView
      },
      {
        path: '/home',
        name: 'home',
        component: () => import('@/views/home/HomeView.vue')
      },
      {
        path: '/performance',
        name: 'performance',
        component: () => import('@/views/performance/index.vue')
      },
      {
        path: '/lighting',
        name: 'lighting',
        component: () => import('@/views/lighting/index.vue')
      }
    ]

    const router = createRouter({
      history: createWebHistory(import.meta.env.BASE_URL),
      routes
    })

    export default router