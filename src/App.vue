<script setup>
import Navigation from '@/components/Navigation.vue';
import Home from './views/Home.vue';
import About from './views/About.vue';
import Works from './views/Works.vue';
import Techstack from './views/Techstack.vue';
import Contact from './views/Contact.vue';

</script>

<template>
  <div class="bg-slate-950 w-full">
    <Navigation/>
    <main id="content" class="bg-slate-950">
      <div id="scrollspy">
        <section id="home" class="bg-gradient-to-b from-slate-950 to-slate-900">
          <Home/>
        </section>

        <section id="about" class="bg-gradient-to-b from-slate-900 to-slate-950">
          <About/>
        </section>

        <section id="works" class="bg-gradient-to-b from-slate-950 to-slate-900">
          <Works/>
        </section>

        <section id="techstack" class="bg-gradient-to-b from-slate-900 to-slate-950">
          <Techstack/>
        </section>

        <section id="contact" class="bg-gradient-to-b from-slate-950 to-slate-900">
          <Contact/>
        </section>
      </div>
    </main>
  </div>
</template>


