<template>
  <div class="flex items-center mr-1">
    <input
      id="default-checkbox"
      type="checkbox"
      value=""
      class="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-300"
      @change="handleOkrxDisplay($event)"
      :checked="okrx_display != null"
    />
  </div>
</template>

<script setup lang="ts">
//utils
import { computed, type PropType } from 'vue'
import useOkrxDisplaySort from '@/composables/utils/Okrx/OkrxDisplay/useOkrxDisplaySort'

// store
import { okrxDisplayStore } from '@/stores/okrx/okrx_display'

//types
import type { Okrx } from '@/types/Okrx/Okrx'
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxDisplayableId: {
    type: Number,
    required: true
  },
  okrxDisplayableType: {
    type: String,
    required: true
  }
})

const okrx_display = computed(() => {
  return okrxDisplayStore().entries.find(displayed_okrx => displayed_okrx.okrx_id === props.okrx.okrx_id)
})

function handleOkrxDisplay(event: Event) {
  const is_checked = (event.target as HTMLInputElement).checked
  if (is_checked) {
    addToDisplay()
  } else {
    if (okrx_display.value) {
      okrxDisplayStore().delete(okrx_display.value.okrx_display_id)
    }
  }
}

function addToDisplay() {
  const type = props.okrx.okrxable_type === 'huddle' ? OkrxDisplayType.Team : OkrxDisplayType.User
  const owner_id = props.okrx.okrxable_type === 'user' ? props.okrx.okrxable_id : null
  useOkrxDisplaySort().sort([props.okrx], props.okrxDisplayableId, props.okrxDisplayableType, type, owner_id)
}
</script>