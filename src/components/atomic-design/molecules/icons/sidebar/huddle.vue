<template>
  <IconSvg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16.405"
      height="16.405"
      viewBox="0 0 16.405 16.405"
      :class="vClass"
    >
      <g id="icon-huddle" transform="translate(-0.297 -3.306)">
        <circle
          id="Ellipse_609"
          data-name="Ellipse 609"
          cx="3.702"
          cy="3.702"
          r="3.702"
          transform="translate(9.297 3.306)"
          fill="#4c5068"
        />
        <circle
          id="Ellipse_610"
          data-name="Ellipse 610"
          cx="3.702"
          cy="3.702"
          r="3.702"
          transform="translate(9.297 12.306)"
          fill="#4c5068"
        />
        <circle
          id="Ellipse_611"
          data-name="Ellipse 611"
          cx="3.702"
          cy="3.702"
          r="3.702"
          transform="translate(0.298 3.306)"
          fill="#4c5068"
        />
        <circle
          id="Ellipse_628"
          data-name="Ellipse 628"
          cx="3.702"
          cy="3.702"
          r="3.702"
          transform="translate(0.297 12.306)"
          fill="#4c5068"
        />
        <rect
          id="Rectangle_2034"
          data-name="Rectangle 2034"
          width="8"
          height="8"
          transform="translate(4.497 7.506)"
          :fill="isActive ? (isMinimized ? '#1560F6' : '#fff') : '#fff'"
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
  },
  isMinimized: Boolean,
  isActive: Boolean
})
</script>
