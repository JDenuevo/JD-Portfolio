<template>
  <div class="w-full h-screen flex items-center justify-center overflow-hidden">
    <iframe src="../../public/assets/pdf/Denuevo-Jhemar_Resume_2024.pdf" class="w-full h-full" frameborder="0"></iframe>
  </div>
</template>

<script>
export default {
  name: 'Resume',
  mounted() {
    document.title = "Jhemar Denuevo's Resume"; // Set the tab title
  }
}
</script>

<style scoped>
/* Add any additional styles if needed */
</style>
