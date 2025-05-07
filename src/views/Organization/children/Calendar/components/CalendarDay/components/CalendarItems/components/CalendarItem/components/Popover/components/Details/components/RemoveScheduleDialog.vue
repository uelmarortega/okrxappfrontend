<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded w-[500px] dark:bg-black-700">
      <div class="flex items-center border-b px-4 py-4 dark:border-b-gray-600">
        <p class="text-gray-900 dark:text-white">Remove Schedule</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400 dark:hover:text-white" @click="hide" />
      </div>

      <div class="p-4">
        <label for="" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          What do you need to remove?
        </label>
        <div class="mt-3">
          <Radio v-model="deleteOption" :value="'schedule-only'" label="Delete Schedule Only" />
          <Radio v-model="deleteOption" :value="'scheduleable-also'"
            :label="'Delete ' + scheduleName()" />
        </div>
      </div>
      <div class="flex items-center justify-between pb-3 px-4">
        <button type="button" @click="hide" class="text-gray-400 px-3 py-1.5 text-base rounded dark:text-black-400">
          Cancel
        </button>
        <button class="text-white bg-primary px-3 py-1.5 text-base rounded" @click="submit">
          Save
        </button>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, capitalize } from 'vue';
import { Radio } from 'flowbite-vue'

// stores
import { scheduleStore } from '@/stores/schedule/schedule';

// custom types 
import type { Schedule } from '@/types/Schedule/Schedule';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  },
})

// state
const deleteOption = ref('schedule-only')
const modal = ref<InstanceType<typeof Modal>>()

// functions
function show() {
  modal.value?.show()
}
function hide() {
  modal.value?.hide()
}
function submit() {
  scheduleStore().delete(props.schedule.schedule_id, {
    delete_option: deleteOption.value
  }, null, true)
}

function scheduleName() {
   if (props.schedule.scheduleable_type === 'one_on_one') {
    return '1on1'
   }

   if (props.schedule.scheduleable_type === 'win_win_report') {
    return 'Win:Win Agreement'
   }

   return capitalize(props.schedule.scheduleable_type)
}

defineExpose({
  show,
})
</script>