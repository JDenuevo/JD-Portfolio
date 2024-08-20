<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import Navigation from '@/components/Navigation.vue';
import Home from '@/views/Home.vue';
import About from '@/views/About.vue';
import Works from '@/views/Works.vue';
import Techstack from '@/views/Techstack.vue';
import Contact from '@/views/Contact.vue';
import vueIcon from '@/assets/logos/icons8-vue-js.svg';
import { IconCircleArrowUp } from '@tabler/icons-vue';

const isDarkMode = ref(false);
const showButton = ref(false); // Define showButton ref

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

const isLightMode = ref(!isDarkMode.value); // Initialize with the opposite of dark mode

// Handle scroll event
const handleScroll = () => {
  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;
  const scrollPercent = (scrollY / windowHeight) * 100;
  
  showButton.value = scrollPercent > 10;
};

// Add event listener on mount and cleanup on unmount
onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
</script>

<template>
  <main id="content" class="bg-main">
    <Navigation />
    <div id="scrollspy">
      <section id="home">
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
      <button 
        v-if="showButton" 
        @click="scrollToTop"
        class="fixed bottom-4 right-4 bg-cyan-400 text-white rounded-full shadow-lg hover:bg-cyan-500 duration-100 transition-colors">
        <IconCircleArrowUp stroke={2} class="w-8 h-8"/>
      </button>
    </div>
  </main>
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
