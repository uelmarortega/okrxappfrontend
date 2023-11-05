<template>
  <IconSvg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16.797"
      height="16.797"
      viewBox="0 0 16.797 16.797"
      :class="vClass"
    >
      <path
        id="Icon_ionic-md-calendar"
        data-name="Icon ionic-md-calendar"
        d="M17.8,13.6H13.6v4.2h4.2ZM16.4,4.5V5.9h-7V4.5H7.3V5.9H6.249A1.755,1.755,0,0,0,4.5,7.649v11.9a1.755,1.755,0,0,0,1.75,1.75h13.3a1.755,1.755,0,0,0,1.75-1.75V7.649a1.755,1.755,0,0,0-1.75-1.75H18.5V4.5Zm3.149,15.047H6.249V10.274h13.3Z"
        transform="translate(-4.5 -4.5)"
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
