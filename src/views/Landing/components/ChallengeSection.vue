<template>
  <section class="w-full bg-white py-24 dark:bg-black-900 pb-10 md:pb-24">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-12">
        <p class="text-lg mb-8 text-gray-700 dark:text-black-400">THE CHALLENGE</p>
        <h2 class="text-2xl md:text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">Everyone Deserves Like They Are Winning</h2>
      </div>

      <!-- Challenge Content -->
      <div class="bg-primary/10 rounded-3xl p-8 md:p-12 md:px-14 dark:bg-black-800">
        <!-- Carousel wrapper -->
        <div class="relative md:h-[370px] h-[830px] overflow-hidden">
          <!-- Carousel Items -->
          <div 
            v-for="(slide, index) in slides" 
            :key="index"
            class="absolute md:top-0 top-20 left-0 w-full h-full transition-opacity duration-700 ease-in-out"
            :class="activeSlide === index ? 'opacity-100' : 'opacity-0 pointer-events-none'"
          >
            <div class="flex flex-col md:flex-row items-center gap-12">
              <!-- Left Content -->
              <div class="flex-1 md:text-left text-center">
                <h3 class="text-lg md:text-2xl font-bold mb-6 text-gray-900 dark:text-white">{{ slide.title }}</h3>
                <p class="text-gray-900 text-md mb-8 dark:text-black-400">
                  {{ slide.description }}
                </p>
                <div class="mb-8">
                  <div class="text-5xl font-bold text-gray-900 mb-2 dark:text-white">{{ slide.percentage }}</div>
                  <p class="text-gray-900 text-md dark:text-black-400">{{ slide.description2 }}</p>
                </div>
              </div>
              <!-- Right Image -->
              <div class="flex-1">
                <img 
                  :src="slide.image" 
                  :alt="slide.title"
                  class="rounded-2xl shadow-lg w-full md:h-[350px] h-[280px] object-cover bg-gray-200"
                />
              </div>
            </div>
          </div>

          <!-- Navigation Buttons -->
          <div class="flex gap-2 md:absolute bottom-5 left-0 right-0 md:justify-normal justify-center static">
            <button 
              @click="prevSlide"
              class="w-10 h-10 rounded-full bg-[#4F23E2] text-white flex items-center justify-center hover:bg-[#4F23E2]/90 transition-colors"
            >
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              @click="nextSlide"
              class="w-10 h-10 rounded-full bg-[#4F23E2] text-white flex items-center justify-center hover:bg-[#4F23E2]/90 transition-colors"
            >
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>          
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const slides = [
  {
    title: "Does your organization suffer low engagement & morale?",
    description: "In today's fast-paced workplace, maintaining high employee engagement and morale is crucial for productivity and retention.",
    percentage: "Only 23%",
    description2: "of employees are actively engaged at work",
    image: ""
  },
  {
    title: "Does your organization struggle with alignment?",
    description: "In today's competitive landscape, clear goal alignment is essential for driving success and cohesion.",
    percentage: "85%",
    description2: "of leaders say their organizations struggle with alignment on goals",
    image: ""
  },
  {
    title: "Do your employees feel disconnected?",
    description: "In today's mission-driven world, fostering a strong connection to purpose is key to motivation and loyalty.",
    percentage: "77%",
    description2: "of employees report feeling disconnected from their company's mission",
    image: ""
  }
]

const activeSlide = ref(0)

const nextSlide = () => {
  activeSlide.value = (activeSlide.value + 1) % slides.length
}

const prevSlide = () => {
  activeSlide.value = (activeSlide.value - 1 + slides.length) % slides.length
}

// Auto-advance slides every 5 seconds
let autoAdvance: ReturnType<typeof setInterval>

onMounted(() => {
  autoAdvance = setInterval(nextSlide, 5000)
})

onUnmounted(() => {
  clearInterval(autoAdvance)
})
</script>

<style scoped>
.carousel-item {
  transition: opacity 0.7s ease-in-out;
}
</style> 