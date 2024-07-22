<template>
  <div class="custom-card h-full">
    <div>
      <slot name="image"></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GraphicCard',
};
</script>

<style scoped>
.custom-card {
  background: rgba(255, 255, 255, 0.9); /* Light mode background */
  backdrop-filter: blur(8px); /* Frosted glass effect */
  -webkit-backdrop-filter: blur(8px); /* Frosted glass effect */
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Light mode shadow */
}

.dark .custom-card {
  background: rgba(31, 41, 55, 0.7); /* Dark mode background */
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.5); /* Dark mode shadow */
}
</style>
