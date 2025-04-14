<template>
  <div class="flex items-center mr-1">
    <spinner class="inline-block" v-if="is_busy" />
    <input
      v-else
      id="default-checkbox"
      type="checkbox"
      value=""
      class="w-4 h-4 text-indigo-600 bg-white border-gray-300 rounded focus:ring-blue-300 dark:bg-black-600 dark:border-gray-600"
      @change="handleOkrxDisplay($event)"
      :checked="okrx_display != null"
    />
  </div>
</template>

<script setup lang="ts">
//components
import { Spinner } from 'flowbite-vue'

//utils
import { computed, ref, inject, type PropType } from 'vue'

// store
import { okrxDisplayStore } from '@/stores/okrx/okrx_display'

//types
import type { Okrx } from '@/types/Okrx/Okrx'
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const displayable = inject<{okrxDisplayableId: number, okrxDisplayableType: string}>('displayable')
const is_busy = ref(false)
const okrx_display = computed(() => {
  return okrxDisplayStore().entries.find(displayed_okrx => {
    return displayed_okrx.okrx_id === props.okrx.okrx_id && 
      displayed_okrx.okrx_displayable_type === displayable?.okrxDisplayableType &&
      displayed_okrx.okrx_displayable_id === displayable?.okrxDisplayableId
  })
})

function handleOkrxDisplay(event: Event) {
  is_busy.value = true
  const is_checked = (event.target as HTMLInputElement).checked
  if (is_checked) {
    addToDisplay()
  } else {
    if (okrx_display.value) {
      okrxDisplayStore()
        .delete(okrx_display.value.okrx_display_id)
        .catch((e) => {
          console.error('failed to remove okrx display', e)
        })
        .finally(() => is_busy.value = false)
    }
  }
}

function addToDisplay() {
  const type = props.okrx.okrxable_type === 'huddle' ? OkrxDisplayType.Team : OkrxDisplayType.User
  const owner_id = props.okrx.okrxable_type === 'user' ? props.okrx.okrxable_id : null

  if (displayable) {
    const sort_data = [{
      create_new: true,
      okrx_display_id: props.okrx.okrx_id + '-temporary',
      okrx_id: props.okrx.okrx_id,
      okrx_displayable_id: displayable.okrxDisplayableId,
      okrx_displayable_type: displayable.okrxDisplayableType,
      owner_id: owner_id,
      type: type,
      is_children_visible: true,
      children: [],
      order: 1,
    }]
  
    okrxDisplayStore().sort({
      sort_data,
    })
    .then(({ new_items }: any) => {
      okrxDisplayStore().merge(new_items)
      // remove temporary items
      sort_data.map(i => {
        if(i.create_new) {
          okrxDisplayStore().remove(i)
        }
      })
    })
    .catch((e) => {
      console.error('failed to add okrx display', e)
    })
    .finally(() => is_busy.value = false)
  } else {
    is_busy.value = false
  }
}
</script>