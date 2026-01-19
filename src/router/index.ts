import { createRouter, createWebHistory } from 'vue-router'

const TemplatesList = () => import('../pages/TemplatesList.vue')
const TemplateDetail = () => import('../pages/TemplateDetail.vue')
const ResumeEditor = () => import('../pages/ResumeEditor.vue')

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'templates', component: TemplatesList },
    { path: '/template/:id', name: 'template-detail', component: TemplateDetail, props: true },
    { path: '/editor/:id', name: 'editor', component: ResumeEditor, props: true }
  ]
})

