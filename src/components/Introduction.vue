<script setup>

</script>

<template>
<div class="grid gap-8 px-8">
  <div class="">
    <img src="/src/assets/images/intro.png" alt="" class="w-full object-cover rounded-lg self-center">
  </div>
  <div class="flex-grow w-full flex flex-col justify-center py-auto">
    <h1 class="font-semibold text-black text-5xl md:text-6xl">
      Hi! I'm<span class="gradient-text"> Jhemar Denuevo</span>
    </h1>
    <h1 class="font-semibold text-gray-500 text-3xl md:text-4xl">
      Front-end Developer
    </h1>
    <div class="max-w-4xl">
      <p class="mt-5 text-neutral-400 text-lg">
        It is a creative hub where imagination meets craftsmanship to transform ideas into tangible realities. At Preline Agency, we specialize in turning conceptual visions into concrete forms, whether it be through design, artistry, or technological innovation.
      </p>
    </div>
  </div>
</div>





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
