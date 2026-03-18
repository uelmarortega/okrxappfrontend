<template>
  <section 
    class="relative min-h-[90vh] flex flex-col items-center justify-center md:pb-4 pb-16 py-12 px-6 overflow-hidden bg-no-repeat bg-cover" 
    :style="{
      backgroundImage: `url(${backgroundImage})`,
      backgroundPosition: '0 15%'
    }"
  >
    <!-- Content with higher z-index -->
    <div class="max-w-7xl w-full mx-auto relative z-10 px-6">
      <!-- Main Content -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
        <!-- Left: Text -->
        <div class="flex-1 flex flex-col justify-center text-white items-center text-center md:text-left md:items-start">
          <h1 class="text-2xl font-extrabold leading-tight mb-8 !leading-normal mt-10 md:mt-0 md:text-4xl">
            Transform Your Organization<br />
            and become <span class="text-white">World-Class</span> in<br />
            Employee Engagement
          </h1>
          <p class="text-lg mb-16 text-white w-full md:text-xl md:w-[90%]">
            If you believe engagement and morale is the foundation for results delivery, then we have developed a framework as your doorway to extreme results.
          </p>
          <div class="flex flex-col sm:flex-row items-center gap-4 mb-10">
            <router-link to="/signup" class="text-xl p-4 px-6 bg-white border border-[#4F23E2] text-[#4F23E2] rounded-full font-semibold hover:bg-[#4F23E2] hover:text-white transition
            dark:bg-black-700 dark:text-white dark:border-gray-600
            ">Sign up for FREE</router-link>
            <button class="text-xl flex items-center text-white/90 font-semibold px-6 py-3 rounded-full transition">
              <fa :icon="['fal', 'circle-play']" class="text-2xl mr-2" />
              Watch Demo Video
            </button>
          </div>
        </div>
        <!-- Right: Image/Video Mockup -->
        <div class="flex-1 flex justify-center items-center">
          <div class="relative bg-white rounded-3xl shadow-xl p-6 w-[370px] md:w-[420px] flex items-center justify-center">
            <div class="absolute -top-6 left-6 bg-[#F43F5E] text-white text-xs px-3 py-1 rounded-full shadow">OKRx Scoreboards</div>
            <div class="absolute top-6 right-6 bg-[#22D3EE] text-white text-xs px-3 py-1 rounded-full shadow">AI Coach</div>
            <div class="absolute bottom-6 left-6 bg-[#FACC15] text-white text-xs px-3 py-1 rounded-full shadow">1:1 Meetings</div>
            <div class="absolute bottom-6 right-6 bg-white text-[#4F23E2] text-xs px-3 py-1 rounded-full shadow flex items-center">
              <font-awesome-icon :icon="['fas', 'bolt']" class="mr-1" /> 15 Power Moves
            </div>
            <img src="https://placehold.co/350x220" alt="Demo" class="rounded-xl w-full h-auto" />
            <button class="absolute inset-0 flex items-center justify-center">
              <font-awesome-icon :icon="['fas', 'circle-play']" class="text-5xl text-white/90 bg-black/40 rounded-full p-2" />
            </button>
          </div>
        </div>
      </div>
      <!-- Company Logos -->
      <div class="flex flex-col items-center">
        <h3 class="text-white font-semibold mb-4 text-xl md:text-[24px] text-center px-5 mb-8">Delivering Results with high performing teams at</h3>
        <div class="flex flex-wrap justify-center items-center gap-16 mt-4" v-if="!isDark">
          <img src="@/assets/images/landing/company/goteam-light.svg" alt="goteam" class="h-10" />
          <img src="@/assets/images/landing/company/simplerent-light.svg" alt="simplerent" class="h-10" />
          <img src="@/assets/images/landing/company/ceocoaching-light.svg" alt="ceo coaching" class="h-10" />
          <img src="@/assets/images/landing/company/multiplier-light.svg" alt="multiplier" class="h-10" />
        </div>
        <div class="flex flex-wrap justify-center items-center gap-16 mt-4" v-else>
          <img src="@/assets/images/landing/company/goteam-dark.svg" alt="goteam" class="h-10" />
          <img src="@/assets/images/landing/company/simplerent-dark.svg" alt="simplerent" class="h-10" />
          <img src="@/assets/images/landing/company/ceocoaching-dark.svg" alt="ceo coaching" class="h-10" />
          <img src="@/assets/images/landing/company/multiplier-dark.svg" alt="multiplier" class="h-10" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// store
import { useThemeStore } from '@/stores/theme/theme';

import HeroBgLight from '@/assets/images/hero-bg.png'
import HeroBgDark from '@/assets/images/landing/bg/dark/hero-bg.png'

const themeStore = useThemeStore();
const isDark = computed(() => themeStore.theme === "dark");

const backgroundImage = computed(() => {
  return isDark.value ? HeroBgDark : HeroBgLight;
});
</script> 