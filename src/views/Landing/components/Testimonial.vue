<template>
  <section 
    class="relative md:py-24 pt-14 md:pb-10 overflow-hidden bg-primary bg-no-repeat bg-cover" 
    :style="{
      backgroundImage: `url(${backgroundImage})`,
      backgroundPosition: '0 100%'
    }"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Carousel Container -->
      <div class="relative">
        <!-- Carousel wrapper -->
        <div class="relative h-[400px] overflow-hidden">
          <!-- Carousel Items -->
          <div 
            v-for="(testimonial, index) in testimonials" 
            :key="index"
            class="absolute top-0 left-0 w-full h-full transition-opacity duration-700 ease-in-out"
            :class="activeSlide === index ? 'opacity-100' : 'opacity-0 pointer-events-none'"
          >
            <div class="flex flex-col md:flex-row items-start gap-[6rem]">
              <!-- Image -->
              <div class="w-full md:w-[350px] h-[350px] rounded-2xl overflow-hidden bg-white/10 hidden md:block">
                <img 
                  :src="testimonial.image"
                  :alt="testimonial.name"
                  class="w-full h-full object-cover"
                />
              </div>

              <!-- Content -->
              <div class="flex flex-col justify-center flex-1">
                <div class="mb-8">
                  <div class="flex justify-center md:justify-start">
                    <svg class="h-12 text-white mb-6" viewBox="0 0 24 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.731 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" fill="currentColor"/>
                    </svg>
                  </div> 
                  <p class="text-lg md:text-3xl font-medium text-white mb-8 text-center md:text-left">"{{ testimonial.quote }}"</p>
                  <div class="space-y-1 text-center md:text-left">
                    <h3 class="md:text-xl font-semibold text-white text-md">{{ testimonial.name }}</h3>
                    <p class="text-md text-white">{{ testimonial.role }}, {{ testimonial.company }}</p>
                  </div>
                </div>

                <!-- Navigation Buttons -->
                <div class="flex gap-2 md:absolute md:bottom-10 md:right-0 justify-center md:justify-start">
                  <button 
                    @click="prevSlide" 
                    class="flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-white/50 transition-colors duration-300" 
                  >
                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button 
                    @click="nextSlide" 
                    class="flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-white/50 transition-colors duration-300"
                  >
                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useThemeStore } from '@/stores/theme/theme'

import TestimonialBgLight from '@/assets/images/landing/bg/testimonial-bg.png'
import TestimonialBgDark from '@/assets/images/landing/bg/dark/testimonial-bg.png'

const themeStore = useThemeStore();
const isDark = computed(() => themeStore.theme === "dark");

const backgroundImage = computed(() => {
  return isDark.value ? TestimonialBgDark : TestimonialBgLight;
});

const testimonials = [
  {
    name: "Julie Gordon",
    role: "SVP Human Resources",
    company: "ClearSwift",
    quote: "Our first OKR workshop using the OKRx app energized the whole team. Not only do they understand OKRs, they also understand how to deliver for the business.",
    image: "@/assets/images/landing/testimonial/julie.jpg"
  },
  {
    name: "Michael Chen",
    role: "Head of Product",
    company: "InnovateX",
    quote: "The WIN:WIN agreements feature has transformed our performance review process. It's now more transparent, fair, and aligned with our company objectives.",
    image: "@/assets/images/landing/testimonial/michael.svg"
  },
  {
    name: "Emily Rodriguez",
    role: "VP of Engineering",
    company: "DevFlow Systems",
    quote: "Daily huddles and retrospectives have become the backbone of our team's communication. OKRx makes it seamless to track progress and identify areas for improvement.",
    image: "@/assets/images/landing/testimonial/emily.svg"
  }
]

const activeSlide = ref(0)

const nextSlide = () => {
  activeSlide.value = (activeSlide.value + 1) % testimonials.length
}

const prevSlide = () => {
  activeSlide.value = (activeSlide.value - 1 + testimonials.length) % testimonials.length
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
