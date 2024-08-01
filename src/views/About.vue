<template>
  <section class="w-full min-h-screen bg-gradient-to-b from-extra-light-gray to-gray-50 dark:from-dark-navy dark:to-slate-950 pt-5 flex flex-col items-center px-4">
    <div class="text-center pb-10">
      <h1 class="text-3xl font-bold sm:text-5xl lg:text-5xl lg:leading-tight text-gray-800 dark:text-gray-200">
        I believe exceptional <span class="text-cyan-500">design</span> propels toward <span class="text-cyan-500">success.</span>
      </h1>
    </div>
    <div class="md:mt-20 flex flex-col md:flex-row items-center justify-between w-full md:w-4/5">
      <!-- Left Column: Images -->
      <div class="flex flex-col md:w-1/2 items-center md:items-start my-auto py-5">
        <img src="/src/assets/images/aboutme.svg" alt="About Me" class="w-full max-w-xs md:max-w-md">
      </div>

      <!-- Right Column: Text -->
      <div class="flex flex-col md:w-1/2 text-center md:text-left my-auto py-5">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4 animate-float">
          <span class="text-cyan-400">About</span> Me
        </h2>
        
        <p class="font-normal text-gray-700 dark:text-gray-300 mb-4 text-justify">
          As a recent graduate in Information Technology, I have developed a strong foundation in various technical areas. Here’s a brief overview of my skills and experience:
        </p>

        <ul class="list-disc list-inside font-normal text-gray-700 dark:text-gray-300 mb-4 text-justify">
          <li class="font-bold flex items-center">
            Web Development
            <IconWorld stroke="2" class="ml-2 w-6 h-6" />
          </li>
          <ul class="list-disc list-inside ml-6">
            <li class="flex items-center">
              <IconPoint stroke="2" class="w-4 h-4 mr-2" />
              Proficient in vanilla JavaScript, Tailwind CSS, Vue.js, and Bootstrap.
            </li>
            <li class="flex items-center">
              <IconPoint stroke="2" class="w-4 h-4 mr-2" />
              Experience in front-end web and mobile application development.
            </li>
            <li class="flex items-center">
              <IconPoint stroke="2" class="w-4 h-4 mr-2" />
              Basic knowledge of back-end development with PHP and MySQL.
            </li>
          </ul>

          <li class="font-bold flex items-center mt-4">
            Hardware
            <IconDevicesPc stroke="2" class="ml-2 w-6 h-6" />
          </li>
          <ul class="list-disc list-inside ml-6">
            <li class="flex items-center">
              <IconPoint stroke="2" class="w-4 h-4 mr-2" />
              Skilled in troubleshooting software and hardware issues.
            </li>
            <li class="flex items-center">
              <IconPoint stroke="2" class="w-4 h-4 mr-2" />
              Experience in installing various software applications.
            </li>
          </ul>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { IconPoint, IconDevicesPc, IconWorld } from '@tabler/icons-vue';
</script>

<style scoped>
/* Adjust icon size if necessary */
</style>
