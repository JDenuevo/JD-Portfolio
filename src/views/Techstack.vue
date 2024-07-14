<template>

  <h3 class="text-5xl font-semibold text-center text-white py-10">Techstack <span class="text-cyan-400">&</span> Experience</h3>
  
  <div class="max-w-[85rem] flex justify-center w-full mx-auto">
    <Skills />
    <div class="h-96 hidden md:block w-px bg-gray-300"></div> <!-- Vertical line -->
    <Experience/>
  </div>

</template>

<script setup>
import Skills from '../components/Skills.vue';
import Experience from '../components/Experience.vue';

</script>
