<template>

<header class="flex flex-wrap md:justify-start md:flex-nowrap z-50 w-full text-sm">
  <nav class="my-6 relative max-w-[85rem] w-full bg-white border border-gray-200 rounded-[36px] mx-5 py-3 px-4 md:flex md:items-center md:justify-between md:py-0 md:px-6 lg:px-8 xl:mx-8 dark:bg-neutral-800 dark:border-neutral-700" aria-label="Global">
    <div class="flex items-center justify-between">
      <a class="flex-none text-xl font-semibold my-4 dark:text-white" href="#" aria-label="Brand">
        <img :src="$jdlogo" width="80px" alt="Jhemar's Logo" />
      </a>
      <div class="md:hidden">
        <button type="button" class="hs-collapse-toggle size-8 flex justify-center items-center text-sm font-semibold rounded-full border border-gray-200 text-gray-800 hover:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-white dark:border-neutral-700 dark:hover:bg-neutral-700" data-hs-collapse="#navbar-collapse-with-animation" aria-controls="navbar-collapse-with-animation" aria-label="Toggle navigation">
          <svg class="hs-collapse-open:hidden flex-shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
          <svg class="hs-collapse-open:block hidden flex-shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
    </div>
    <div id="navbar-collapse-with-animation" class="hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow md:block">
      <div class="flex flex-col md:flex-row md:items-center md:justify-end py-2 md:py-0 md:ps-7">
        <RouterLink to="/" class="py-3 ps-px sm:px-3 font-semibold text-lg text-blue-600 dark:text-blue-500 ease-in-out duration-300">Home</RouterLink>
        <RouterLink to="/works" class="py-3 ps-px sm:px-3 font-semibold text-lg text-gray-500 hover:text-gray-400 dark:text-neutral-400 dark:hover:text-neutral-500 ease-in-out duration-300">Works</RouterLink>
        <RouterLink to="/techstack" class="py-3 ps-px sm:px-3 font-semibold text-lg text-gray-500 hover:text-gray-400 dark:text-neutral-400 dark:hover:text-neutral-500 ease-in-out duration-300">Techstack</RouterLink>
        <RouterLink to="/contact" class="py-3 ps-px sm:px-3 font-semibold text-lg text-gray-500 hover:text-gray-400 dark:text-neutral-400 dark:hover:text-neutral-500 ease-in-out duration-300">Contact</RouterLink>
      </div>
    </div>
  </nav>
</header>

<RouterView />
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'

</script>

<style scoped>

</style>