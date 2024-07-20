<template>
  <div class="max-w-[85rem] px-8">
    <div class="grid lg:grid-cols-3 sm:grid-cols-2 gap-4 items-center pt-10">
      <BootstrapCard
        v-for="(project, index) in projects"
        :key="index"
      >
        <template #image>
          <img :src="project.image" class="w-fit rounded-lg">
        </template>
        <template #title>
          <h3 class="text-xl font-normal text-center text-black dark:text-gray-100 my-2">{{ project.title }}</h3>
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
      </BootstrapCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import BootstrapCard from './BootstrapCard.vue';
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
/* No additional changes needed here unless you want to adjust the layout or styles further */
</style>
