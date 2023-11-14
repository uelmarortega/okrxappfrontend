<template>
  <div class="relative agenda-item">
    <RemoveBtn :actionItem="actionItem" class="absolute right-3 top-2 remove-btn" />
    <FormInput
      @change="submit"
      :inputClass="'text-sm'"
      :form="form"
      field="title"
      placeholder="Write Action Item"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch } from 'vue'

// stores
import { actionItemStore } from '@/stores/macro/action_item'

// types
import type { ActionItem } from '@/types/Macro/ActionItem'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

// relative components
import RemoveBtn from './components/RemoveBtn.vue'

const props = defineProps({
  actionItem: {
    type: Object as PropType<ActionItem>,
    required: true
  }
})

// states
const form = ref<Form>(
  new Form({
    title: null
  })
)
let abortController: AbortController

// methods
function submit() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  actionItemStore().patch(props.actionItem.action_item_id, form.value, abortController, true)
}

watch(
  () => props.actionItem.title,
  () => {
    form.value.fill(props.actionItem)
  },
  { immediate: true }
)
</script>
<style scoped lang="scss">
.agenda-item {
  .remove-btn {
    display: none;
  }

  &:hover {
    .remove-btn {
      display: block;
    }
  }
}
</style>
