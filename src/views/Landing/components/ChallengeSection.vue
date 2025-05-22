<template>
  <section class="w-full bg-white py-24 dark:bg-black-900">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-12">
        <p class="text-lg mb-8 text-gray-700 dark:text-black-400">THE CHALLENGE</p>
        <h2 class="text-2xl md:text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">Everyone Deserves Like They Are Winning</h2>
      </div>

      <!-- Challenge Content -->
      <div class="bg-primary/10 rounded-3xl p-8 md:p-12 md:px-14 dark:bg-black-800">
        <div class="flex flex-col md:flex-row items-center gap-12">
          <!-- Left Content -->
          <div class="flex-1">
            <h3 class="text-lg md:text-2xl font-bold mb-6 text-gray-900 dark:text-white">Does your organization suffer low engagement & morale?</h3>
            <p class="text-gray-900 text-md mb-8 dark:text-black-400">
              In today's fast-paced workplace, maintaining high employee engagement and morale is crucial for productivity and retention.
            </p>
            <div class="mb-8">
              <div class="text-5xl font-bold text-gray-900 mb-2 dark:text-white">Only 23%</div>
              <p class="text-gray-900 text-md dark:text-black-400">of employees are actively engaged at work</p>
            </div>
            <!-- Navigation Buttons -->
            <div class="flex gap-2">
              <button class="w-10 h-10 rounded-full bg-[#4F23E2] text-white flex items-center justify-center hover:bg-[#4F23E2]/90 transition-colors">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button class="w-10 h-10 rounded-full bg-[#4F23E2] text-white flex items-center justify-center hover:bg-[#4F23E2]/90 transition-colors">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
          <!-- Right Image -->
          <div class="flex-1">
            <!-- <img 
              src="@/assets/images/stressed-employee.jpg" 
              alt="Stressed employee" 
              class="rounded-2xl shadow-lg w-full"
            /> -->
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script> 