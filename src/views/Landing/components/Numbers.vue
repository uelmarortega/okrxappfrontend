<template>
  <section 
    class="relative py-24 pb-30 overflow-hidden bg-primary bg-no-repeat bg-cover" 
    :style="{
      backgroundImage: `url(${backgroundImage})`,
      backgroundPosition: '0 100%'
    }"
    ref="sectionRef"
  >
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-12 w-full md:w-[60%] mx-auto">
        <p class="text-lg mb-8 text-white">NUMBERS DON'T LIE</p>
        <h2 class="text-2xl md:text-4xl font-bold text-center mb-8 text-white">Change the Formula, Change the Result</h2>
        <p class="text-md md:text-lg text-white leading-relaxed">
          See how organization with across different areas. In integrating with the framework and using our toolset.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
        <!-- Statistics Cards -->
        <div v-for="(stat, index) in statistics" :key="index" class="bg-white rounded-3xl p-8 text-center dark:bg-black-700">
          <div class="mx-auto" :class="index == 1 || index == 3 ? 'w-[60%]' : 'w-[80%]'">
            <h4 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">{{ stat.title }}</h4>
          </div>
          <div class="flex justify-center mb-6">
            <div :class="stat.iconBgColor" class="w-16 h-16 rounded-full flex items-center justify-center">
              <Fa :icon="['fal', stat.icon]" class="text-2xl" :class="`text-${stat.iconColor}`" />
            </div>
          </div>
          <div class="flex items-center justify-center gap-2 mb-4">
            <Fa :icon="['fal', 'fa-chevrons-up']" class="text-2xl text-green-500" />
            <span class="text-4xl font-bold text-gray-900 dark:text-white">{{ animatedNumbers[index] }}%</span>
          </div>
          <p class="text-gray-900 dark:text-black-400">{{ stat.description }}</p>
        </div>

        <!-- Win Together Card -->
        <div class="bg-[#1A1E3C] rounded-3xl p-8 text-center text-white h-full flex flex-col">
          <div class="flex-1">
            <h3 class="text-2xl font-bold mb-4">We are playing to WIN,<br/>and we can</h3>
            <p class="text-[#8B8DFF] text-3xl font-bold mb-6">WIN together.</p>
          </div>
          <div class="flex justify-center">
            <button class="bg-white text-primary hover:bg-opacity-90 rounded-full px-10 py-3 font-semibold text-lg dark:bg-black-700 dark:text-white dark:border-gray-600 animate-pulse">
              Book a Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useThemeStore } from '@/stores/theme/theme'

import NumbersBgLight from '@/assets/images/landing/bg/section-number.png'
import NumbersBgDark from '@/assets/images/landing/bg/dark/section-number.png'

const themeStore = useThemeStore();
const isDark = computed(() => themeStore.theme === "dark");

const backgroundImage = computed(() => {
  return isDark.value ? NumbersBgDark : NumbersBgLight;
});

const sectionRef = ref<HTMLElement | null>(null)
const animatedNumbers = ref<number[]>([])
const hasAnimated = ref(false)

const statistics = ref([
  {
    title: "Employee Engagement Increase",
    iconBgColor: "bg-green-100",
    iconColor: "green-500",
    icon: "fa-heart",
    percentage: 30,
    description: "Increase in employee engagement within the first six months of implementations"
  },
  {
    title: "Productivity Boost",
    iconBgColor: "bg-red-100",
    iconColor: "red-500",
    icon: "fa-rocket",
    percentage: 25,
    description: "Increase in employee engagement within the first six months of implementations"
  },
  {
    title: "Improved Team Collaboration",
    iconBgColor: "bg-yellow-100",
    iconColor: "yellow-400",
    icon: "fa-user",
    percentage: 40,
    description: "of users have noted a significant improvement in team collaboration and communication"
  },
  {
    title: "Measurable Results",
    iconBgColor: "bg-primary/10",
    iconColor: "purple-500",
    icon: "fa-chart-simple-horizontal",
    percentage: 50,
    description: "of companies have reported achieving their key objectives more consistently with the help of OKRx's data-driven insights"
  },
  {
    title: "Career Mastery Advancement",
    iconBgColor: "bg-cyan-100",
    iconColor: "sky-400",
    icon: "fa-award",
    percentage: 30,
    description: "Increase in employee engagement within the first six months of implementations"
  }
])

// Initialize animated numbers array with zeros
statistics.value.forEach(() => {
  animatedNumbers.value.push(0)
})

const easeOutQuart = (x: number): number => {
  return 1 - Math.pow(1 - x, 4)
}

const animateValue = (index: number, start: number, end: number, duration: number) => {
  const startTime = performance.now()
  
  const updateNumber = (currentTime: number) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    
    // Apply easing function for smoother animation
    const easedProgress = easeOutQuart(progress)
    const current = start + (end - start) * easedProgress
    
    animatedNumbers.value[index] = Math.round(current)
    
    if (progress < 1) {
      requestAnimationFrame(updateNumber)
    }
  }
  
  requestAnimationFrame(updateNumber)
}

const startAnimation = () => {
  if (hasAnimated.value) return
  
  // Stagger the animations slightly for visual interest
  statistics.value.forEach((stat, index) => {
    setTimeout(() => {
      animateValue(index, 0, stat.percentage, 2500) // 2.5 seconds duration
    }, index * 100) // 100ms delay between each number starting
  })
  
  hasAnimated.value = true
}

onMounted(() => {
  // Create intersection observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated.value) {
        startAnimation()
      }
    })
  }, {
    // Start animation when element is 20% visible
    threshold: 0.2
  })

  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }

  // Cleanup observer on unmount
  onUnmounted(() => {
    if (sectionRef.value) {
      observer.unobserve(sectionRef.value)
    }
  })
})
</script>


