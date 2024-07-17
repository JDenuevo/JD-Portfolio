<template>
  <div class="py-5 min-h-screen">
    <h3 class="text-5xl font-semibold text-center text-white pb-5">Techstack <span class="text-cyan-400">&</span> Experience</h3>
    
    <div class="flex flex-col sm:flex-row justify-center w-full mx-auto">
      <!-- Skills section -->
      <div class="order-1 sm:order-none">
        <Skills />
      </div>
      
      <!-- Vertical line (hidden on extra small to small screens, visible on medium to extra large screens) -->
      <div class="hidden sm:block w-px bg-gray-300"></div>
      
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
