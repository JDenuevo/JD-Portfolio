<template>
  <div class="w-full px-8">
    <div class="text-center py-5">
      <h1 class="font-bold sm:text-5xl lg:text-3xl lg:leading-tight text-gray-800 dark:text-gray-200">
       <span class="text-cyan-300">Native and Vanilla JS</span>
      </h1>
    </div>
    <div class="grid lg:grid-cols-4 sm:grid-cols-2 gap-4 items-center">
      <NoFrameworkCard
        v-for="(project, index) in projects"
        :key="index"
      >
        <template #image>
          <img :src="project.image" class="w-fit rounded-lg">
        </template>

        <template #demo>
          <router-link :to="project.demoLink" class="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors duration-300">
            <IconEye class="size-5 text-white" stroke-width="2" />
          </router-link>
        </template>

        <template #github>
          <router-link :to="project.githubLink" class="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors duration-300">
            <IconBrandGithub class="size-5 text-white" stroke-width="2" />
          </router-link>
        </template>

        <template #title>
          <h3 class="text-xl font-normal text-center text-black dark:text-gray-100 my-2">{{ project.title }}</h3>
        </template>

        <template #content>
          <ul class="text-gray-800 dark:text-gray-300 my-2 text-sm text-justify">
            <li v-for="(item, idx) in project.content" :key="idx">{{ item }}</li>
          </ul>
        </template>

      </NoFrameworkCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import NoFrameworkCard from './NoFrameworkCard.vue';
import { IconEye , IconBrandGithub } from '@tabler/icons-vue';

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
  {
    image: '../src/assets/images/example.png',
    title: 'Fourth Project',
    content: [
      'Fourth project description',
    ],
    demoLink: '/third-demo', // Example demo link
    githubLink: 'https://github.com/third-example', // Example GitHub link
  },
]);
</script>

<style scoped>
/* No additional changes needed here unless you want to adjust the layout or styles further */
</style>
