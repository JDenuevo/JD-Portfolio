<template>
  <header :class="['sticky top-0 inset-x-0 flex flex-wrap sm:justify-start sm:flex-nowrap z-50 w-full text-sm py-4 transition-all duration-300', { 'bg-glassmorphism': isScrolled, 'bg-transparent': !isScrolled }]">
    <nav class="relative max-w-[85rem] w-full mx-auto px-4 sm:flex sm:items-center sm:justify-between sm:px-6 lg:px-8" aria-label="Global">
      <div class="flex items-center justify-between">
        <a class="flex-none text-xl font-semibold dark:text-white" href="#" aria-label="Brand">
          <img :src="$jdlogo" width="80px" alt="Jhemar's Logo" />
        </a>
        <div class="sm:hidden">
          <button id="navbar-collapse-basic" type="button" class="hs-collapse-toggle size-9 flex justify-center items-center text-sm font-semibold rounded-lg border border-gray-200 text-gray-800 hover:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-white dark:border-neutral-700 dark:hover:bg-neutral-700" data-hs-collapse="#navbar-collapse-basic-content" aria-controls="navbar-collapse-basic-content" aria-label="Toggle navigation">
            <svg class="hs-collapse-open:hidden flex-shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
            <svg class="hs-collapse-open:block hidden flex-shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6L6 18"/>
              <path d="M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>
      <div id="navbar-collapse-basic-content" class="max-h-full hidden overflow-hidden transition-all duration-300 basis-full grow sm:block">
        <div data-hs-scrollspy="#scrollspy" class="[--scrollspy-offset:220] md:[--scrollspy-offset:70] flex flex-col sm:flex-row sm:items-center sm:justify-end py-2 md:py-0 sm:pl-5">
          <a class="text-lg py-3 pl-px sm:px-3 text-white hover:text-blue-500 leading-6 hs-scrollspy-active:text-blue-600 dark:hs-scrollspy-active:text-blue-500 transition-colors duration-300" href="#home">Home</a>
          <a class="text-lg py-3 pl-px sm:px-3 text-white hover:text-blue-500 leading-6 hs-scrollspy-active:text-blue-600 dark:hs-scrollspy-active:text-blue-500 transition-colors duration-300" href="#works">Works</a>
          <a class="text-lg py-3 pl-px sm:px-3 text-white hover:text-blue-500 leading-6 hs-scrollspy-active:text-blue-600 dark:hs-scrollspy-active:text-blue-500 transition-colors duration-300" href="#techstack">Techstack</a>
          <a class="text-lg py-3 pl-px sm:px-3 text-white hover:text-blue-500 leading-6 hs-scrollspy-active:text-blue-600 dark:hs-scrollspy-active:text-blue-500 transition-colors duration-300" href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const isScrolled = ref(false);

const handleScroll = () => {
  if (window.scrollY > 0) {
    isScrolled.value = true;
  } else {
    isScrolled.value = true;
  }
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

</script>

<style scoped>
.bg-transparent {
  background: transparent;
}

.bg-glassmorphism {
background: rgba( 27, 37, 54, 0.7 );
box-shadow: 0 8px 32px 0 rgba( 31, 38, 135, 0.37 );
backdrop-filter: blur( 10.5px );
-webkit-backdrop-filter: blur( 10.5px );
border-radius: 10px;
}
</style>
