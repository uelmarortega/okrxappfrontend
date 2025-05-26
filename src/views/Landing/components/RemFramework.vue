<template>
  <section class="rem-framework bg-white py-16 dark:bg-black-900">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-12 w-full md:w-[70%] mx-auto">
        <p class="text-lg mb-8 text-gray-700 dark:text-black-400">WE'VE CRACKED THE CODE</p>
        <h2 class="text-2xl md:text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">The Results Engagement & Morale (R.E.M) Execution Framework</h2>
      </div>

      <div class="flex flex-col md:flex-row gap-20 pt-10">
        <!-- Interactive Butterfly Diagram -->
        <div class="w-full md:w-1/2">
          <div class="relative aspect-square">
            <!-- Base Diagram -->
            <div class="relative w-full h-full">
              <img 
                src="@/assets/images/landing/rem/left-top.png" 
                alt="REM Framework" 
                class="w-full h-full"
                v-show="activeSection === 'impact'"
              />
              <img 
                src="@/assets/images/landing/rem/right-top.png" 
                alt="REM Framework" 
                class="w-full h-full"
                v-show="activeSection === 'game'"
              />
              <img 
                src="@/assets/images/landing/rem/left-bottom.png" 
                alt="REM Framework" 
                class="w-full h-full"
                v-show="activeSection === 'heard'"
              />
              <img 
                src="@/assets/images/landing/rem/right-bottom.png" 
                alt="REM Framework" 
                class="w-full h-full"
                v-show="activeSection === 'future'"
              />
              
              <!-- Clickable Areas -->
              <button 
                @click="setActiveSection('impact')"
                class="absolute top-0 left-0 w-[45%] md:h-[45%] h-[10%] rounded-full duration-300"                
              />
              <button 
                @click="setActiveSection('game')"
                class="absolute top-0 right-0 w-[45%] md:h-[45%] h-[10%] rounded-full duration-300"
              />
              <button 
                @click="setActiveSection('heard')"
                class="absolute bottom-0 left-0 w-[45%] md:h-[45%] h-[10%] rounded-full duration-300"                
              />
              <button 
                @click="setActiveSection('future')"
                class="absolute bottom-0 right-0 w-[45%] md:h-[45%] h-[10%] rounded-full duration-300"                
              />
            </div>
          </div>
        </div>
        
        <!-- Description Area -->
        <div class="w-full md:w-1/2">
          <div class="relative pl-8">
            <!-- Continuous vertical line -->
            <div class="absolute left-0 top-0 bottom-0 w-[2px] bg-gray-200 dark:bg-black-400"></div>
            
            <!-- Sections -->
            <div class="divide-y divide-transparent">
              <!-- Delivering Impact -->
              <div 
                class="relative cursor-pointer group h-[120px] md:h-[140px] flex flex-col justify-center"
                @click="setActiveSection('impact')"
              >
                <div 
                  class="absolute -left-8 top-0 h-full w-[2px] transition-colors duration-300"
                  :class="{ 'bg-[#4F23E2]': isActive('impact') }"
                ></div>
                <h3 class="text-lg md:text-2xl font-bold mb-3" :class="{ 'text-[#4F23E2] dark:text-white': isActive('impact'), 'text-gray-900 dark:text-black-400': !isActive('impact') }">Delivering Impact</h3>
                <p class="text-gray-900 line-clamp-2 dark:text-black-400">Having a meaningful influence in the role, achieving results that matter and creating value through the work delivered.</p>
              </div>

              <!-- Winnable Game -->
              <div 
                class="relative cursor-pointer group h-[120px] md:h-[140px] flex flex-col justify-center"
                @click="setActiveSection('game')"
              >
                <div 
                  class="absolute -left-8 top-0 h-full w-[2px] transition-colors duration-300"
                  :class="{ 'bg-[#4F23E2]': isActive('game') }"
                ></div>
                <h3 class="text-lg md:text-2xl font-bold mb-3" :class="{ 'text-[#4F23E2] dark:text-white': isActive('game'), 'text-gray-900 dark:text-black-400': !isActive('game') }">Winnable Game</h3>
                <p class="text-gray-900 line-clamp-2 dark:text-black-400">Focuses on playing with strengths, setting achievable goals, and working within an environment or strategy that positions the organization for success.</p>
              </div>

              <!-- Be Seen & Feel Heard -->
              <div 
                class="relative cursor-pointer group h-[120px] md:h-[140px] flex flex-col justify-center"
                @click="setActiveSection('heard')"
              >
                <div 
                  class="absolute -left-8 top-0 h-full w-[2px] transition-colors duration-300"
                  :class="{ 'bg-[#4F23E2]': isActive('heard') }"
                ></div>
                <h3 class="text-lg md:text-2xl font-bold mb-3" :class="{ 'text-[#4F23E2] dark:text-white': isActive('heard'), 'text-gray-900 dark:text-black-400': !isActive('heard') }">Be Seen & Feel Heard</h3>
                <p class="text-gray-900 line-clamp-2 dark:text-black-400">Emphasizes visibility and communication, ensuring that contributions are recognized and effective engaging with others in professional environment.</p>
              </div>

              <!-- Designed Future -->
              <div 
                class="relative cursor-pointer group h-[120px] md:h-[140px] flex flex-col justify-center"
                @click="setActiveSection('future')"
              >
                <div 
                  class="absolute -left-8 top-0 h-full w-[2px] transition-colors duration-300"
                  :class="{ 'bg-[#4F23E2]': isActive('future') }"
                ></div>
                <h3 class="text-lg md:text-2xl font-bold mb-3" :class="{ 'text-[#4F23E2] dark:text-white': isActive('future'), 'text-gray-900 dark:text-black-400': !isActive('future') }">Designed Future</h3>
                <p class="text-gray-900 line-clamp-2 dark:text-black-400">Relates to having a clear vision and plan for your future, intentionally shaping career paths and setting long-term goals that guide decisions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

