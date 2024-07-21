<script setup>
import handIcon from '../../src/assets/logos/waving-hand.svg'
</script>

<template>
  <section class="w-full flex items-center justify-center min-h-screen bg-gray-50 dark:bg-slate-900">
    <div class="flex flex-row items-center">

      <div class="">

        <h1 class="font-semibold text-gray-900 dark:text-white text-4xl md:text-5xl">
          Hi! I'm <img draggable="false" class="emoji size-10" alt="👋" :src="handIcon"><span class="gradient-text"> Jhemar Denuevo</span>
        </h1>
        <p class="font-normal text-gray-700 dark:text-gray-300 text-lg md:text-xl my-4">
          
        </p>
        
        <!-- Optional description -->
        <!--
        <div>
          <p class="text-gray-600 dark:text-gray-400 text-sm text-justify">
            An aspiring Front-end Developer. When it comes to designing and creating web and mobile applications, I have a creative imagination and a keen eye for aesthetics. My skills in color combinations can make applications more appealing to clients and users. It makes me happy when someone appreciates my designs, as it motivates me to improve and learn new things by collaborating with colleagues. I hope you will consider my application for the role I am seeking. Thank you very much!
          </p>
        </div>
        -->
        
        <div class="mt-5">
          <button type="button" class="bg-cyan-400 hover:bg-cyan-500 text-xs sm:text-base py-2 px-4 rounded-lg font-semibold transition-colors duration-500 text-gray-950 dark:text-gray-900 flex items-center">
            View Resume
          </button>
        </div>
        
      </div>
      <div class="w-full flex justify-center">  
        <img src="/src/assets/images/intro.png" alt="Intro Image" class="w-max rounded-lg self-center">  
      </div>

    </div>
  </section>
</template>

<style scoped>
.gradient-text {
  font-weight: bold;
  color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
  background-image: linear-gradient(120deg, #FF6EC7, #6B3DE6, #18DCFA, #6B3DE6, #FF6EC7); /* Vaporwave retro colors */
  background-size: 300% 100%; /* Adjusted to 300% for faster transition */
  animation: gradient-animation 1s linear infinite; /* Adjusted animation duration */
}

@keyframes gradient-animation {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 100% 50%;
  }
}
</style>
