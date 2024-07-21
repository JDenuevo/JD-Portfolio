<template>
  <div class="grid grid-cols-4 sm:grid-cols-3 md:grid-cols-4 gap-2 px-5 py-5 bg-gray-50 dark:bg-slate-900">
    <!-- Example of dynamic Tooltip components in a grid layout -->
    <div v-for="(skill, index) in skillIcons" :key="index" class="flex justify-center items-center">
      <Tooltip>
        <!-- Slot for the icon (using the SVG file) -->
        <template v-slot:icon>
          <img :src="skill.icon.path" alt="Skill Icon" width="100" height="100">
        </template>
        
        <!-- Slot for the tooltip text (can be dynamic) -->
        <template v-slot:tooltip-text>
          <span class="text-gray-900 dark:text-gray-200">{{ skill.tooltip }}</span>
        </template>
      </Tooltip>
    </div>
  </div>
</template>

<script>
import Tooltip from '@/components/Tooltip.vue';

// Importing Icons
import html5Icon from '../../src/assets/logos/icons8-html5.svg';
import cssIcon from '../../src/assets/logos/icons8-css.svg';
import jsIcon from '../../src/assets/logos/icons8-javascript.svg';
import vueIcon from '../../src/assets/logos/icons8-vue-js.svg';
import tailwindIcon from '../../src/assets/logos/icons8-tailwind-css.svg';
import bootstrapIcon from '../../src/assets/logos/icons8-bootstrap.svg';
import githubIcon from '../../src/assets/logos/icons8-github.svg';
import gitIcon from '../../src/assets/logos/icons8-git.svg';
import figmaIcon from '../../src/assets/logos/icons8-figma.svg';
import photoshopIcon from '../../src/assets/logos/icons8-photoshop.svg';
import canvaIcon from '../../src/assets/logos/icons8-canva.svg';
import flashIcon from '../../src/assets/logos/icons8-adobe-flash.svg';
import vscodeIcon from '../../src/assets/logos/icons8-vscode.svg';
import cpanelIcon from '../../src/assets/logos/icons8-cpanel.svg';
import mysqlIcon from '../../src/assets/logos/icons8-mysql.svg';
import npmIcon from '../../src/assets/logos/icons8-npm.svg';
import androidIcon from '../../src/assets/logos/icons8-android-studio.svg';
import phpIcon from '../../src/assets/logos/icons8-php-logo.svg';
import viteIcon from '../../src/assets/logos/icons8-vite-logo.svg';

export default {
  name: 'Skills',
  components: {
    Tooltip
  },
  data() {
    return {
      skillIcons: [
        { icon: { path: html5Icon }, tooltip: "Proficient in HTML5 usage." },
        { icon: { path: cssIcon }, tooltip: "Skilled in CSS styling." },
        { icon: { path: jsIcon }, tooltip: "Knowledgeable in JavaScript for interactive and engaging websites." },
        { icon: { path: vueIcon }, tooltip: "Experienced with Vue3 JS in MVC/SPAs/Routing." },
        { icon: { path: bootstrapIcon }, tooltip: "Familiar with Bootstrap for responsive web development." },
        { icon: { path: tailwindIcon }, tooltip: "Knowledgeable in Tailwind CSS utility features." },
        { icon: { path: githubIcon }, tooltip: "Experienced with GitHub for version control and collaboration." },
        { icon: { path: gitIcon }, tooltip: "Proficient in Git using the CLI interface." },
        { icon: { path: figmaIcon }, tooltip: "Skilled in Figma for UI/UX design and wireframing." },
        { icon: { path: canvaIcon }, tooltip: "Proficient in Canva for presentations and designs." },
        { icon: { path: photoshopIcon }, tooltip: "Experienced in basic Photoshop editing." },
        { icon: { path: flashIcon }, tooltip: "Proficient in Adobe Flash for animations." },
        { icon: { path: vscodeIcon }, tooltip: "Skilled in Visual Studio Code, utilizing its extensions." },
        { icon: { path: androidIcon }, tooltip: "Familiar with Android development and XML files." },
        { icon: { path: cpanelIcon }, tooltip: "Experienced with cPanel for web hosting environments." },
        { icon: { path: mysqlIcon }, tooltip: "Knowledgeable in MySQL database management." },
        { icon: { path: phpIcon }, tooltip: "Basic understanding of PHP fundamentals." },
        { icon: { path: npmIcon }, tooltip: "Familiar with npm for package management." },
        { icon: { path: viteIcon }, tooltip: "Knowledgeable in Vite along with VueJS" },
      ]
    };
  }
};
</script>

<style scoped>
/* Optional: Additional styles for better presentation */
.grid > div {
  transition: background-color 0.3s ease, color 0.3s ease;
}
</style>
