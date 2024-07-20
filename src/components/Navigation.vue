<template>
  <header :class="[
      'sticky-header flex flex-wrap sm:justify-start sm:flex-nowrap z-50 text-sm py-4 transition-all duration-500',
      { 'bg-light': isLightMode && !isScrolled, 'bg-dark': !isLightMode, 'bg-glassmorphism': isScrolled && !isLightMode }
    ]">
    <nav class="w-full mx-auto px-8 flex flex-wrap basis-full items-center justify-between" aria-label="Global">
      <a class="sm:order-1 flex-none text-xl font-semibold dark:text-white" href="#">
        <img :src="$jdlogo" width="50px">
      </a>
      <div class="sm:order-3 flex items-center gap-x-2">
        <button type="button" class="sm:hidden hs-collapse-toggle p-2.5 inline-flex justify-center items-center gap-x-2 rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:bg-transparent dark:border-neutral-700 dark:text-white dark:hover:bg-white/10" data-hs-collapse="#navbar-collapse-basic-content" aria-controls="navbar-collapse-basic-content" aria-label="Toggle navigation">
          <svg class="hs-collapse-open:hidden flex-shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
          <svg class="hs-collapse-open:block hidden flex-shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
        <button type="button" class="hs-dark-mode-active:hidden block hs-dark-mode group items-center text-gray-600 hover:text-blue-600 font-medium dark:text-neutral-400 dark:hover:text-neutral-500" data-hs-theme-click-value="dark">
          <svg class="flex-shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
          </svg>
        </button>
        <button type="button" class="hs-dark-mode-active:block hidden hs-dark-mode group items-center text-gray-600 hover:text-blue-600 font-medium dark:text-neutral-400 dark:hover:text-neutral-500" data-hs-theme-click-value="light">
          <svg class="flex-shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2"></path>
            <path d="M12 20v2"></path>
            <path d="m4.93 4.93 1.41 1.41"></path>
            <path d="m17.66 17.66 1.41 1.41"></path>
            <path d="M2 12h2"></path>
            <path d="M20 12h2"></path>
            <path d="m6.34 17.66-1.41 1.41"></path>
            <path d="m19.07 4.93-1.41 1.41"></path>
          </svg>
        </button>
      </div>
      <div id="navbar-collapse-basic-content" class="hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow sm:grow-0 sm:basis-auto sm:block sm:order-2">
        <div data-hs-scrollspy="#scrollspy" class="[--scrollspy-offset:220] md:[--scrollspy-offset:70] flex flex-col mt-5 sm:flex-row sm:items-center sm:mt-0 sm:ps-5">
          <a class="nav-link text-sm py-1 px-2 sm:px-3 dark:text-white hover:text-gray-300 leading-6 hs-scrollspy-active:text-cyan-400 hs-scrollspy-active:font-bold dark:hs-scrollspy-active:text-cyan-500 transition-colors duration-300" href="#home">HOME</a>
          <a class="nav-link text-sm py-1 px-2 sm:px-3 dark:text-white hover:text-gray-300 leading-6 hs-scrollspy-active:text-cyan-400 hs-scrollspy-active:font-bold dark:hs-scrollspy-active:text-cyan-500 transition-colors duration-300" href="#about">ABOUT</a>
          <a class="nav-link text-sm py-1 px-2 sm:px-3 dark:text-white hover:text-gray-300 leading-6 hs-scrollspy-active:text-cyan-400 hs-scrollspy-active:font-bold dark:hs-scrollspy-active:text-cyan-500 transition-colors duration-300" href="#works">WORKS</a>
          <a class="nav-link text-sm py-1 px-2 sm:px-3 dark:text-white hover:text-gray-300 leading-6 hs-scrollspy-active:text-cyan-400 hs-scrollspy-active:font-bold dark:hs-scrollspy-active:text-cyan-500 transition-colors duration-300" href="#techstack">TECHSTACK</a>
          <a class="nav-link text-sm py-1 px-2 sm:px-3 dark:text-white hover:text-gray-300 leading-6 hs-scrollspy-active:text-cyan-400 hs-scrollspy-active:font-bold dark:hs-scrollspy-active:text-cyan-500 transition-colors duration-300" href="#contact">CONTACT</a>
        </div>
      </div>
    </nav>
  </header>
</template>



<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isScrolled = ref(false);
const isLightMode = ref(false); // Add a ref to track light/dark mode

const handleScroll = () => {
  isScrolled.value = window.scrollY > 0;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  const collapse = HSCollapse.getInstance('#navbar-collapse-basic', true);
  const scrollSpy = HSScrollspy.getInstance('[data-hs-scrollspy="#scrollspy"]', true);

  scrollSpy.element.on('beforeScroll', () => {
    return new Promise((res) => {
      if (window.innerWidth <= 639 && collapse.element.el.classList.contains('open')) {
        collapse.element.hide();
        HSStaticMethods.afterTransition(collapse.element.content, () => res(true));
      } else {
        res(true);
      }
    });
  });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>


<style scoped>
/* Light mode background color */
.bg-light {
  background: white; /* Solid white background for light mode */
}

/* Dark mode background color */
.bg-dark {
  background: #1e293b; /* Slate 900 background color for dark mode */
}

/* Glassmorphism effect */
.bg-glassmorphism {
  background: rgba(255, 255, 255, 0.25); /* Default to light mode glass effect */
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

/* Dark mode glassmorphism effect */
.dark .bg-glassmorphism {
  background: rgba(2, 6, 23, 0.25); /* Dark mode glass effect */
}

/* Sticky header behavior */
.sticky-header {
  position: sticky;
  top: 0;
  width: 100%;
  transition: background-color 0.3s ease-in-out;
}

/* Text color for navigation links */
.nav-link {
  position: relative;
  padding: 0.5rem 1rem; /* Adjusted for better spacing */
  color: currentColor;
}

/* Active link indicator */
.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 0;
  height: 2px; /* Adjusted for better visibility */
  background-color: currentColor;
  transition: width 0.3s ease-in-out;
}

.nav-link:hover::after,
.nav-link:focus::after,
.nav-link.active::after {
  width: 100%;
}
</style>

