<template>
  <div class="custom-card flex flex-col justify-center rounded-lg p-4 my-auto h-full">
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
  name: 'BootstrapCard',
};
</script>

<style scoped>

</style>
