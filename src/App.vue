<script setup>
import Home from './views/Home.vue';
import Works from './views/Works.vue';
import Techstack from './views/Techstack.vue';
import Contact from './views/Contact.vue';
</script>

<template>
  <div class="bg-slate-900">

    <section id="home" class="max-h-full">
      <Home/>
    </section>

    <!-- <section id="about" class="max-h-full">
      <About/>
    </section> -->
  
    <section id="works" class="max-h-full">
      <Works/>
    </section>

    <section id="techstack" class="max-h-full">
      <Techstack/>
    </section>

    <!-- <section id="testimonials" class="max-h-full">
      <Testimonials/>
    </section> -->

    <section id="contact" class="max-h-full">
      <Contact/>
    </section>

  </div>
</template>

