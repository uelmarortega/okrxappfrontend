<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded w-[300px]">
      <div class="flex items-center border-b px-4 py-4">
        <p class="text-gray-900">Set Due Date</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <div class="px-4 pt-3">
        <datepicker calendar-class="hideTopBar !shadow-none !w-full border" v-model="date" :inline="true" name="due_date"
          :format="'yyyy-MM-dd'">
        </datepicker>
      </div>

      <div class="text-center py-2">
        <button :disabled="!date" class="text-white bg-primary px-3 py-1.5 text-base rounded" @click="submit">
          Submit
        </button>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, onMounted, watch } from 'vue'
// @ts-ignore
import Datepicker from 'vuejs3-datepicker'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const date: any = ref(null)
const modal: any = ref(null)

function show() {
  modal.value.show()
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function submit() {
  props.form.due_date = date
  hide()
}

onMounted(() => {
  date.value = new Date
})

watch(
  () => props.form.due_date,
  () => {
    props.form.due_date = useDateFormatter().formatDate(props.form.due_date, 'yyyy-MM-dd')
  },
  { immediate: true }
)

defineExpose({
  show,
  hide
})
</script>

<style>
.hideTopBar .vuejs3-datepicker__calendar-topbar {
  display: none;
}
</style>
