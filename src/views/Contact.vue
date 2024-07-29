<template>
  <div class="min-h-screen flex flex-col items-center px-4 bg-gray-50 dark:bg-slate-900">
    <h3 class="text-5xl font-semibold text-center text-gray-900 dark:text-gray-100 py-6">
      You can also <span class="text-cyan-400">Contact</span> me!
    </h3>

    <div class="container max-w-6xl mx-auto flex flex-col md:flex-row gap-8">

      <div class="flex-1 p-6">
        <img :src="imgContact" class="xs:hidden block" draggable="false">
      </div>

      <div class="flex-1 bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-lg">
        <form @submit.prevent="handleSubmit">
          <div class="grid grid-cols-2 gap-5">
            <div class="relative mb-4">
              <label for="fullname" class="sr-only">Full Name</label>
              <input
                type="text"
                id="fullname"
                v-model="form.name"
                class="py-3 px-4 block w-full border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-gray-200 dark:bg-gray-900 text-gray-900 dark:text-white"
                placeholder="Full Name"
                required
              />
            </div>
            <div class="relative mb-4">
              <label for="contact" class="sr-only">Contact Number</label>
              <input
                type="text"
                id="contact"
                v-model="form.contact"
                class="py-3 px-4 block w-full border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-gray-200 dark:bg-gray-900 text-gray-900 dark:text-white"
                placeholder="Contact Number"
                required
              />
            </div>
          </div>
          <div class="relative mb-4">
            <label for="email" class="sr-only">Email</label>
            <input
              type="email"
              id="email"
              v-model="form.email"
              class="py-3 px-4 block w-full border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-gray-200 dark:bg-gray-900 text-gray-900 dark:text-white"
              placeholder="Email"
              required
            />
          </div>

          <div class="mb-4">
            <label for="details" class="sr-only">Message</label>
            <textarea
              id="details"
              v-model="form.message"
              rows="4"
              class="py-3 px-4 block w-full border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-gray-200 dark:bg-gray-900 text-gray-900 dark:text-white focus:border-cyan-500 focus:ring-cyan-500"
              placeholder="Enter your message here"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            class="w-full py-3 px-4 text-sm font-semibold rounded-lg bg-cyan-400 text-white hover:bg-cyan-500 transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>

    </div>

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
