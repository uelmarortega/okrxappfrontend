<template>
  <Avatar v-if="value.picture_url" :value="value.picture_url" />
  <div
    v-else
    class="flex items-center justify-center rounded-full bg-slate-50 border avatar-default"
    :style="{
      minWidth: `${props.size}px`,
      minHeight: `${props.size}px`,
      fontSize: `${props.size / 2.5}px`,
      width: `${props.size}px`,
      height: `${props.size}px`
    }"
  >
    <span class="font-semibold uppercase">{{ getInitials(value.profile.full_name) }}</span>
  </div>
</template>

<script setup>
// npm dependencies
import { computed, ref, watch } from 'vue'

// common components
import Avatar from '../atoms/Avatar.vue'

const props = defineProps({
  value: {
    type: [Object],
    default: null
  },
  size: {
    type: [String, Number],
    default: '32'
  }
})

// create a filter that will get the initial of the value
const getInitials = (value) => {
  if (!value) return null
  const names = value.split(' ')
  if (names.length === 1) return names[0].charAt(0)
  return `${names[0].charAt(0)}${names[names.length - 1].charAt(0)}`
}
</script>
