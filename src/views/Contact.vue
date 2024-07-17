<template>
  <div class="py-5 min-h-screen">

    <h3 class="text-5xl font-semibold text-center text-white">You can also <span class="text-cyan-400">Contact</span> me!</h3>
  
    <IconBrandFacebook stroke={2} class="size-5"/>
    <IconBrandInstagram stroke={2} class="size-5"/>
    <IconBrandTelegram stroke={2} class="size-5"/>
    <IconBrandLinkedin stroke={2} class="size-5"/>
    <IconMail stroke={2} class="size-5"/>
    <IconBrandGithub class="size-5 ml-2 text-white" stroke-width="2" />
    
  </div>
</template>

<script setup>
import { IconBrandGithub, IconBrandFacebook, IconBrandInstagram, IconBrandTelegram, IconBrandLinkedin, IconMail } from '@tabler/icons-vue';
</script>

<style scoped>

</style>