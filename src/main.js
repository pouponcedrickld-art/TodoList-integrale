import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'

import './assets/styles/themes.css' // Importer les styles de thème

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Toast) // Ajouter Toast

app.mount('#app')