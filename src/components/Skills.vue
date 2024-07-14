<template>
  <div class="grid grid-cols-5 gap-3 px-5 py-4">
    <!-- Example of dynamic Tooltip components in a grid layout -->
    <div v-for="(skill, index) in skillIcons" :key="index">
      <Tooltip>
        <!-- Slot for the icon (using the SVG file) -->
        <template v-slot:icon>
          <img :src="skill.icon.path" alt="Skill Icon" width="60" height="60">
        </template>
        
        <!-- Slot for the tooltip text (can be dynamic) -->
        <template v-slot:tooltip-text>
          {{ skill.tooltip }}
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

export default {
  name: 'Skills',
  components: {
    Tooltip
  },
  data() {
    return {
      skillIcons: [
        {icon: {path: html5Icon, }, tooltip: "HTML5"},
        {icon: {path: cssIcon, }, tooltip: "CSS"},
        {icon: {path: jsIcon, }, tooltip: "Javascript"},
        {icon: {path: vueIcon, }, tooltip: "VueJS"},
        {icon: {path: bootstrapIcon, }, tooltip: "Bootstrap"},
        {icon: {path: tailwindIcon, }, tooltip: "Tailwind CSS"},
        {icon: {path: githubIcon, }, tooltip: "Github"},
        {icon: {path: gitIcon, }, tooltip: "Git"},
        {icon: {path: figmaIcon, }, tooltip: "Figma"},
        {icon: {path: photoshopIcon, }, tooltip: "Photoshop"},
        {icon: {path: canvaIcon, }, tooltip: "HTML5"},
        {icon: {path: flashIcon, }, tooltip: "HTML5"},
        {icon: {path: vscodeIcon, }, tooltip: "HTML5"},
        {icon: {path: cpanelIcon, }, tooltip: "HTML5"},
        {icon: {path: mysqlIcon, }, tooltip: "HTML5"},
        {icon: {path: figmaIcon, }, tooltip: "HTML5"},
        {icon: {path: npmIcon, }, tooltip: "HTML5"},
        {icon: {path: androidIcon, }, tooltip: "HTML5"},
      ]
    };
  }
};
</script>

<style scoped>
/* Add scoped styles here */
</style>
