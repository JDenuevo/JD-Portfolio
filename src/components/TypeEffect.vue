<script setup>
import { ref } from 'vue';
import { useIntervalFn } from '@vueuse/core';

const texts = ['Jhemar Denuevo', 'Front-end Developer', 'Graphic Designer'];
const currentText = ref('');
const index = ref(0);
const charIndex = ref(0);
const typingSpeed = 100;
const pauseTime = 2000;
const isDeleting = ref(false);
const isTyping = ref(false);

const type = () => {
  if (isTyping.value) return; // Prevent multiple intervals from running simultaneously

  isTyping.value = true;

  if (isDeleting.value) {
    if (charIndex.value > 0) {
      charIndex.value--;
      currentText.value = texts[index.value].substring(0, charIndex.value);
    } else {
      isDeleting.value = false;
      index.value = (index.value + 1) % texts.length;
      setTimeout(() => {
        isTyping.value = false;
      }, typingSpeed); // Delay before starting to type next text
      return;
    }
  } else {
    if (charIndex.value < texts[index.value].length) {
      charIndex.value++;
      currentText.value = texts[index.value].substring(0, charIndex.value);
    } else {
      setTimeout(() => {
        isDeleting.value = true;
        isTyping.value = false; // Allow the cursor to blink
      }, pauseTime);
      return;
    }
  }

  setTimeout(() => {
    isTyping.value = false;
  }, typingSpeed);
};

// Use `useIntervalFn` to call the `type` function at regular intervals
useIntervalFn(type, typingSpeed);
</script>

<template>
  <span class="typing leading-tight">{{ currentText }}<span class="typed-cursor">|</span></span>
</template>

<style scoped>
.typing {
  display: inline-block;
  white-space: nowrap;
}
.typed-cursor {
  display: inline-block;
  font-size: 1.2em; /* Increase size */
  width: 4px;
  color: black;
  animation: blink 0.7s infinite;
}
.dark .typed-cursor {
  color: white; /* Adjust for dark mode */
}
@keyframes blink {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
</style>
