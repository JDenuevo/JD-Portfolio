<template>
  <div class="min-h-screen flex flex-col items-center px-4 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-slate-950 dark:to-slate-900">
    <h3 class="text-5xl font-semibold text-center text-gray-900 dark:text-white mb-8 md:mt-20 ">
      Get in <span class="text-cyan-400">Touch</span> with Me!
    </h3>

    <div class="w-full max-w-4xl bg-gray-50 dark:bg-gray-900 rounded-lg shadow-lg p-8 flex flex-col gap-8">
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div class="flex gap-4">
          <div class="flex-1 relative">
            <label for="subject" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
            <input
              type="text"
              id="subject"
              v-model="form.subject"
              class="mt-1 py-3 px-4 block w-full border border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-gray-200 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="Enter the subject of your message"
              required
            />
            <span v-if="errors.subject" class="text-red-500 text-sm">{{ errors.subject }}</span>
          </div>

          <div class="flex-1 relative">
            <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
            <input
              type="email"
              id="email"
              v-model="form.email"
              class="mt-1 py-3 px-4 block w-full border border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-gray-200 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="Enter your email"
              required
            />
            <span v-if="errors.email" class="text-red-500 text-sm">{{ errors.email }}</span>
          </div>
        </div>
        
        <div class="relative">
          <label for="details" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
          <textarea
            id="details"
            v-model="form.message"
            rows="4"
            class="mt-1 py-3 px-4 block w-full border border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-gray-200 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            placeholder="Enter your message here"
            required
          ></textarea>
          <span v-if="errors.message" class="text-red-500 text-sm">{{ errors.message }}</span>
        </div>

        <button
          type="submit"
          :disabled="submitting"
          class="w-full py-3 px-4 text-sm font-semibold rounded-lg bg-cyan-400 text-white hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors disabled:opacity-50"
        >
          <span v-if="submitting">Sending...</span>
          <span v-else>Send Message</span>
        </button>
        <p v-if="succeeded" class="text-green-600 dark:text-green-400 text-center">Message sent successfully!</p>
      </form>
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
import { IconBrandGithub, IconBrandFacebook, IconBrandInstagram, IconBrandTelegram, IconBrandLinkedin, IconMail } from '@tabler/icons-vue';
import { reactive, ref } from 'vue';

const form = reactive({
  email: '',
  subject: '',
  message: ''
});

const submitting = ref(false);
const succeeded = ref(false);
const errors = reactive({
  email: '',
  subject: '',
  message: ''
});

const handleSubmit = async () => {
  submitting.value = true;
  succeeded.value = false;
  errors.email = '';
  errors.subject = '';
  errors.message = '';

  try {
    const response = await fetch('https://formspree.io/f/manwojbp', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: form.email,
        subject: form.subject,
        message: form.message
      })
    });

    const data = await response.json();

    if (response.ok) {
      succeeded.value = true;
      form.email = '';
      form.subject = '';
      form.message = '';
    } else {
      if (data.errors) {
        data.errors.forEach(error => {
          if (error.field === 'email') {
            errors.email = error.message;
          }
          if (error.field === 'subject') {
            errors.subject = error.message;
          }
          if (error.field === 'message') {
            errors.message = error.message;
          }
        });
      }
    }
  } catch (error) {
    console.error('Submission error', error);
  }

  submitting.value = false;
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
