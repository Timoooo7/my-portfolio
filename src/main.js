import { createApp } from 'vue';
import '@fontsource/fraunces/400.css';
import '@fontsource/fraunces/600.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import './style.css';
import App from './App.vue';
import { router } from './router.js';

import { reveal } from './directives/reveal.js';

createApp(App).use(router).directive('reveal', reveal).mount('#app');
