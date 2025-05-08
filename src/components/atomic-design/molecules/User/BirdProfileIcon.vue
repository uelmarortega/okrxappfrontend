<template>
  <div v-if="birdProfile?.primary_bird && birdProfile?.secondary_bird" v-tippy="{ content: tooltipContent, placement: 'top' }">
    <img
      :id="`${user.user_id}-bird`"
      class="rounded-full mr-2"
      :class="height"
      :src="birdProfileImage"
      @mouseenter="mouseHover = true"
      @mouseleave="mouseHover = false"
    />
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, computed, ref } from 'vue'

//type
import type { User } from '@/types/User/User'

const props = defineProps({
  user: {
    type: Object as PropType<User>,
    default: null
  },
  height: {
    type: String,
    default: 'h-5'
  }
})

const mouseHover = ref(false)

const birdProfile = computed(() => {
  // @ts-ignore
  return props.user?.bird_profile ? props.user?.bird_profile : null
})

const birdProfileImage = computed(() => {
  if (birdProfile.value) {
    return mouseHover.value
      ? `/images/bird_profile_combo/active/${birdProfile.value.primary_bird.toLowerCase()}-${birdProfile.value.secondary_bird.toLowerCase()}-active.svg`
      : `/images/bird_profile_combo/default/${birdProfile.value.primary_bird.toLowerCase()}-${birdProfile.value.secondary_bird.toLowerCase()}.svg`
  } else {
    return ''
  }
})

const tooltipContent = computed(() => {
  return `<span class='text-[12px]'>Bird Profile: <span class='text-success'>${birdProfile.value?.profile_result}</span></span>
    <div class='text-xs text-left'><span class='pt-0'>Provided by: <a href='https://tick.com.au' target='_blank' class='text-indigo-700'>tick.com.au</a></span></div>
    `
})
</script>
