<template>
  <section class="w-full bg-white py-24 dark:bg-black-900">
    <div class="max-w-7xl mx-auto px-6">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <p class="text-lg mb-8 text-gray-700 dark:text-black-400">BUILT FOR YOUR SUCCESS</p>
        <h2 class="text-2xl md:text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">We have a plan set-up for Winning</h2>
        <p class="text-md md:text-lg text-gray-900 leading-relaxed dark:text-black-400">
          Tailored options to fit your goals—need help? We're here for you!
        </p>
      </div>

      <!-- Billing Toggle -->
      <div class="flex justify-center items-center mb-12 rounded bg-white shadow-lg py-6 !w-[40%] mx-auto h-[80px] dark:bg-black-900">
        <button 
          class="px-8 py-3 rounded-md text-xl transition-all text-gray-900 bg-white hover:text-primary dark:bg-black-900"
          size="xl"
          :class="billing === 'monthly' ? '!text-white bg-primary dark:text-white' : 'text-gray-900 dark:text-black-400'"
          @click="billing = 'monthly'"
        >
          Monthly
        </button>
        <button 
          class="px-8 py-3 rounded-md text-xl transition-all text-gray-900 bg-white hover:text-primary flex items-center gap-4 dark:bg-black-900 relative"
          size="xl"
          :class="billing === 'annual' ? '!text-white bg-primary dark:text-white' : 'text-gray-900 dark:text-black-400'"
          @click="billing = 'annual'"
        >
          Annual
          <span class="bg-blue-400 text-white p-2 rounded-xl text-base absolute top-[-1.5rem] right-[-2.5rem] md:static md:top-0 md:right-0"
          :class="billing === 'annual' ? 'inline-block' : 'hidden md:inline-block'"
          >Save up to 20%</span>
        </button>
      </div>

      <!-- Pricing Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Essential Plan -->
        <div class="rounded-3xl p-8 px-6 pb-6 bg-white hover:bg-primary hover:text-white transition-all group dark:bg-black-800 dark:hover:bg-primary dark:hover:text-white">
          <div class="mb-8 text-center">
            <h3 class="text-3xl font-semibold mb-4 text-gray-900 group-hover:text-white dark:text-white">Essential</h3>
            <p class="text-gray-500 text-lg mb-4 group-hover:text-white dark:text-black-400">Small Business:<br/>10-100 users</p>
            <div class="flex items-center justify-center gap-1 mb-4">
              <h3 class="text-5xl font-semibold text-gray-900 group-hover:text-white dark:text-white">{{ billing === 'annual' ? '$10' : '$11' }}</h3>
              <span class="text-gray-900 text-md mb-1 group-hover:text-white font-semibold dark:text-black-400">/ user</span>
            </div>
          </div>

          <div class="space-y-4 bg-gray-100 rounded-xl text-gray-900 font-semibold px-10 py-6 dark:bg-black-900 dark:text-white">
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary dark:!text-white"/>
              <p class="text-md">In-depth analysis of tasks and performance metrics with AI</p>
            </div>
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary dark:!text-white"/>
              <p class="text-md">Basic KPI tracking</p>
            </div>
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary dark:!text-white"/>
              <p class="text-md">1:1 meeting session support with AI insights</p>
            </div>
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary dark:!text-white"/>
              <p class="text-md">AI usage estimate: ~2 credits per meeting</p>
            </div>

            <div class="!mt-8">
              <button 
                class="w-full py-3 text-md rounded-full transition-all"
                :class="billing === 'annual' ? 'bg-primary !text-white' : 'bg-white text-primary'"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>

        <!-- Advanced Plan -->
        <div class="rounded-3xl p-8 px-6 pb-6 bg-primary text-white">
          <div class="mb-8 text-center">
            <h3 class="text-3xl font-semibold mb-4">Advanced</h3>
            <p class="text-white text-lg mb-4">Medium Business:<br/>100-500 users</p>
            <div class="flex items-center justify-center gap-1 mb-4">
              <h3 class="text-5xl font-semibold">{{ billing === 'annual' ? '$15' : '$16' }}</h3>
              <span class="text-white text-md mb-1 font-semibold">/ user</span>
            </div>
            <div class="text-md text-white">Save $12 a year</div>
          </div>

          <div class="space-y-4 bg-gray-100 rounded-xl text-gray-900 font-semibold px-10 py-6">
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary"/>
              <p class="text-md">All Essential Features</p>
            </div>
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary"/>
              <p class="text-md">Advanced KPI tracking</p>
            </div>
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary"/>
              <p class="text-md">AI-powered pre/post-meeting insights</p>
            </div>
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary"/>
              <p class="text-md">AI-powered co-pilot for conversation guidelines</p>
            </div>
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary"/>
              <p class="text-md">AI usage estimate: ~3 credits per meeting</p>
            </div>

            <div class="!mt-8">
              <button 
                class="w-full py-3 text-md rounded-full transition-all"
                :class="billing === 'annual' ? 'bg-primary !text-white' : 'bg-white text-primary'"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>

        <!-- Enterprise Plan -->
        <div class="rounded-3xl p-8 px-6 pb-6 bg-white hover:bg-primary hover:text-white transition-all group dark:bg-black-800 dark:hover:bg-primary dark:hover:text-white">
          <div class="mb-8 text-center">
            <h3 class="text-3xl font-semibold mb-4 text-gray-900 group-hover:text-white dark:text-white">Enterprise</h3>
            <p class="text-gray-500 text-lg mb-4 group-hover:text-white dark:text-black-400">Large Enterprises:<br/>500+ users</p>
            <div class="flex items-center justify-center gap-1 mb-4">
              <h3 class="text-5xl font-semibold text-gray-900 group-hover:text-white dark:text-white">{{ billing === 'annual' ? '$20' : '$22' }}</h3>
              <span class="text-gray-900 text-md font-semibold mb-1 group-hover:text-white dark:text-black-400">/ user</span>
            </div>
          </div>

          <div class="space-y-4 bg-gray-100 rounded-xl text-gray-900 font-semibold px-10 py-6 dark:bg-black-900 dark:text-white">
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary dark:!text-white"/>
              <p class="text-md">All Essential Features</p>
            </div>
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary dark:!text-white"/>
              <p class="text-md">Comprehensive retrospective sessions and WIN:WIN review meetings</p>
            </div>
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary dark:!text-white"/>
              <p class="text-md">Detailed report-outs across departments</p>
            </div>
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary dark:!text-white"/>
              <p class="text-md">Custom insights powered by AI</p>
            </div>
            <div class="flex items-start gap-3">
              <Fa :icon="['fas', 'check']" class="text-xl text-primary dark:!text-white"/>
              <p class="text-md">AI usage estimate: ~5 credits per meeting</p>
            </div>

            <div class="!mt-8">
              <button 
                class="w-full py-3 text-md rounded-full transition-all"
                :class="billing === 'annual' ? 'bg-primary !text-white' : 'bg-white text-primary'"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const billing = ref<'monthly' | 'annual'>('annual')
</script>

<style scoped>
.bg-primary {
  background-color: #4F23E2;
}
.text-primary {
  color: #4F23E2;
}
.border-primary {
  border-color: #4F23E2;
}
</style>