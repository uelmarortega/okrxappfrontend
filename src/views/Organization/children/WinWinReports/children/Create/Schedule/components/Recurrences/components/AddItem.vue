<template>
  <div>
    <div @click="add"
      class="border border-dashed text-center p-5 rounded hover:!text-gray-800 cursor-pointer hover:border-solid bg-gray-50 dark:bg-black-800">
      <Fa :icon="['fas', 'plus']" class="text-gray-500 dark:text-black-400" />
      <div class="dark:text-white">
        Add Recurrence
      </div>
    </div>
    <OccurrenceModal :form="form" title="Add Occurrence" ref="addOccurrence" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// relative components
import OccurrenceModal from './OccurrenceModal.vue';

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  },
})

// refs
const addOccurrence = ref<InstanceType<typeof OccurrenceModal>>();

// functions
function createRandomString(num: number) {
  return [...Array(num)].map(() => Math.random().toString(36)[2]).join('')
}
function add() {
  addOccurrence.value?.show()
    .then((occurrence: any) => {
      props.form.recurrences.push({
        temp_id: createRandomString(10),
        ...occurrence
      })
    })
}
</script>