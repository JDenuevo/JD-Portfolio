<script setup>

</script>

<template>
  <section class="w-full px-8 flex items-center justify-center min-h-screen">
    <div class="flex flex-row items-center w-full">

      <div class="w-full flex justify-center">  
        <img src="/src/assets/images/intro.png" alt="" class="w-max rounded-lg self-center">  
      </div>

      <div class="w-full max-w-3xl">

        <h1 class="font-semibold text-white text-4xl md:text-5xl">
          Hi! I'm<span class="gradient-text"> Jhemar Denuevo</span>
        </h1>
        <p class="font-normal text-white text-lg md:text-xl my-4">
          Front-end Developer / UI/UX / Graphic Designer
        </p>
        
        <div class="mt-5">
          <button type="button" class="bg-cyan-400 hover:bg-cyan-500 text-xs sm:text-base py-2 px-4 rounded-lg font-semibold transition-colors duration-500 text-gray-950 flex items-center">
            View Resume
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
