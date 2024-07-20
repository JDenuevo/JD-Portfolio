<template>
  <div class="custom-card flex flex-col justify-center rounded-lg p-4 my-auto h-full bg-white dark:bg-gray-800 shadow-lg dark:shadow-gray-900">
    <div>
      <slot name="image"></slot>
    </div>
    <div>
      <slot name="title"></slot>
      <slot name="content"></slot>
    </div>
    <div class="flex justify-between">
      <slot name="demo"></slot>
      <slot name="github"></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TailwindCard',
};
</script>

<style scoped>
.custom-card {
  /* Add light and dark mode styling here */
  background: rgba(255, 255, 255, 0.9); /* Light mode background */
  backdrop-filter: blur(8px); /* Optional for a frosted glass effect */
  -webkit-backdrop-filter: blur(8px); /* Optional for a frosted glass effect */
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Light mode shadow */
}

.dark .custom-card {
  background: rgba(31, 41, 55, 0.7); /* Dark mode background */
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.5); /* Dark mode shadow */
}
</style>
