<template>
  <section id="works">
    <div class="max-w-[85rem] px-8 pt-5">
  
      <h3 class="text-5xl font-semibold text-center text-white">My Creative <span class="text-primary">Portfolio</span> Section</h3>
  
      <div class="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 gap-4 items-center pt-20">
  
        <BootstrapCard
          v-for="(project, index) in projects"
          :key="index"
        >
          <template #image>
            <img :src="project.image" class="w-fit rounded-lg">
          </template>
          <template #title>
            <h3 class="text-xl font-normal text-center text-white my-2">{{ project.title }}</h3>
          </template>
          <template #content>
            <ul class="text-slate-300 my-2 text-sm text-justify">
              <li v-for="(item, idx) in project.content" :key="idx">{{ item }}</li>
            </ul>
          </template>

          <template #demo>
            <router-link :to="project.demoLink" class="btn btn-primary mt-4 flex items-center justify-center px-4 py-2 rounded-lg text-white">
              Check out Demo
              <IconCornerDownRight class="size-5 ml-2 text-white" stroke-width="2" />
            </router-link>
          </template>
          <template #github>
            <router-link :to="project.githubLink" class="btn bg-gray-600 hover:bg-gray-500 mt-4 flex items-center justify-center px-4 py-2 rounded-lg text-white transition-colors duration-300">
              Github Repository
              <IconBrandGithub class="size-5 ml-2 text-white" stroke-width="2" />
            </router-link>
          </template>
          
        </BootstrapCard>
  
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import BootstrapCard from './BootstrapCard.vue';
import { IconCornerDownRight } from '@tabler/icons-vue';
import { IconBrandGithub } from '@tabler/icons-vue';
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
.custom-card {
  background: rgba(27, 37, 54, 0.7);
  backdrop-filter: blur(10.5px);
  -webkit-backdrop-filter: blur(10.5px);
  border-radius: 10px;
}
.custom-card:hover {
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
}
</style>
  