<template>
  <div
    class="mx-auto flex justify-center items-center relative rounded-full overflow-hidden border border-solid border-1"
    :class="[variant]"
  >
    <ImageContainer
      contain
      :class="[{ 'opacity-50': !isActive && !opacity }]"
      :height="height"
      :width="width"
      :src="imgSrc"
    />
  </div>
</template>

<script>
// common components
import ImageContainer from '@/components/atomic-design/molecules/ImageContainer.vue'

export default {
  props: {
    width: {
      type: String,
      default: '33px'
    },
    height: {
      type: String,
      default: '33px'
    },
    variant: {
      type: String,
      default: 'rounded-circle'
    },
    imgSrc: {
      type: String,
      default: ''
    },
    isActive: {
      type: Boolean,
      default: false
    },
    opacity: {
      type: Boolean,
      default: false
    }
  },
  components: {
    ImageContainer
  }
}
</script>

<style lang="scss" scoped>
.opacity-50 {
  opacity: 0.5;
}
.badge-selected {
  position: absolute;
  top: -5px;
  right: -5px;

  i {
    font-size: 10px;
  }
}
.cursor-pointer {
  cursor: pointer;
}
</style>
