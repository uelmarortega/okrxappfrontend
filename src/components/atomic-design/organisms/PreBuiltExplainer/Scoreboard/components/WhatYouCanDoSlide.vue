<template>
  <div class="text-center">
    <div class="mx-auto my-6 flex items-center justify-center">
      <span
        class="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-[rgba(45,143,255,0.15)] dark:bg-primary/20">
        <ObjectiveIcon class="h-8 w-8" />
      </span>
    </div>


    <h2 class="mb-1 text-lg font-bold text-gray-900 dark:text-white">
      What You Can Do
    </h2>
    <p class="mb-4 text-sm text-gray-600 dark:text-gray-400">
      Your scoreboard integrates with your daily workflow.
    </p>
    <div class="space-y-3 text-left">
      <div class="rounded-xl bg-[#E9F8F3] px-4 py-4 dark:bg-green-900/20">
        <div class="flex items-start gap-3">
          <span class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#00bc7d] text-white">
            <Fa :icon="['fas', 'check']" class="text-base" />
          </span>
          <div class="pt-0.5">
            <p class="text-[1.05rem] font-semibold leading-5 text-gray-900 dark:text-white">Track Progress</p>
            <p class="mt-1 text-sm leading-5 text-gray-600 dark:text-gray-400">
              Visual indicators show how close you are to your goals
            </p>
          </div>
        </div>
      </div>

      <div class="rounded-xl bg-[#F3EEFF] px-4 py-4 dark:bg-purple-900/20">
        <div class="flex items-start gap-3">
          <span class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#7f22fe] text-white">
            <Fa :icon="['fal', 'users']" class="text-sm" />
          </span>
          <div class="pt-0.5">
            <p class="text-[1.05rem] font-semibold leading-5 text-gray-900 dark:text-white">Team Alignment</p>
            <p class="mt-1 text-sm leading-5 text-gray-600 dark:text-gray-400">
              Keep everyone focused on shared objectives
            </p>
          </div>
        </div>
      </div>

      <div class="rounded-xl bg-[#FFF3E6] px-4 py-4 dark:bg-orange-900/20">
        <div class="flex items-start gap-3">
          <span class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#ff8904] text-white">
            <Fa :icon="['fas', 'arrow-trend-up']" class="text-sm" />
          </span>
          <div class="pt-0.5">
            <p class="text-[1.05rem] font-semibold leading-5 text-gray-900 dark:text-white">Achieve Goals</p>
            <p class="mt-1 text-sm leading-5 text-gray-600 dark:text-gray-400">
              Clear milestones help you stay motivated
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// common components
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
</script>
