<script setup>
import { ref, watch } from 'vue';

import Navigation from '@/components/Navigation.vue';
import Home from './views/Home.vue';
import About from './views/About.vue';
import Works from './views/Works.vue';
import Techstack from './views/Techstack.vue';
import Contact from './views/Contact.vue';

const isDarkMode = ref(false);

// Initialize theme from localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  isDarkMode.value = savedTheme === 'dark';
}

// Watch for changes and apply theme
watch(isDarkMode, (newMode) => {
  document.documentElement.classList.toggle('dark', newMode);
  localStorage.setItem('theme', newMode ? 'dark' : 'light');
});

</script>
<template>
  <div class="w-full p-0 bg-gray-50 dark:bg-slate-900 transition-colors duration-500">
    <Navigation/>
    <main id="content">
      <div id="scrollspy">
        <section id="home">
          <Home/>
        </section>

        <section id="about">
          <About/>
        </section>

        <section id="works">
          <Works/>
        </section>

        <section id="techstack">
          <Techstack/>
        </section>

        <section id="contact">
          <Contact/>
        </section>
      </div>

    </main>
  </div>

</template>

