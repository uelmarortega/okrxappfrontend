<template>
  <IconSvg>
    <svg xmlns="http://www.w3.org/2000/svg" :width="width" :height="height" viewBox="0 0 16 19.999"
      :class="$attrs.class">
      <path id="_15414300521579156633" data-name="15414300521579156633"
        d="M67.2,4.017a2.5,2.5,0,0,0-2.5-2.5H61.137a2,2,0,0,0-3.874,0H53.7a2.5,2.5,0,0,0-2.5,2.5v10.5h0v3a2.5,2.5,0,0,0,2.5,2.5h11a2.5,2.5,0,0,0,2.5-2.5v-6.5h0Zm-6.5,9a2.5,2.5,0,0,1,2.5-2.5h3l-5.5,5.5Zm-1.5-12a1,1,0,1,1-1,1A1,1,0,0,1,59.2,1.017Zm5.5,18h-11a1.5,1.5,0,0,1-1.382-.917,2.488,2.488,0,0,0,1.382.417h11a2.488,2.488,0,0,0,1.382-.417,1.5,1.5,0,0,1-1.382.917Zm1.5-3a1.5,1.5,0,0,1-1.5,1.5h-11a1.5,1.5,0,0,1-1.382-.917,2.488,2.488,0,0,0,1.382.417h7.505l4.995-5Z"
        transform="translate(-51.2 -0.018)" fill="#4D11F6" />
    </svg>
  </IconSvg>
</template>

<script setup lang="ts">
import IconSvg from '@/components/atomic-design/atoms/IconSvg.vue'

defineOptions({
  inheritAttrs: false
})

defineProps({
  width: {
    type: Number,
    default: 16
  },
  height: {
    type: Number,
    default: 19.999
  }
})
</script>