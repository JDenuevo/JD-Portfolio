<template>
  <div class="w-full px-8 py-4 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-slate-950 dark:to-slate-900">
    <h3 class="text-5xl font-semibold text-center text-gray-900 dark:text-white md:mt-20 ">
      Showcasing My <span class="text-cyan-400">Creative</span> Portfolio
    </h3>

    <div class="flex flex-wrap justify-around items-center md:justify-center mt-10">
      <button
        @click="filterWorks('all')"
        :class="activeCategory === 'all' ? 'bg-cyan-400 hover:bg-cyan-500 py-2 px-4 sm:py-1 sm:px-2 rounded-lg font-semibold transition-colors duration-500 text-gray-950 dark:text-gray-900' : 'bg-gray-500 hover:bg-cyan-400 hover:text-gray-950 dark:bg-gray-700 dark:hover:bg-cyan-400 dark:hover:text-gray-900 py-2 px-4 sm:py-1 sm:px-2 rounded-lg font-semibold transition-colors duration-500 text-white'"
        class="btn mx-2 my-1 sm:my-0"
      >
        All
      </button>
      <button
        @click="filterWorks('noframeworks')"
        :class="activeCategory === 'noframeworks' ? 'bg-cyan-400 hover:bg-cyan-500 py-2 px-4 sm:py-1 sm:px-2 rounded-lg font-semibold transition-colors duration-500 text-gray-950 dark:text-gray-900' : 'bg-gray-500 hover:bg-cyan-400 hover:text-gray-950 dark:bg-gray-700 dark:hover:bg-cyan-400 dark:hover:text-gray-900 py-2 px-4 sm:py-1 sm:px-2 rounded-lg font-semibold transition-colors duration-500 text-white'"
        class="btn mx-2 my-1 sm:my-0"
      >
        No Frameworks
      </button>
      <button
        @click="filterWorks('vuejs')"
        :class="activeCategory === 'vuejs' ? 'bg-cyan-400 hover:bg-cyan-500 py-2 px-4 sm:py-1 sm:px-2 rounded-lg font-semibold transition-colors duration-500 text-gray-950 dark:text-gray-900' : 'bg-gray-500 hover:bg-cyan-400 hover:text-gray-950 dark:bg-gray-700 dark:hover:bg-cyan-400 dark:hover:text-gray-900 py-2 px-4 sm:py-1 sm:px-2 rounded-lg font-semibold transition-colors duration-500 text-white'"
        class="btn mx-2 my-1 sm:my-0"
      >
        Vue JS
      </button>
      <!-- <button
        @click="filterWorks('graphic')"
        :class="activeCategory === 'graphic' ? 'bg-cyan-400 hover:bg-cyan-500 py-2 px-4 sm:py-1 sm:px-2 rounded-lg font-semibold transition-colors duration-500 text-gray-950 dark:text-gray-900' : 'bg-gray-500 hover:bg-cyan-400 hover:text-gray-950 dark:bg-gray-700 dark:hover:bg-cyan-400 dark:hover:text-gray-900 py-2 px-4 sm:py-1 sm:px-2 rounded-lg font-semibold transition-colors duration-500 text-white'"
        class="btn mx-2 my-1 sm:my-0"
      >
        Graphic Designs
      </button> -->
    </div>

    <div class="flex justify-center">
      <transition name="fade" mode="out-in">
        <div :key="activeCategory">
          <NoFramework v-if="activeCategory === 'all' || activeCategory === 'noframeworks'" />
          <VueJS v-if="activeCategory === 'all' || activeCategory === 'vuejs'" />
          <!-- <Graphic v-if="activeCategory === 'all' || activeCategory === 'graphic'" /> -->
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import NoFramework from '@/components/NoFramework.vue';
import VueJS from '@/components/Framework.vue';
// import Graphic from '@/components/Graphic.vue';

const activeCategory = ref('all');

const filterWorks = (category) => {
  activeCategory.value = category;
};
</script>

<style scoped>
.custom-card {
  background: rgba(27, 37, 54, 0.7);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  backdrop-filter: blur(10.5px);
  -webkit-backdrop-filter: blur(10.5px);
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease-in-out, transform 0.5s ease-in-out;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
