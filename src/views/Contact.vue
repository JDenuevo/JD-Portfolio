<template>
  <div class="min-h-screen flex flex-col items-center px-4 bg-gray-50 dark:bg-slate-900">
    <h3 class="text-5xl font-semibold text-center text-gray-900 dark:text-gray-100 py-10">
      You can also <span class="text-cyan-400">Contact</span> me!
    </h3>

    <div class="container max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
      <!-- Contact Information Column -->
      <div class="flex-1 p-6 ">
        <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Contact Information</h4>
        <p class="text-lg text-gray-800 dark:text-gray-300 mb-2">Location: Manila, Philippines</p>
        <p class="text-lg text-gray-800 dark:text-gray-300 mb-2">Email: denuevojhemar.bsit@gmail.com</p>
        <p class="text-lg text-gray-800 dark:text-gray-300 mb-2">Contact Number: 0960-341-8427</p>
      </div>

      <!-- Contact Form Column -->
      <div class="flex-1 bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-lg">
        <form @submit="handleSubmit">
          <div class="relative mb-4">
            <label for="email" class="sr-only">Email</label>
            <input
              type="email"
              id="email"
              autocomplete="email"
              class="py-3 px-4 block w-full border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-gray-200 dark:bg-gray-900 text-gray-900 dark:text-white cursor-not-allowed"
              placeholder="Email"
              value="denuevojhemar.bsit@gmail.com"
              disabled
              title="You will send a message directly to this email."
            />
          </div>

          <div class="mb-4">
            <label for="details" class="sr-only">Details</label>
            <textarea
              id="details"
              name="details"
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
            Send message
          </button>
        </form>
      </div>
    </div>

    <div class="flex gap-8 mt-12 mb-6">
      <a href="https://facebook.com/yourprofile" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconBrandFacebook stroke-width="2" class="size-6" />
      </a>
      <a href="https://instagram.com/yourprofile" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconBrandInstagram stroke-width="2" class="size-6" />
      </a>
      <a href="https://telegram.me/yourprofile" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconBrandTelegram stroke-width="2" class="size-6" />
      </a>
      <a href="https://linkedin.com/in/yourprofile" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconBrandLinkedin stroke-width="2" class="size-6" />
      </a>
      <a href="mailto:youremail@example.com" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconMail stroke-width="2" class="size-6" />
      </a>
      <a href="https://github.com/yourprofile" target="_blank" class="text-gray-900 dark:text-gray-100 hover:text-cyan-400 transition-transform transform hover:scale-110">
        <IconBrandGithub stroke-width="2" class="size-6" />
      </a>
    </div>

    <p class="text-center text-gray-600 dark:text-gray-400 mb-11">
      Feel free to connect with me on any of these platforms or send me an email. Looking forward to hearing from you!
    </p>

    <footer class="w-full text-center text-gray-900 dark:text-gray-100 my-5 relative">
      <div class="container mx-auto">
        <p class="text-sm">Made by yours truly.</p>
        <p class="text-sm mt-1">Powered by</p>
        <div class="mt-2">
          <img :src="vueIcon" alt="Vue.js Icon" class="w-12 h-12 mx-auto animate-pulse">
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { IconBrandGithub, IconBrandFacebook, IconBrandInstagram, IconBrandTelegram, IconBrandLinkedin, IconMail } from '@tabler/icons-vue';
import vueIcon from '../../src/assets/logos/icons8-vue-js.svg';

const handleSubmit = (e) => {
  e.preventDefault();
  alert('Message sent!');
};
</script>

<style scoped>
h3 {
  color: #1a202c; /* Light mode text color */
}

.icon:hover {
  color: #38bdf8;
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
