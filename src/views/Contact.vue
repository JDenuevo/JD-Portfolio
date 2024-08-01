<template>
  <div class="min-h-screen flex flex-col items-center px-4 bg-gray-50 dark:bg-slate-900">
    <h3 class="text-5xl font-semibold text-center text-gray-900 dark:text-gray-100 py-6">
      You can also <span class="text-cyan-400">Contact</span> me!
    </h3>

    <div class="flex gap-8 mt-12 mb-6">
      <a href="https://www.facebook.com/jhhmmr/" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 dark:hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconBrandFacebook stroke-width="2" class="size-6" />
      </a>
      <a href="https://www.instagram.com/gmaryall/" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 dark:hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconBrandInstagram stroke-width="2" class="size-6" />
      </a>
      <a href="https://telegram.me/yourprofile" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 dark:hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconBrandTelegram stroke-width="2" class="size-6" />
      </a>
      <a href="https://www.linkedin.com/in/jhemar-denuevo-05498627b/" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 dark:hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconBrandLinkedin stroke-width="2" class="size-6" />
      </a>
      <a href="mailto:denuevojhemar.bsit@gmail.com" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 dark:hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconMail stroke-width="2" class="size-6" />
      </a>
      <a href="https://github.com/JDenuevo" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 dark:hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconBrandGithub stroke-width="2" class="size-6" />
      </a>
    </div>

    <p class="text-center text-gray-600 dark:text-gray-400 mb-11">
      Feel free to connect with me on any of these platforms or send me an email. Looking forward to hearing from you!
    </p>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

import { IconBrandGithub, IconBrandFacebook, IconBrandInstagram, IconBrandTelegram, IconBrandLinkedin, IconMail } from '@tabler/icons-vue';
import imgContact from '../../src/assets/images/contact.svg';

const form = ref({
  name: '',
  email: '',
  contact: '',
  message: ''
});

const handleSubmit = async () => {
  try {
    await axios.post('https://jd-portfolio-eight.vercel.app/submit', form.value);
    alert('Message sent successfully!');
    form.value = { name: '', email: '', contact: '', message: '' };
  } catch (error) {
    alert('Error sending message: ' + error.message);
  }
};

</script>

<style scoped>
h3 {
  color: #1a202c; /* Light mode text color */
}

.icon {
  transition: transform 0.3s ease;
}

footer img {
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}
</style>
