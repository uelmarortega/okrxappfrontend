<template>
  <div class="text-center">
    <!-- Illustration placeholder: target / goals motif -->
    <div class="my-5">
      <img :src="OnboardingImages.Welcome" alt="Welcome" class="w-[300px] mx-auto" />
    </div>
    <h2 class="mb-2 text-xl font-bold text-primary dark:text-white">
      Welcome to OKRx Scoreboards
    </h2>
    <p class="mb-5 text-sm leading-relaxed text-gray-900 dark:text-gray-400">
      Your OKRx Scoreboard helps you set clear goals, measure progress, <br> and stay aligned with your team.
    </p>
    <div class="flex flex-wrap justify-center gap-4 gap-y-3">
      <div class="flex flex-col items-center gap-1.5">
        <span
          class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[rgba(45,143,255,0.15)] dark:bg-primary/20">
          <ObjectiveIcon class="h-5 w-5" />
        </span>
        <span class="text-xs font-medium text-gray-900 dark:text-white">Objectives</span>
      </div>
      <div class="flex flex-col items-center gap-1.5">
        <span
          class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[rgba(45,143,255,0.15)] dark:bg-primary/20">
          <KeyResultIcon class="h-5 w-5" />
        </span>
        <span class="text-xs font-medium text-gray-900 dark:text-white">Key Results</span>
      </div>
      <div class="flex flex-col items-center gap-1.5">
        <span
          class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
          <XFactorIcon class="h-5 w-5" />
        </span>
        <span class="text-xs font-medium text-gray-900 dark:text-white">X-Factors</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// enums
import OnboardingImages from '@/enum/modules/prebuilt_explainer/OnboardingImages'

// common components
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
</script>
