<template>
  <IconSvg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      :width="size"
      :height="size"
      viewBox="0 0 18 18"
      :class="$attrs.class"
    >
      <g id="icon-goal-canvas" transform="translate(-2 -0.996)">
        <path
          id="Path_1896"
          data-name="Path 1896"
          d="M24.9,3.863a.545.545,0,0,0-.56-.374H22.473V1.621a.545.545,0,0,0-.374-.56.568.568,0,0,0-.685.125L18.923,3.676a.565.565,0,0,0-.187.436V6.354L15.187,9.9a.6.6,0,0,0,0,.872.6.6,0,0,0,.872,0l3.55-3.55H21.85a.565.565,0,0,0,.436-.187l2.491-2.491A.568.568,0,0,0,24.9,3.863Z"
          transform="translate(-4.966 0)"
          fill="#4c5068"
        />
        <path
          id="Path_1897"
          data-name="Path 1897"
          d="M15.421,15.421a1.806,1.806,0,0,1-2.615,0,1.806,1.806,0,0,1,0-2.615l1.744-1.744A1.06,1.06,0,0,0,14.114,11a3.114,3.114,0,1,0,3.114,3.114,1.06,1.06,0,0,0-.062-.436Z"
          transform="translate(-3.425 -3.807)"
          fill="#4c5068"
        />
        <path
          id="Path_1898"
          data-name="Path 1898"
          d="M18.2,8.267a1.69,1.69,0,0,1-1.3.558H15.155l-.434.434a3.641,3.641,0,0,1,.248,1.427,4.344,4.344,0,1,1-4.344-4.344,5.286,5.286,0,0,1,1.427.248l.5-.372V4.482a1.69,1.69,0,0,1,.558-1.3l.621-.621A8.512,8.512,0,0,0,10.687,2a8.687,8.687,0,1,0,8.687,8.687,8.512,8.512,0,0,0-.558-3.041Z"
          transform="translate(0 -0.379)"
          fill="#4c5068"
        />
      </g>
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
  }
})
</script>
