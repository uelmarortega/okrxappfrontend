<template>
  <IconSvg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      :width="width"
      :height="height"
      viewBox="0 0 17 13.548"
      :class="$attrs.class"
    >
      <g id="icon-one_on_one" data-name="Group 2580" transform="translate(0.5 0.636)">
        <path
          id="Icon_material-plus-one"
          data-name="Icon material-plus-one"
          d="M21.75,8.531v1.738L24.1,9.791v10.12h1.881V7.5Z"
          transform="translate(-21.75 -7.5)"
          fill="#4c5068"
          stroke="#4c5068"
          stroke-width="1"
        />
        <path
          id="Icon_material-plus-one-2"
          data-name="Icon material-plus-one"
          d="M21.75,8.531v1.738L24.1,9.791v10.12h1.881V7.5Z"
          transform="translate(-9.983 -7.5)"
          fill="#4c5068"
          stroke="#4c5068"
          stroke-width="1"
        />
        <circle
          id="Ellipse_626"
          data-name="Ellipse 626"
          cx="1.687"
          cy="1.687"
          r="1.687"
          transform="translate(6.886 3.084)"
          fill="#4c5068"
        />
        <circle
          id="Ellipse_627"
          data-name="Ellipse 627"
          cx="1.687"
          cy="1.687"
          r="1.687"
          transform="translate(6.886 8.829)"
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
  height: {
    type: String,
    default: '17'
  },
  width: {
    type: String,
    default: '13.548'
  }
})
</script>
