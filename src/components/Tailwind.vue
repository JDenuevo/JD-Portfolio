<template>
  <div class="w-full px-8">
    <div class="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 gap-4 items-center pt-10">
      <TailwindCard
        v-for="(project, index) in projects"
        :key="index"
      >
        <template #image>
          <img :src="project.image" class="w-fit rounded-lg">
        </template>
        <template #title>
          <h3 class="text-xl font-normal text-center text-gray-900 dark:text-gray-100 my-2">{{ project.title }}</h3>
        </template>
        <template #content>
          <ul class="text-gray-800 dark:text-gray-300 my-2 text-sm text-justify">
            <li v-for="(item, idx) in project.content" :key="idx">{{ item }}</li>
          </ul>
        </template>
        <template #demo>
          <router-link :to="project.demoLink" class="btn xs:text-xs mx-1 bg-gray-800 dark:bg-gray-950 hover:bg-gray-700 dark:hover:bg-gray-900 mt-4 flex items-center justify-center px-4 py-2 rounded-lg text-white transition-colors duration-300">
            Check out Demo
            <IconCornerDownRight class="size-5 ml-2 text-white" stroke-width="2" />
          </router-link>
        </template>
        <template #github>
          <router-link :to="project.githubLink" class="btn xs:text-xs mx-1 bg-gray-600 dark:bg-gray-700 hover:bg-gray-500 dark:hover:bg-gray-600 mt-4 flex items-center justify-center px-4 py-2 rounded-lg text-white transition-colors duration-300">
            Github Repository
            <IconBrandGithub class="size-5 ml-2 text-white" stroke-width="2" />
          </router-link>
        </template>
      </TailwindCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import TailwindCard from './TailwindCard.vue';
import { IconCornerDownRight, IconBrandGithub } from '@tabler/icons-vue';

const projects = ref([
  {
    image: '../src/assets/images/example.png',
    title: 'PlantIQ',
    content: [
      'A Web & App application for automatic watering plants',
    ],
    demoLink: '/demo', // Example demo link
    githubLink: 'https://github.com/example', // Example GitHub link
  },
  {
    image: '../src/assets/images/example.png',
    title: 'Another Project',
    content: [
      'Another project description',
    ],
    demoLink: '/another-demo', // Example demo link
    githubLink: 'https://github.com/another-example', // Example GitHub link
  },
  {
    image: '../src/assets/images/example.png',
    title: 'Third Project',
    content: [
      'Third project description',
    ],
    demoLink: '/third-demo', // Example demo link
    githubLink: 'https://github.com/third-example', // Example GitHub link
  },
]);
</script>

<style scoped>
/* Ensuring the custom-card matches Tailwind's light and dark mode designs */
.custom-card {
  background: rgba(255, 255, 255, 0.9); /* Light mode background */
  backdrop-filter: blur(8px); /* Frosted glass effect */
  -webkit-backdrop-filter: blur(8px); /* Frosted glass effect */
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Light mode shadow */
}

.dark .custom-card {
  background: rgba(31, 41, 55, 0.7); /* Dark mode background */
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.5); /* Dark mode shadow */
}
</style>
