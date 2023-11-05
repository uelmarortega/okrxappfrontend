<template>
  <IconSvg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="19.129"
      height="19.829"
      viewBox="0 0 19.129 19.829"
      :class="vClass"
    >
      <path
        id="Icon_metro-cog"
        data-name="Icon metro-cog"
        d="M20.847,13.745a3.783,3.783,0,0,1,1.4-5.16L20.3,5.21a3.734,3.734,0,0,1-1.895.513,3.783,3.783,0,0,1-3.77-3.8h-3.9a3.733,3.733,0,0,1-.5,1.9A3.783,3.783,0,0,1,5.063,5.2L3.115,8.576A3.735,3.735,0,0,1,4.507,9.96a3.783,3.783,0,0,1-1.389,5.155L5.067,18.49a3.734,3.734,0,0,1,1.886-.508,3.783,3.783,0,0,1,3.77,3.775h3.9a3.735,3.735,0,0,1,.5-1.883A3.783,3.783,0,0,1,20.282,18.5l1.949-3.375a3.735,3.735,0,0,1-1.383-1.379Zm-8.168,2.112a4.015,4.015,0,1,1,4.015-4.015A4.015,4.015,0,0,1,12.679,15.857Z"
        transform="translate(-3.115 -1.928)"
        fill="#4c5068"
      />
    </svg>
  </IconSvg>
</template>

<script setup>
import IconSvg from '@/components/atomic-design/atoms/IconSvg.vue'

defineProps({
  vClass: {
    type: String,
    default: ''
  }
})
</script>
