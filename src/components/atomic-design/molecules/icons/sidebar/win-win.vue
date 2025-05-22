<template>
  <IconSvg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      :width="size"
      :height="size"
      viewBox="0 0 18 18"
      :class="$attrs.class"
    >
      <path
        id="icon-win-win"
        d="M7.866,4.6,5.436.546A1.125,1.125,0,0,0,4.471,0H.564A.563.563,0,0,0,.1.885L4.015,6.474A7.276,7.276,0,0,1,7.866,4.6ZM17.437,0H13.529a1.125,1.125,0,0,0-.965.546L10.134,4.6a7.278,7.278,0,0,1,3.852,1.877L17.9.885A.563.563,0,0,0,17.437,0ZM9,5.625a6.188,6.188,0,1,0,6.188,6.188A6.188,6.188,0,0,0,9,5.625Zm3.253,5.529-1.333,1.3.315,1.836a.4.4,0,0,1-.585.425L9,13.847l-1.649.867a.4.4,0,0,1-.585-.425l.315-1.836-1.333-1.3a.4.4,0,0,1,.223-.689L7.814,10.2l.824-1.671a.4.4,0,0,1,.725,0l.824,1.671,1.843.269a.4.4,0,0,1,.223.689Z"
        transform="translate(0)"
        fill="#4c5068"
      />
    </svg>
  </IconSvg>
</template>

<script setup>
import IconSvg from '@/components/atomic-design/atoms/IconSvg.vue'

defineOptions({
  inheritAttrs: false
})

defineProps({
  size: {
    type: String,
    default: '18'
  },
  
})
</script>
