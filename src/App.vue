<script setup>
import { ref, watch, onMounted } from 'vue';
import Navigation from '@/components/Navigation.vue';
import Home from '@/views/Home.vue';
import About from '@/views/About.vue';
import Works from '@/views/Works.vue';
import Techstack from '@/views/Techstack.vue';
import Contact from '@/views/Contact.vue';
import vueIcon from '@/assets/logos/icons8-vue-js.svg'; // Corrected import path
import { IconCircleArrowUp } from '@tabler/icons-vue';

const isDarkMode = ref(false);
const showButton = ref(false);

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

// Handle scroll event
const handleScroll = () => {
  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;
  const scrollPercent = (scrollY / windowHeight) * 100;
  
  showButton.value = scrollPercent > 10;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
</script>

<template>
  <div class="h-full w-full p-0 bg-gray-50 dark:bg-slate-900 transition-colors duration-500">
    <Navigation />
    <main id="content">
      <div id="scrollspy">
        <section id="home" data-aos="fade-in" data-aos-duration="4000">
          <Home />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="works">
          <Works />
        </section>
        <section id="techstack">
          <Techstack />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </div>
    </main>
    <button 
      v-if="showButton" 
      @click="scrollToTop"
      class="fixed bottom-4 right-4 bg-cyan-400 text-white p-3 rounded-full shadow-lg hover:bg-cyan-500 transition-colors">
      <IconCircleArrowUp stroke={2} class="w-6 h-6"/>
    </button>
  </div>
  <footer class="w-full p-4 text-center text-gray-900 bg-gray-50 dark:bg-slate-900 dark:text-gray-100">
    <div class="container mx-auto">
      <p class="text-sm">Made by <span class="font-semibold">Jhemar Denuevo</span></p>
      <p class="text-sm mt-1">Powered by</p>
      <div class="mt-2">
        <img :src="vueIcon" alt="Vue.js Icon" class="w-12 h-12 mx-auto animate-pulse">
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Add your custom styles here */
</style>
