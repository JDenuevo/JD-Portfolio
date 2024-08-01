<script setup>

import handIcon from '@/assets/logos/waving-hand.svg';  // Adjusted path
import linkedinIcon from '@/assets/images/linkedin.png'; // Adjusted path
import githubIcon from '@/assets/images/github.png';     // Adjusted path
import facebookIcon from '@/assets/images/facebook.png'; // Adjusted path
import TypeEffect from '@/components/TypeEffect.vue';

</script>

<template>
<section class="w-full flex flex-col items-center bg-main">
  <div class="min-h-screen flex flex-col md:flex-row items-center justify-around w-full md:w-5/6">
    <div class="flex flex-col w-full md:w-1/2 text-center md:text-left my-2">
      <h1 class="font-semibold text-gray-900 dark:text-white text-3xl sm:text-4xl md:text-5xl flex items-center justify-center md:justify-start">
        Hi! 
        <img draggable="false" class="emoji size-10 mx-2 wave-animation" alt="👋" :src="handIcon" />
        I am
      </h1>

      <h2 class="gradient-text text-3xl sm:text-4xl md:text-5xl mt-2">
        <TypeEffect />
      </h2>

      <p class="sm:mx-3 font-normal text-gray-700 dark:text-gray-300 text-base sm:text-lg md:text-2xl my-4">
        Aspiring Front-end Developer based in Caloocan City, Metro Manila, Philippines.
      </p>

      <div class="flex flex-wrap justify-center md:justify-start space-x-4 items-center mt-5">
        <a
          href="https://drive.google.com/file/d/1f-qpl2-Wb5zzlaYg4WeBJb0DzVOwOiNF/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center bg-cyan-400 hover:bg-cyan-500 text-xs sm:text-base py-2 px-4 rounded-lg font-semibold transition-colors duration-500 text-gray-950 dark:text-gray-900"
        >
          View Resume
        </a>

        <a href="https://www.linkedin.com/in/jhemar-denuevo-05498627b/" class="social-icon">
          <img :src="linkedinIcon" alt="LinkedIn" class="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-cyan-500 transition-colors duration-300" />
        </a>
        <a href="https://github.com/JDenuevo" class="social-icon">
          <img :src="githubIcon" alt="GitHub" class="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-cyan-500 transition-colors duration-300" />
        </a>
        <a href="https://www.facebook.com/jhhmmr/" class="social-icon">
          <img :src="facebookIcon" alt="Facebook" class="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-cyan-500 transition-colors duration-300" />
        </a>
      </div>
    </div>

    <div class="relative w-full md:w-1/2 flex justify-center my-2">
      <div class="relative w-fit rounded-lg">
        <div class="absolute inset-0 border-transparent rounded-lg animate-border bg-gradient-to-br from-pink-400 via-purple-500 to-cyan-300"></div>
        <img src="@/assets/images/intro.png" draggable="false" alt="Intro Image" class="relative rounded-lg w-max object-cover" />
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
  background-image: linear-gradient(120deg, #FF6EC7, #6B3DE6, #18DCFA, #6B3DE6, #FF6EC7);
  background-size: 300% 100%;
  animation: gradient-animation 1s linear infinite;
}

@keyframes gradient-animation {
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}

.wave-animation {
  display: inline-block;
  animation: wave 2s infinite;
  transform-origin: 70% 70%;
}

@keyframes wave {
  0% { transform: rotate(0deg); }
  10% { transform: rotate(14deg); }
  20% { transform: rotate(-8deg); }
  30% { transform: rotate(14deg); }
  40% { transform: rotate(-4deg); }
  50% { transform: rotate(10deg); }
  60% { transform: rotate(0deg); }
  100% { transform: rotate(0deg); }
}

@keyframes borderAnimation {
  0% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
  25% { border-radius: 50% 50% 25% 25% / 25% 25% 50% 50%; }
  50% { border-radius: 70% 30% 30% 70% / 70% 70% 30% 30%; }
  75% { border-radius: 50% 50% 25% 25% / 25% 25% 50% 50%; }
  100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
}

.animate-border {
  animation: borderAnimation 10s infinite;
}

.social-icon img {
  transition: transform 0.3s, box-shadow 0.3s;
}

.social-icon:hover img {
  transform: scale(1.1);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

/* Background color and image layering */
.bg-main {
  background-color: #f9fafb;
  background-image: url('../src/assets/images/bg-main-light-800w.jpg'); /* Light mode background image */
  background-size: cover;
  background-position: center;
}

.dark .bg-main {
  background-color: #020617;
  background-image: url('../src/assets/images/bg-main-dark-800w.jpg'); /* Dark mode background image */
}

</style>

