<template>
  <VueDraggableNext :class="className" :list="localList" :handle="handle" :draggable="'.item'" @end="emit('end', $event)"
    @choose="emit('choose', $event)" @add="emit('add', $event)" @sort="emit('sort', $event)" :move="move" :group="group"
    :sort="sort" animation="200" ghost-class="ghost" @change="updateSort">
    <div class="item group relative" :class="`${itemClass} ${itemsNoMarginBottom ? '' : 'mb-2'}`"
      v-for="(item, index) in localList" :key="identifierField ? item[identifierField] : index">
      <div v-if="!hideHandle"
        :class="handleButtonTop ? '' : 'translate-y-[-50%] top-[50%]'"
        :style="{ top: handleButtonTop }"
        class="z-10 active:cursor-grabbing cursor-grab group-hover:block hidden  handle absolute bg-white rounded border translate-x-[-50%] p-[2px]">
        <Fa :icon="['fas', 'grip-dots-vertical']" />
      </div>
      <slot name="body" v-bind="{ ...item, index }" />
    </div>
  </VueDraggableNext>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, watch } from 'vue';
import { VueDraggableNext } from 'vue-draggable-next'

const props = defineProps({
  list: {
    type: Array,
    required: true
  },
  handle: {
    type: String,
    default: '.handle'
  },
  identifierField: {
    type: String,
    default: 'id'
  },
  group: {
    type: [String, Object],
  },
  move: {
    type: Function,
  },
  sort: {
    default: true
  },
  hideHandle: {
    type: Boolean,
    default: false
  },
  itemClass: {
    type: String,
    required: false
  },
  noPleaseHolder: {
    type: Boolean,
  },
  className: {
    type: String,
    required: false
  },
  dragButtonTop: {
    type: String,
    default: '50%'
  },
  itemsNoMarginBottom: {
    type: Boolean
  },
  handleButtonTop: {
    type: String,
  },
})
const emit = defineEmits(['sorted', 'end', 'choose', 'add', 'sort'])

const localList = ref(<any>[])

function updateSort() {
  emit('sorted', localList.value)
}

watch(() => props.list, () => {
  localList.value = [...props.list]
}, { immediate: true })
</script>
<style scoped lang="scss">
.ghost {
  opacity: 0.8;
  background: #c8ebfb;
}
</style>