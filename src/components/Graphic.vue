<template>
  <div class="w-full px-8">
    <div class="text-center py-5">
      <h1 class="font-bold sm:text-5xl lg:text-3xl lg:leading-tight text-gray-800 dark:text-gray-200">
       <span class="text-cyan-400">Graphic Designs</span>
      </h1>
    </div>
    <div class="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-3 gap-4 items-center">
      <GraphicCard
        v-for="(project, index) in projects"
        :key="index"
      >
        <template #image>
          <img :src="project.image" class="w-fit rounded-lg">
        </template>
        
      </GraphicCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import GraphicCard from './GraphicCard.vue';

const projects = ref([
  {
    image: '../../src/assets/images/example.png',
  },
  {
    image: '../../src/assets/images/example.png',
  },
  {
    image: '../../src/assets/images/example.png',
  },
  {
    image: '../../src/assets/images/example.png',
  },
  {
    image: '../../src/assets/images/example.png',
  },
  {
    image: '../../src/assets/images/example.png',
  },
]);
</script>

<style scoped>
/* No additional changes needed here unless you want to adjust the layout or styles further */
</style>
