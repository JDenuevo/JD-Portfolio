<script setup>
import Navigation from './components/Navigation.vue';
import Contact from './views/Contact.vue';
import Home from './views/Home.vue';
import Techstack from './views/Techstack.vue';
import Works from './views/Works.vue';
</script>

<template>
  <div class="bg-black">
    <header>
      <div>
        <Navigation />
      </div>
    </header>
    <Home/>
    <Works/>
    <Techstack/>
    <Contact/>
  </div>
</template>

