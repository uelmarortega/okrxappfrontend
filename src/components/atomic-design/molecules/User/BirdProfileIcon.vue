<template>
  <div v-if="birdProfile">
    <Tooltip :trigger-el-id="`${user.user_id}-bird`">
      <span class="text-[12px]"
        >Bird Profile: <span class="text-success">{{ birdProfile.profile_result }}</span></span
      >
      <div class="text-xs" style="text-align: left">
        <span class="pt-0"
          >Provided by:
          <a href="https://tick.com.au/" target="_blank" class="text-blue-700">tick.com.au</a></span
        >
      </div>
    </Tooltip>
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

//atomic
import Tooltip from '../../atoms/Tooltip.vue'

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
  return props.user?.bird_profile ? props.user?.bird_profile : false
})

const birdProfileImage = computed(() => {
  if (birdProfile.value) {
    return mouseHover.value
      ? `/src/assets/images/bird_profile_combo/active/${birdProfile.value.primary_bird}-${birdProfile.value.secondary_bird}-active.svg`
      : `/src/assets/images/bird_profile_combo/default/${birdProfile.value.primary_bird}-${birdProfile.value.secondary_bird}.svg`
  } else {
    return ''
  }
})
</script>
