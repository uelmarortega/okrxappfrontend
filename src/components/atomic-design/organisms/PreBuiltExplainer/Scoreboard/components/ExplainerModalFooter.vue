<template>
  <div class="flex w-full items-center justify-between gap-3">
    <Button v-if="variant === 'welcome'" type="button" variant="primary" outlined size="sm"
      class="!rounded-md !border-primary !bg-white !px-4 !py-1.5 !text-xs !font-medium !text-primary hover:!bg-primary hover:!text-white dark:!bg-transparent"
      @click="onSkip">
      Skip
    </Button>
    <Button v-else-if="variant === 'whatYouCanDo'" type="button" variant="primary" outlined size="sm"
      class="!rounded-md !border-primary !bg-white !px-4 !py-1.5 !text-xs !font-medium !text-primary hover:!bg-primary hover:!text-white dark:!bg-transparent"
      @click="onBack">
      Back
    </Button>
    <span v-else />

    <div class="flex items-center gap-1.5" aria-hidden="true">
      <span v-for="(_, i) in 2" :key="i" class="h-2 w-2 rounded-full transition-colors"
        :class="i === (variant === 'welcome' ? 0 : 1) ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'" />
    </div>

    <Button v-if="variant === 'welcome'" type="button" variant="primary" size="sm"
      class="!rounded-md !border-primary !bg-primary !px-4 !py-1.5 !text-xs !font-medium !text-white hover:!bg-primary"
      @click="onNext">
      Next
      <span class="ml-1" aria-hidden="true">→</span>
    </Button>
    <Button v-else-if="variant === 'whatYouCanDo'" type="button" variant="primary" size="sm"
      class="!rounded-md !border-primary !bg-primary !px-4 !py-1.5 !text-xs !font-medium !text-white hover:!bg-primary"
      @click="onNext">
      Start Walkthrough
      <span class="ml-1" aria-hidden="true">→</span>
    </Button>
    <span v-else />
  </div>
</template>

<script setup lang="ts">
// common components
import Button from '@/components/atomic-design/atoms/Button.vue'

defineProps<{
  variant: 'welcome' | 'whatYouCanDo'
  onSkip?: () => void
  onBack?: () => void
  onNext?: () => void
}>()
</script>
