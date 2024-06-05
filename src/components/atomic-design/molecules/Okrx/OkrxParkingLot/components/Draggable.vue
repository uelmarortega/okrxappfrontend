<template>
  <VueDraggableNext
    :class="(orientation == 'horizontal' ? 'horizontal' : 'list-group') + ' ' + className"
    :list="localList"
    :handle="handle"
    :draggable="'.item'"
    @end="emit('end', $event)"
    @choose="emit('choose', $event)"
    @add="emit('add', $event)"
    @sort="emit('sort', $event)"
    :move="move"
    :group="group"
    :sort="sort"
    animation="200"
    ghost-class="ghost"
    @change="updateSort"
  >
    <div
      class="item relative"
      :class="`${itemClass} ${itemsNoMarginBottom ? '' : 'mb-2'}`"
      v-for="(item, index) in localList"
      :key="identifierField ? item[identifierField] : index"
    >
      <slot name="body" v-bind="{ item, index }" />
      <div
        v-if="!hideHandle && sort"
        :class="handleButtonTop ? '' : 'translate-y-[-50%] top-[50%]'"
        :style="{ top: handleButtonTop }"
        class="active:cursor-grabbing cursor-grab hidden handle default-handle absolute bg-white rounded border translate-x-[-50%] p-[2px]"
      >
        <Fa :icon="['fas', 'grip-dots-vertical']" />
      </div>
    </div>
    <div v-if="$slots.footer" role="group" aria-label="Basic example" key="footer" class="_footer">
      <slot name="footer" />
    </div>
  </VueDraggableNext>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, watch } from 'vue'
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
  },
  group: {
    type: [String, Object]
  },
  move: {
    type: Function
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
    type: Boolean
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
    type: String
  },
  orientation: {
    type: String,
    default: 'vertical'
  }
})
const emit = defineEmits(['sorted', 'end', 'choose', 'add', 'sort','added','removed'])

const localList = ref<Array<any>>([])

function updateSort(event: any) {
  Object.keys(event).forEach((key) => {
    if (key === 'added') {
      emit('added', event.added)
    }
    if(key === 'removed') {
      emit('removed', event.removed)
    }
  })
  emit('sorted', localList.value)
}

watch(
  () => props.list,
  () => {
    localList.value = [...props.list]
  },
  { immediate: true }
)
</script>
<style scoped lang="scss">
.ghost {
  opacity: 0.8;
  background: #c8ebfb;
}

.item:hover > .default-handle {
  display: block;
}

.horizontal {
  display: inline-block;

  .item {
    display: inline-block;
    vertical-align: top;
  }
}
</style>
