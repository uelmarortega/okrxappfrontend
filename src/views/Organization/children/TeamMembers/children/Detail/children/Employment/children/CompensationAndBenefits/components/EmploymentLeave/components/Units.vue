<template>
    <FormSelect
        :size="'sm'"
        :options="useMemberUtility().getUnitsOptions"
        :widthSize="'w-[80px] px-[2px]'"
        :style="2"
        :model-value="convertValue(form.units)"
        :for="'units'"
        @update:modelValueFormSelect="updateEmploymentLeave"
    />
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue'

//related components
import FormSelect from '../../../../../../../components/FormSelect.vue'

//type
import type { EmploymentLeave } from '@/types/Employment/EmploymentLeave'
//store
import { employmentLeaveStore } from '@/stores/employment/employment_leaves'

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'


const props = defineProps({
  employmentLeave: {
    type: Object as PropType<EmploymentLeave>,
    required: true
  }
})

const emits = defineEmits(['showSpiner'])

const form = ref<Form>(
  new Form({
    units: null
  })
)

function convertValue(value: any) {
  return value === null ? '--' : value
}

function updateEmploymentLeave(value:any){
    emits('showSpiner', true)
    if (value.for === 'units') {
        form.value.units = value.value === '--' ? null : value.value
        employmentLeaveStore().patch(props.employmentLeave?.employment_leave_id,form.value).then(()=>{
        emits('showSpiner', false)
        })
  }
}

onMounted(() =>{
    form.value.fill(props.employmentLeave)
})


</script>