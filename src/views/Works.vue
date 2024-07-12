<template>
  <div>

    <h3 class="text-5xl font-semibold text-center text-white">My Creative <span class="text-primary">Portfolio</span> Section</h3>
  
    <div class="flex justify-around items-center md:justify-center mt-10">
      <button class="btn btn-primary mx-2">
        All
      </button>
      <button class="btn btn-primary mx-2">
        Native + Bootstrap
      </button>
      <button class="btn btn-primary mx-2">
        VueJS + Tailwind
      </button>
      <button class="btn btn-primary mx-2">
        Graphic Designs
      </button>
    </div>

    <Bootstrap />
    <Tailwind />
    <Graphic />
  </div>
</template>

<script setup>
import Bootstrap from '@/components/Bootstrap.vue';
import Tailwind from '@/components/Tailwind.vue';
import Graphic from '@/components/Graphic.vue';
</script>

<style scoped>
.custom-card{
background: rgba( 27, 37, 54, 0.7 );
box-shadow: 0 8px 32px 0 rgba( 31, 38, 135, 0.37 );
backdrop-filter: blur( 10.5px );
-webkit-backdrop-filter: blur( 10.5px );
border-radius: 10px;
border: 1px solid rgba( 255, 255, 255, 0.18 );
}
</style>