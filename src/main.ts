import { createApp } from 'vue'
import './main.css'
import App from './App.vue'
import { router } from './router'

const app = createApp(App)
app.use(router) // 2. On branche le router dans Vue

app.mount('#app') // 3. On monte l'application