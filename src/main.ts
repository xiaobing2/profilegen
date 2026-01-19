import { createApp, watchEffect } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './style.css'
import './components/templates/base.css'
import { router } from './router'
import { useConfigStore } from './stores/config'

const app = createApp(App)

const pinia = createPinia()
app.use(pinia)
app.use(router)

// 将 UI 配置注入为 CSS 变量，所有模板实时生效
const cfg = useConfigStore(pinia)
watchEffect(() => {
  const c = cfg.config
  const root = document.documentElement
  root.style.setProperty('--primary', c.primary)
  root.style.setProperty('--section-gap', `${c.sectionGap}px`)
  root.style.setProperty('--name-size', `${c.nameSize}px`)

  // 字体预设
  if (c.font === 'en') {
    root.style.setProperty('--font-heading', `'Segoe UI', 'Inter', system-ui, -apple-system, sans-serif`)
    root.style.setProperty('--font-body', `'Inter', system-ui, -apple-system, sans-serif`)
  } else {
    root.style.setProperty('--font-heading', `'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif`)
    root.style.setProperty('--font-body', `'PingFang SC', 'Microsoft YaHei', sans-serif`)
  }
})

app.mount('#app')
