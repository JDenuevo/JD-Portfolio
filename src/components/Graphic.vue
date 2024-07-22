<template>
  <div class="w-full px-8">
    <div class="text-center py-5">
      <h1 class="font-bold sm:text-5xl lg:text-3xl lg:leading-tight text-gray-800 dark:text-gray-200">
        <span class="text-cyan-400">Graphic Designs</span>
      </h1>
    </div>
    <div class="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-3 gap-4 items-center">
      <a v-for="(project, index) in projects" :key="index" :href="project.image" data-fancybox="gallery">
        <GraphicCard>
          <template #image>
            <img :src="project.image" class="w-fit rounded-lg" alt="Graphic Design">
          </template>
        </GraphicCard>
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import GraphicCard from './GraphicCard.vue';

// Use the @ alias for image paths
const projects = ref([
  {
    image: new URL('@/assets/images/example.png', import.meta.url).href,
  },
  {
    image: new URL('@/assets/images/example.png', import.meta.url).href,
  },
  {
    image: new URL('@/assets/images/example.png', import.meta.url).href,
  },
]);

onMounted(() => {
  Fancybox.bind('[data-fancybox="gallery"]', {});
});
</script>

<style scoped>
/* Optional: Additional styles for better presentation */
</style>
