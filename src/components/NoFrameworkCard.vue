<template>
  <div class="custom-card flex flex-col justify-center rounded-lg p-3 my-auto h-full relative group">
    <div class="relative">
      <!-- Buttons will appear on hover -->
      <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div class="flex space-x-2">
          <slot name="demo"></slot>
          <slot name="github"></slot>
        </div>
      </div>
      <!-- Image slot -->
      <slot name="image"></slot>
    </div>
    <!-- Title and content slots -->
    <div class="mt-4">
      <slot name="technologies" class="my-2"></slot>
      <slot name="title"></slot>
      <slot name="content"></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NoFrameworkCard',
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
