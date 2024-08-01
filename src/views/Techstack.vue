<template>
  <div class="w-full px-8 py-5 min-h-screen bg-gradient-to-b from-gray-100 to-gray-50 dark:from-slate-900 dark:to-slate-950">
    <h3 class="md:mt-20 text-5xl font-semibold text-center text-gray-900 dark:text-white pb-5">
      Techstack <span class="text-cyan-400 dark:text-cyan-300">&</span> Experience
    </h3>
    
    <div class="flex flex-col sm:flex-row justify-center w-full mx-auto">
      <!-- Skills section -->
      <div class="order-1 sm:order-none">
        <Skills />
      </div>
      
      <div class="hidden sm:block w-px bg-gray-700 dark:bg-white"></div>

      <!-- Experience section -->
      <div class="order-3 sm:order-none">
        <Experience/>
      </div>
    </div>
  </div>
</template>

<script setup>
import Skills from '../components/Skills.vue';
import Experience from '../components/Experience.vue';
</script>
