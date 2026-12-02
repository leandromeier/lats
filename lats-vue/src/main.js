import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// make sure mounting happends last
createApp(App).use(router).mount('#app')
