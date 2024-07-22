<template>
  <div class="grid grid-cols-4 sm:grid-cols-3 md:grid-cols-4 gap-2 px-5 py-5 bg-gray-50 dark:bg-slate-900">
    <!-- Example of dynamic Tooltip components in a grid layout -->
    <div v-for="(skill, index) in skillIcons" :key="index" class="flex justify-center items-center">
      <Tooltip>
        <!-- Slot for the icon (using the SVG file) -->
        <template v-slot:icon>
          <img :src="skill.icon" alt="Skill Icon" width="100" height="100">
        </template>
        
        <!-- Slot for the tooltip text (can be dynamic) -->
        <template v-slot:tooltip-text>
          <span class="text-gray-900 dark:text-gray-200">{{ skill.tooltip }}</span>
        </template>
      </Tooltip>
    </div>
  </div>
</template>

<script setup>
import Tooltip from '@/components/Tooltip.vue';

// Importing Icons
import html5Icon from '@/assets/logos/icons8-html5.svg';
import cssIcon from '@/assets/logos/icons8-css.svg';
import jsIcon from '@/assets/logos/icons8-javascript.svg';
import vueIcon from '@/assets/logos/icons8-vue-js.svg';
import tailwindIcon from '@/assets/logos/icons8-tailwind-css.svg';
import bootstrapIcon from '@/assets/logos/icons8-bootstrap.svg';
import githubIcon from '@/assets/logos/icons8-github.svg';
import gitIcon from '@/assets/logos/icons8-git.svg';
import figmaIcon from '@/assets/logos/icons8-figma.svg';
import photoshopIcon from '@/assets/logos/icons8-photoshop.svg';
import canvaIcon from '@/assets/logos/icons8-canva.svg';
import flashIcon from '@/assets/logos/icons8-adobe-flash.svg';
import vscodeIcon from '@/assets/logos/icons8-vscode.svg';
import cpanelIcon from '@/assets/logos/icons8-cpanel.svg';
import mysqlIcon from '@/assets/logos/icons8-mysql.svg';
import npmIcon from '@/assets/logos/icons8-npm.svg';
import androidIcon from '@/assets/logos/icons8-android-studio.svg';
import phpIcon from '@/assets/logos/icons8-php-logo.svg';
import viteIcon from '@/assets/logos/icons8-vite-logo.svg';

const skillIcons = [
  { icon: html5Icon, tooltip: "Proficient in HTML5 usage." },
  { icon: cssIcon, tooltip: "Skilled in CSS styling." },
  { icon: jsIcon, tooltip: "Knowledgeable in JavaScript for interactive and engaging websites." },
  { icon: vueIcon, tooltip: "Experienced with Vue3 JS in MVC/SPAs/Routing." },
  { icon: bootstrapIcon, tooltip: "Familiar with Bootstrap for responsive web development." },
  { icon: tailwindIcon, tooltip: "Knowledgeable in Tailwind CSS utility features." },
  { icon: githubIcon, tooltip: "Experienced with GitHub for version control and collaboration." },
  { icon: gitIcon, tooltip: "Proficient in Git using the CLI interface." },
  { icon: figmaIcon, tooltip: "Skilled in Figma for UI/UX design and wireframing." },
  { icon: canvaIcon, tooltip: "Proficient in Canva for presentations and designs." },
  { icon: photoshopIcon, tooltip: "Experienced in basic Photoshop editing." },
  { icon: flashIcon, tooltip: "Proficient in Adobe Flash for animations." },
  { icon: vscodeIcon, tooltip: "Skilled in Visual Studio Code, utilizing its extensions." },
  { icon: androidIcon, tooltip: "Familiar with Android development and XML files." },
  { icon: cpanelIcon, tooltip: "Experienced with cPanel for web hosting environments." },
  { icon: mysqlIcon, tooltip: "Knowledgeable in MySQL database management." },
  { icon: phpIcon, tooltip: "Basic understanding of PHP fundamentals." },
  { icon: npmIcon, tooltip: "Familiar with npm for package management." },
  { icon: viteIcon, tooltip: "Knowledgeable in Vite along with VueJS" },
];
</script>

<style scoped>
/* Optional: Additional styles for better presentation */
.grid > div {
  transition: background-color 0.3s ease, color 0.3s ease;
}
</style>
