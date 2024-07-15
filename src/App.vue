<script setup>
import Navigation from '@/components/Navigation.vue';
import Home from './views/Home.vue';
import Works from './views/Works.vue';
import Techstack from './views/Techstack.vue';
import Contact from './views/Contact.vue';

</script>

<template>
  <div class="bg-slate-950 w-auto">
    <Navigation/>
    <main id="content" class="bg-slate-950">
      <div id="scrollspy">
        <section id="home" class="max-h-full bg-gradient-to-b from-slate-950 to-slate-900">
          <Home/>
        </section>

        <section id="works" class="max-h-full bg-gradient-to-b from-slate-900 to-slate-950">
          <Works/>
        </section>

        <section id="techstack" class="max-h-full bg-gradient-to-b from-slate-950 to-slate-900">
          <Techstack/>
        </section>

        <section id="contact" class="max-h-full bg-gradient-to-b from-slate-900 to-slate-950">
          <Contact/>
        </section>
      </div>
    </main>
</div>
</template>


