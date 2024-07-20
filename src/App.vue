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

// Toggle theme function
const toggleTheme = () => {
  isDarkMode.value = !isDarkMode.value;
};

</script>
<template>
  <div :class="{ 'dark': isDarkMode }" class="bg-white dark:bg-slate-900 w-full min-h-screen transition-colors duration-500">
    <Navigation @toggle-theme="toggleTheme"/>
    <main id="content" :class="{'bg-slate-50': !isDarkMode, 'bg-slate-900': isDarkMode}">
      <div id="scrollspy">
        <section id="home" :class="{'bg-gradient-to-b from-slate-50 to-slate-100': !isDarkMode, 'bg-gradient-to-b from-slate-900 to-slate-950': isDarkMode}">
          <Home/>
        </section>

        <section id="about" :class="{'bg-gradient-to-b from-slate-100 to-slate-200': !isDarkMode, 'bg-gradient-to-b from-slate-900 to-slate-950': isDarkMode}">
          <About/>
        </section>

        <section id="works" :class="{'bg-gradient-to-b from-slate-100 to-slate-200': !isDarkMode, 'bg-gradient-to-b from-slate-900 to-slate-950': isDarkMode}">
          <Works/>
        </section>

        <section id="techstack" :class="{'bg-gradient-to-b from-slate-200 to-slate-300': !isDarkMode, 'bg-gradient-to-b from-slate-900 to-slate-950': isDarkMode}">
          <Techstack/>
        </section>

        <section id="contact" :class="{'bg-gradient-to-b from-slate-200 to-slate-300': !isDarkMode, 'bg-gradient-to-b from-slate-900 to-slate-950': isDarkMode}">
          <Contact/>
        </section>
      </div>
    </main>
  </div>
</template>

