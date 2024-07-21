<template>
  <section class="w-full min-h-screen px-8 flex items-center justify-center relative overflow-hidden bg-gray-50 dark:bg-slate-900">
  
    <!-- Content -->
    <div class="relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div class="mx-auto max-w-4xl grid space-y-5 sm:space-y-10">
        <!-- Title -->
        <div class="text-center">
          <h1 class="text-3xl font-bold sm:text-5xl lg:text-4xl lg:leading-tight text-gray-800 dark:text-gray-200">
            I believe exceptional <span class="text-cyan-500">design</span> propels toward <span class="text-cyan-500">success.</span>
          </h1>
        </div>
        <!-- End Title -->
      </div>
    </div>
    <div>
      <img :src="mouseIcon" @Onclick="scrollToSection('#about')" class="cursor-pointer" alt="Scroll Icon">
    </div>
  </section>
</template>

<script setup>

import mouseIcon from '../../src/assets/logos/mouse-scroll.svg';

</script>

<style scoped>
@media (max-width: 640px) {
  h1 {
    font-size: 1.875rem; /* 3xl */
  }
}
@media (min-width: 640px) {
  h1 {
    font-size: 3rem; /* 5xl */
  }
}
@media (min-width: 1024px) {
  h1 {
    font-size: 4rem; /* 6xl */
    line-height: 1.25; /* lg:leading-tight */
  }
}

</style>
