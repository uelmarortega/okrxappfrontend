<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white rounded flex dark:bg-black-700">
      <div class="flex-1 flex flex-col">
        <div class="flex items-center px-4 py-4">
          <p class="font-bold dark:text-white">
            Edit Reel
          </p>
          <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
        </div>
        <div class="grow relative flex flex-col">
          <div class="border-b flex px-3 dark:border-b-gray-600">
            <div @click="view = 'details'" :class="view == 'details' ? 'text-primary border-b border-primary dark:text-white dark:border-white' : 'dark:text-black-400'"
              class="cursor-pointer py-2 px-3">
              Details
            </div>
            <div @click="view = 'visibility'" :class="view == 'visibility' ? 'text-primary border-b border-primary dark:text-white dark:border-white' : 'dark:text-black-400'"
              class="cursor-pointer py-2 px-3">
              Visibility
            </div>
            <div @click="view = 'display'" :class="view == 'display' ? 'text-primary border-b border-primary dark:text-white dark:border-white' : 'dark:text-black-400'"
              class="cursor-pointer py-2 px-3">
              Display
            </div>
          </div>

          <Details v-if="view == 'details'" :form="form" :reel="reel" />
          <Visibility v-else-if="view == 'visibility'" :form="form" :reel="reel" />
          <Display v-else-if="view == 'display'" :form="form" :reel="reel" />
        </div>
        <div class="flex p-3 border-t dark:border-t-gray-600">
          <div>
            <button @click="hide" class="p-2 text-gray-500">
              Close
            </button>
          </div>
          <div class="ml-auto">
            <Button class="py-[0.5rem]" :disabled="form.busy" @click="submit">
              <div class="flex">
                <Spinner color="purple" v-if="form.busy" class="mr-3" />
                Save
              </div>
            </Button>
          </div>
        </div>
      </div>
      <div class="w-[400px] relative h-[710px]">
        <ReelPreview :reel="reel" :form="form" />
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// types
import type { Reel } from '@/types/Reel/Reel'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import ReelPreview from './components/ReelPreview.vue'
import Details from './components/Details.vue'
import Visibility from './components/Visibility.vue'
import Display from './components/Display.vue'
import { format, parseISO } from 'date-fns'
import { reelStore } from '@/stores/reel/reel'

const props = defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  }
})

// state
const modal = ref<typeof Modal>()
const form = ref<Form>(new Form({
  title: null,
  caption: null,
  status: null,

  // visibility
  schedule: null,
  scheduled_at: null,
  scheduled_at_date: null,
  scheduled_at_time: null,

  // display
  enable_caption: null,
  object_fit: null,
}))
const view = ref<'details' | 'visibility' | 'display'>('details')

// methods
function show() {
  if (modal.value) {
    view.value = 'details'
    form.value.fill(props.reel)

    if (props.reel.scheduled_at) {
      const date = new Date(parseInt(props.reel.scheduled_at))

      form.value.scheduled_at_date = format(date, 'yyyy-MM-dd')
      form.value.scheduled_at_time = format(date, 'HH:mm')
    }
    modal.value.show()
  }
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}
function setSchedule() {
  try {
    form.value.scheduled_at = parseISO(form.value.scheduled_at_date + ' ' + form.value.scheduled_at_time).getTime()
  } catch (e) { console.error(e) }
}

function submit() {
  setSchedule()

  reelStore().patch(props.reel.reel_id, form.value)
    .then(() => {
      hide()
    })
}

defineExpose({
  show,
  hide
})
</script>
