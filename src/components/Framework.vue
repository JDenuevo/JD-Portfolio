<template>
  <div class="w-full px-8">
    <div class="text-center py-5">
      <h1 class="font-bold sm:text-5xl lg:text-3xl lg:leading-tight text-gray-800 dark:text-gray-200">
       <span class="text-cyan-400">Vue 3 JS</span>
      </h1>
    </div>
    <div class="grid lg:grid-cols-3 sm:grid-cols-2 gap-4 items-center">
      <FrameworkCard
        v-for="(project, index) in projects"
        :key="index"
      >
        <template #image>
          <div class="w-full h-48">
            <img :src="project.image" class="inset-0 w-full h-full object-cover rounded-lg">
          </div>
        </template>

        <template #technologies>
          <div class="w-full flex justify-center space-x-2">
            <div v-for="(item, idx) in project.technologies" :key="idx">
              <img :src="item" class="w-6 h-6 hover:scale-110 transition-all duration-300" draggable="false" alt="Technology icon">
            </div>
          </div>
        </template>

        <template #demo>
          <template v-if="project.demoLink">
            <a :href="project.demoLink" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors duration-300">
              <IconEye class="size-5 text-white" stroke-width="2" />
            </a>
          </template>
        </template>

        <template #github>
          <template v-if="project.githubLink">
            <a :href="project.githubLink" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors duration-300">
              <IconBrandGithub class="size-5 text-white" stroke-width="2" />
            </a>
          </template>
        </template>

        <template #title>
          <h3 class="text-md font-semibold text-center text-black dark:text-gray-100 mb-2">{{ project.title }}</h3>
        </template>

        <template #content>
          <ul class="text-gray-800 dark:text-gray-300 my-2 text-sm text-justify">
            <li v-for="(item, idx) in project.content" :key="idx">{{ item }}</li>
          </ul>
        </template>

      </FrameworkCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import FrameworkCard from './FrameworkCard.vue';
import { IconEye, IconBrandGithub } from '@tabler/icons-vue';

const projects = ref([
  {
    image: new URL('@/assets/images/portfolio-vue.png', import.meta.url).href,
    title: 'Personal Portfolio',
    content: [
      'My Single Page Application Personal Portfolio using Vue3 JS and Vite',
    ],
    technologies: [
      new URL('@/assets/logos/icons8-vue-js.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-vite-logo.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-html5.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-css.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-javascript.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-tailwind-css.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-git.svg', import.meta.url).href,
      // new URL('@/assets/logos/icons8-php-logo.svg', import.meta.url).href,
    ],
    demoLink: 'https://jd-portfolio-eight.vercel.app/',
    githubLink: 'https://github.com/JDenuevo',
  },
]);
</script>

<style scoped>
/* Ensure the custom-card matches Tailwind's light and dark mode designs */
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
