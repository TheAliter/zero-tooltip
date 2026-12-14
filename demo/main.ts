import '../src/style.css'
import { createApp } from 'vue'
import MyApp from './App.vue'
import ZeroTooltip from '../src/index'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';

const app = createApp(MyApp)

app.use(ZeroTooltip, {
})

// darkModeSelector targets a class that's never set, so the demo stays light like the old v3 theme
app.use(PrimeVue, { theme: { preset: Aura, options: { darkModeSelector: '.demo-dark' } } });

app.mount('#app')