type SectionType = 'impact' | 'game' | 'heard' | 'future'

const activeSection = ref<SectionType>('impact') // Set default active section
const autoPlayInterval = ref<number | null>(null)
const SECTIONS: SectionType[] = ['impact', 'game', 'heard', 'future']
const AUTO_PLAY_DELAY = 4000 // 4 seconds between transitions

const setActiveSection = (section: SectionType) => {
  activeSection.value = section
  // Reset the timer when manually changing sections
  resetAutoPlay()
}

const isActive = (section: SectionType) => {
  return activeSection.value === section
}

const startAutoPlay = () => {
  if (autoPlayInterval.value) return
  
  autoPlayInterval.value = window.setInterval(() => {
    const currentIndex = SECTIONS.indexOf(activeSection.value)
    const nextIndex = (currentIndex + 1) % SECTIONS.length
    activeSection.value = SECTIONS[nextIndex]
  }, AUTO_PLAY_DELAY)
}

const stopAutoPlay = () => {
  if (autoPlayInterval.value) {
    clearInterval(autoPlayInterval.value)
    autoPlayInterval.value = null
  }
}

const resetAutoPlay = () => {
  stopAutoPlay()
  startAutoPlay()
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>

<style scoped>
.rem-framework {
  overflow: hidden;
}

.cursor-pointer:hover :deep(.border-\[\#4F23E2\]) {
  border-color: #4F23E2;
}

.cursor-pointer:hover :deep(.text-\[\#4F23E2\]) {
  opacity: 0.9;
}

/* Smooth transitions */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

/* SVG Text Styles */
svg text {
  font-size: 4px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

svg path {
  stroke: transparent;
}

/* Adjust circle sizes and positions */
.butterfly-circle {
  width: 180px;
  height: 180px;
}

/* Center content vertically */
.butterfly-container {
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

button {
  cursor: pointer;
}

/* Add smooth transitions for images */
:deep(img) {
  transition: opacity 0.5s ease-in-out;
}

:deep([v-show]) {
  transition: opacity 0.5s ease-in-out;
}
</style> 