<template>
  <button @click="submit" class="rounded-full h-[25px] w-[25px] bg-white border">
    <Fa v-if="form.is_children_visible" :icon="['fal', 'chevron-up']" />
    <Fa v-else :icon="['fal', 'chevron-down']" />
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch } from 'vue'

// types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'
import Form from '@/lib/Form'
import { okrxDisplayStore } from '@/stores/okrx/okrx_display'

const props = defineProps({
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    is_children_visible: null
  })
)

// functions
function submit() {
  form.value.is_children_visible = !form.value.is_children_visible
  okrxDisplayStore().patch(props.okrxDisplay.okrx_display_id, form.value, null, true)
}

watch(
  () => props.okrxDisplay.is_children_visible,
  () => {
    form.value.is_children_visible = props.okrxDisplay.is_children_visible
  },
  { immediate: true }
)
</script>
