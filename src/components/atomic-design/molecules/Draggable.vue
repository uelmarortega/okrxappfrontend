<template>
  <VueDraggableNext :class="className" :list="localList" :handle="handle" :draggable="'.item'" @end="emit('end', $event)"
    @choose="emit('choose', $event)" @add="emit('add', $event)" @sort="emit('sort', $event)" :move="move" :group="group"
    :sort="sort" animation="200" ghost-class="ghost" @change="updateSort">
    <div class="item relative">
      <div class="handle">
        <!--  -->
      </div>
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
    default: false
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
  }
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