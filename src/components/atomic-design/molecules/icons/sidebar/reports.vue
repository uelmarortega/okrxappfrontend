<template>
  <IconSvg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15.555"
      height="16.449"
      viewBox="0 0 15.555 16.449"
      :class="vClass"
    >
      <g id="icon-reports" transform="translate(-7.25 -4.25)">
        <path
          id="Path_1899"
          data-name="Path 1899"
          d="M27,25.046V15"
          transform="translate(-5.945 -6.097)"
          fill="#4c5068"
          stroke="#4c5068"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="3.5"
        />
        <path
          id="Path_1900"
          data-name="Path 1900"
          d="M18,18.949V6"
          transform="translate(-2.973)"
          fill="#4c5068"
          stroke="#4c5068"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="3.5"
        />
        <path
          id="Path_1901"
          data-name="Path 1901"
          d="M9,27.027V21"
          transform="translate(0 -8.078)"
          fill="#4c5068"
          stroke="#4c5068"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="3.5"
        />
      </g>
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
