<template>
  <div @mouseover="showTooltip = true" @mouseleave="showTooltip = false" 
       class="hs-tooltip-toggle flex p-1 flex-col justify-center items-center border-2 border-gray-300 rounded-lg hover:border-cyan-500 transition-all duration-300 transform hover:scale-110 relative">
    
    <!-- Dynamic icon passed as prop -->
    <slot name="icon">
      <!-- Default icon if no icon prop is passed -->
      <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 48 48">
        <path fill="#E65100" d="M41,5H7l3,34l14,4l14-4L41,5L41,5z"></path>
      </svg>
    </slot>

    <!-- Dynamic tooltip content passed as prop -->
    <span class="hs-tooltip-content h-auto max-w-sm text-center opacity-0 absolute -top-full left-1/2 transform -translate-x-1/2 py-2 px-4 text-sm font-medium rounded shadow-sm transition-opacity duration-300 z-10"
          :class="{ 'invisible opacity-0': !showTooltip, 'visible opacity-100': showTooltip, 'bg-gray-200 text-gray-900 dark:bg-slate-700 dark:text-gray-200': true }">
      <slot name="tooltip-text">Tooltip on top</slot>
      
      <!-- Adjust margin of arrow here -->
      <svg class="absolute top-full left-1/2 transform -translate-y-1 -translate-x-1/2 text-gray-200 rotate-180 dark:text-slate-700" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 0L20 20H0z"/>
      </svg>
    </span>
  </div>
</template>


<script>
export default {
  name: 'Tooltip',
  data() {
    return {
      showTooltip: false
    };
  }
};
</script>

<style scoped>
/* Add scoped styles here */
</style>
