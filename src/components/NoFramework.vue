<template>
  <div class="w-full px-8">
    <div class="text-center py-5">
      <h1 class="font-bold sm:text-5xl lg:text-3xl lg:leading-tight text-gray-800 dark:text-gray-200">
        <span class="text-cyan-400">Native & Vanilla JS</span>
      </h1>
    </div>
    <div class="grid lg:grid-cols-3 sm:grid-cols-2 gap-4 items-center">
      <NoFrameworkCard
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

      </NoFrameworkCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import NoFrameworkCard from './NoFrameworkCard.vue';
import { IconEye, IconBrandGithub } from '@tabler/icons-vue';

const projects = ref([
  {
    image: new URL('@/assets/images/plantiq-web.png', import.meta.url).href,
    title: 'PlantIQ | Webpage',
    content: [
      'A marketing webpage dedicated to the Smart Indoor Plant Automatic Watering and Monitoring System. It provides information about the hardware, instructions, and a direct download link for the APK.',
    ],
    technologies: [
      new URL('@/assets/logos/icons8-html5.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-css.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-javascript.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-bootstrap.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-figma.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-git.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-cpanel.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-mysql.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-php-logo.svg', import.meta.url).href,
    ],
    demoLink: 'https://plantiq.info',
    githubLink: 'https://github.com/JDenuevo/PlantIQ.git',
  },
  {
    image: new URL('@/assets/images/plantiq-app.png', import.meta.url).href,
    title: 'PlantIQ | APK/Web View',
    content: [
      'A mobile application web view for the Smart Indoor Plant Automatic Watering and Monitoring System. Users can remotely track their plants’ status and download the APK directly from the application.',
    ],
    technologies: [
      new URL('@/assets/logos/icons8-html5.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-css.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-javascript.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-bootstrap.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-figma.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-git.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-cpanel.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-mysql.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-php-logo.svg', import.meta.url).href,
    ],
    demoLink: 'https://app.plantiq.info/index.php',
    githubLink: 'https://github.com/JDenuevo/PlantIQ.git',
  },
  {
    image: new URL('@/assets/images/waps-web.png', import.meta.url).href,
    title: 'Bergs PH | Web App Attendance Monitoring System with Face Recognition',
    content: [
      'A web and mobile application for attendance tracking with face recognition. It manages employee check-in and check-out times for payroll purposes.',
    ],
    technologies: [
      new URL('@/assets/logos/icons8-html5.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-css.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-javascript.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-bootstrap.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-cpanel.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-mysql.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-php-logo.svg', import.meta.url).href,
    ],

    githubLink: 'https://github.com/JDenuevo/Attendance-Face-Recognition.git',
  },
  {
    image: new URL('@/assets/images/bergs-ticketing-user-web.png', import.meta.url).href,
    title: 'Bergs PH | Ticketing Management System',
    content: [
      'A web application for ticketing management that tracks ticket statuses and includes a chat function for communication between admins and users.',
    ],
    technologies: [
      new URL('@/assets/logos/icons8-html5.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-css.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-javascript.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-bootstrap.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-cpanel.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-mysql.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-php-logo.svg', import.meta.url).href,
    ],
    demoLink: 'https://bergsph.com/ticketing/signing_in.php',
    githubLink: 'https://github.com/JDenuevo/BergsTicketing.git',
  },
  {
    image: new URL('@/assets/images/bergs-inventory-web.png', import.meta.url).href,
    title: 'Bergs PH | Inventory Management System',
    content: [
      'A web application for inventory management. It allows for easy tracking of company inventory, including logs and counts, with both admin and user functionalities.',
    ],
    technologies: [
      new URL('@/assets/logos/icons8-html5.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-css.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-javascript.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-bootstrap.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-cpanel.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-mysql.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-php-logo.svg', import.meta.url).href,
    ],
    demoLink: 'https://bergsph.com/ticketing/ims/pages/index.php',
    githubLink: 'https://github.com/JDenuevo/Inventory-Management-System.git',
  },
  {
    image: new URL('@/assets/images/srcms-web.png', import.meta.url).href,
    title: 'Service Record Computerized Management System',
    content: [
      'An automated and computerized service record management system for the HR department at the University of Caloocan City.',
    ],
    technologies: [
      new URL('@/assets/logos/icons8-html5.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-css.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-javascript.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-bootstrap.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-cpanel.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-mysql.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-php-logo.svg', import.meta.url).href,
    ],
    githubLink: 'https://github.com/JDenuevo/SRCMS.git',
  },
  {
    image: new URL('@/assets/images/cfsms-web.png', import.meta.url).href,
    title: 'CFSMS',
    content: [
      'A commissioned project featuring a single landing page I created.',
    ],
    technologies: [
      new URL('@/assets/logos/icons8-html5.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-css.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-javascript.svg', import.meta.url).href,
      new URL('@/assets/logos/icons8-bootstrap.svg', import.meta.url).href,
    ],
    githubLink: 'https://github.com/third-example',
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
