import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

import './assets/style.css';
import 'preline/preline';
import setupLenis from './assets/scroll.js';

import jdLogo from './assets/logos/logo.svg';

// Create the Vue app
const app = createApp(App);

// Set a global property for the logo
app.config.globalProperties.$jdlogo = jdLogo;
const link = document.createElement('link');
link.rel = 'icon';
link.href = jdLogo;
document.head.appendChild(link);

// Initialize Lenis
setupLenis();

// Use the router
app.use(router);

// Mount the app
app.mount('#app');
