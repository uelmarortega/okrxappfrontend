<template>
  <section class="w-full relative md:py-24 md:pb-14 overflow-hidden dark:bg-black-900 px-6 md:px-0" ref="sectionRef">
    <div 
      class="max-w-[77rem] mx-auto px-6 bg-no-repeat bg-cover bg-center rounded-3xl"
      :style="{
        backgroundImage: `url(${backgroundImage})`
      }"
    >
      <div class="w-full md:py-24 md:pb-20 py-20 pb-12">
        <!-- Content -->
        <div class="text-center md:w-[75%] w-full mx-auto pb-20 pt-30">
          <div class="h-[180px] flex items-center justify-center">
            <h1 class="text-4xl md:text-6xl font-bold text-white leading-tight">
              {{ displayText }}<span class="animate-blink" v-show="hasStarted">|</span>
            </h1>
          </div>
        </div>
  
        <div class="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <router-link to="/signup" class="text-xl p-4 px-6 bg-white border border-[#4F23E2] text-[#4F23E2] rounded-full 
          font-semibold hover:bg-[#4F23E2] hover:text-white transition dark:bg-black-700 dark:text-white dark:border-gray-600">Sign up for FREE</router-link>
          <button class="text-xl flex items-center text-white/90 font-semibold px-6 py-3 rounded-full transition">
            <fa :icon="['fal', 'circle-play']" class="text-2xl mr-2" />
            Watch Demo Video
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useThemeStore } from '@/stores/theme/theme'

import TransformationBgLight from '@/assets/images/landing/bg/section-bg.png'
import TransformationBgDark from '@/assets/images/landing/bg/dark/section-bg.png'

const themeStore = useThemeStore();
const isDark = computed(() => themeStore.theme === "dark");

const backgroundImage = computed(() => {
  return isDark.value ? TransformationBgDark : TransformationBgLight;
});

const sectionRef = ref<HTMLElement | null>(null)
const displayText = ref('')
const currentMessageIndex = ref(0)
const currentCharIndex = ref(0)
const typingInterval = ref<number | null>(null)
const hasStarted = ref(false)

const messages = [
  'Your transformation for career mastery and results delivery starts today.',
  'Unlock your potential with data-driven insights and proven frameworks.',
  'Transform your career journey with measurable results and growth.',
  'Master your career path with strategic guidance and clear metrics.'
]

const TYPING_SPEED = 50 // Speed for typing
const PAUSE_DURATION = 2000 // Pause duration before next message

const typeText = () => {
  const currentMessage = messages[currentMessageIndex.value]
  
  if (currentCharIndex.value < currentMessage.length) {
    // Typing animation
    displayText.value = currentMessage.substring(0, currentCharIndex.value + 1)
    currentCharIndex.value++
    setTimeout(typeText, TYPING_SPEED)
  } else {
    // Pause at the end of message, then switch to next
    setTimeout(() => {
      // Move to next message
      currentMessageIndex.value = (currentMessageIndex.value + 1) % messages.length
      // Reset for next message
      displayText.value = ''
      currentCharIndex.value = 0
      // Start typing the next message
      typeText()
    }, PAUSE_DURATION)
  }
}

onMounted(() => {
  // Create intersection observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasStarted.value) {
        hasStarted.value = true
        typeText() // Start the animation
      }
    })
  }, {
    threshold: 0.2 // Start when 20% of the section is visible
  })

  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }

  // Cleanup observer on unmount
  onUnmounted(() => {
    if (sectionRef.value) {
      observer.unobserve(sectionRef.value)
    }
    if (typingInterval.value) {
      clearInterval(typingInterval.value)
    }
  })
})
</script>

<style scoped>
.animate-blink {
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  from, to {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
</style>

