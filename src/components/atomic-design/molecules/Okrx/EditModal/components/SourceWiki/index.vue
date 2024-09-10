<template>
  <div class="mx-auto max-w-[800px] p-4 pt-10 pb-6">
    <h2 class="font-semibold text-lg">SourceWiki SOP</h2>

    <div class="mt-8">
      <div class="space-y-3">
        <label for="sop_url" class="text-md font-semibold">
          Add SourceWiki SOP Link
        </label>
        <div class="w-full flex items-center space-x-3">
          <FormInput ref="sop_input" type="url" :readonly="! isEditing" id="sop_url" placeholder="https://thesource.wiki" :form="form" field="sop_link" class="grow" />
          <a v-if="okrx.sop_link" :href="okrx.sop_link" target="_blank">
            <Fa :icon="['fal', 'arrow-up-right-from-square']" class="font-bold cursor-pointer text-gray-800" v-tippy="'Go to link'" />
          </a>
          <button type="button" @click="isEditing = true">
            <Fa :icon="['fal', 'pen']" v-if="okrx.sop_link" class="font-bold cursor-pointer text-gray-800 outline-none focus:outline-none focus:ring-0" v-tippy="'Edit'" />
          </button>
        </div>
      </div>
      <button 
        v-if="!okrx.sop_link || isEditing" 
        type="button" 
        @click="save" 
        class="w-30 block ml-auto mr-0 mt-6 py-1 px-4 bg-blue-500 hover:bg-blue-800 rounded text-white text-center disabled:bg-blue-50"
      >
        Save
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { onMounted, ref, watch, type PropType } from 'vue'

// components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// store
import { okrxStore } from '@/stores/okrx/okrx'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const form = ref<Form>(
  new Form({
    sop_link: null
  })
)

const isEditing = ref(false)
const sop_input = ref()

function save() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
    .then((data: any) => {
      if (data.sop_link === null || data.sop_link === "") {
        toast.success('Successfully removed the SOP link.', {
          position: 'top-right',
        })
      } else {
        toast.success('Successfully updated the SOP link.', {
          position: 'top-right',
        })
      }
    })
    .catch(() => {
      toast.error('Failed to add SourceWiki SOP link.', {
        position: 'top-right',
      })
    })
}

watch(
  () => props.okrx.sop_link,
  (sop_link) => {
    if (sop_link === null || sop_link === "") {
      isEditing.value = true
    } else {
      isEditing.value = false
    }
  }
)

watch(
  isEditing,
  (is_editing) => {
    if (is_editing) {
      sop_input.value.focus()
    }
  }
)

onMounted(() => {
  form.value.fill(props.okrx)

  if (props.okrx.sop_link === null || props.okrx.sop_link === "") {
    isEditing.value = true
  }
})
</script>