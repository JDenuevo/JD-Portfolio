<script setup>
import { IconFileDescription } from '@tabler/icons-vue';
</script>

<template>

<section class="max-w-[85rem] w-full flex py-24">
  
  <div class="grid gap-5 px-8 md:grid-cols-2 md:items-center">

    <div class="w-full flex justify-center">  
      <img src="/src/assets/images/intro.png" alt="" class="w-max rounded-lg self-center">  
    </div>

    <div class="w-full">
      <h1 class="font-semibold text-white text-4xl md:text-5xl">
        Hi! I'm<span class="gradient-text"> Jhemar Denuevo</span>
      </h1>
      <h1 class="font-semibold text-white text-2xl md:text-1xl my-4">
        Front-end Developer / UI/UX / Graphic Designer
      </h1>
      <div class="">
        <p class="text-neutral-300 text-lg text-justify">
          An aspiring Front-end Developer. When it comes to designing and creating web and mobile applications, I have a creative imagination and a keen eye for aesthetics. My skills in color combinations can make applications more appealing to clients and users. It makes me happy when someone appreciates my designs, as it motivates me to improve and learn new things by collaborating with colleagues. I hope you will consider my application for the role I am seeking. Thank you very much!
        </p>
      </div>
      <div class="flex items-center mt-5">
        <button type="button" class="bg-cyan-400 hover:bg-cyan-500 py-2 px-4 rounded-lg font-semibold transition-colors duration-500 text-gray-950 flex items-center">
          View Resume
          <IconFileDescription class="ml-2 size-5" stroke-width="2" />
        </button>
      </div>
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
  animation: gradient-animation 1s linear infinite; /* Reduced animation duration to 4s */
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
