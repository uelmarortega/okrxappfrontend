<template>
  <div class="w-[130px]">
    <DatePicker format="dd MMM yyyy" placeholder="--" id="next_accrual" @day-click="updateEmploymentLeave" :form="form"
      field="next_accrual" />
  </div>
</template>
<script setup lang="ts">
//npm
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import { ref, onMounted, type PropType } from 'vue'
import { format } from 'date-fns'

//type
import type { EmploymentLeave } from '@/types/Employment/EmploymentLeave'
//store
import { employmentLeaveStore } from '@/stores/employment/employment_leaves'

const props = defineProps({
  employmentLeave: {
    type: Object as PropType<EmploymentLeave>,
    required: true
  }
})

const showDatePicker = ref(false)
const form = ref<Form>(
  new Form({
    next_accrual: null
  })
)

const emits = defineEmits(['showSpiner'])

function updateEmploymentLeave() {
  showDatePicker.value = false
  emits('showSpiner', true)
  form.value.next_accrual = format(new Date(form.value.next_accrual), 'yyyy-MM-dd')
  employmentLeaveStore().patch(props.employmentLeave?.employment_leave_id, form.value).then(() => {
    emits('showSpiner', false)
  })
}

onMounted(async () => {
  form.value.fill(props.employmentLeave)
})
</script>