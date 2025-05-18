<template>
  <div class="w-full mx-auto py-[50px] px-60"
    v-permission="'Team Members.view-all|Team Members.view-own'">
    <p class="sub-content-label mb-1 text-black-900 font-semibold text-[15px] dark:text-white">Compensation and Benefits</p>
    <span class="text-gray-600 dark:text-black-400"
      >Only authorized administrators have the ability to edit these fields.</span
    >
    <EmployeeLeaves :current_member="current_member" :employmentLeaves="employmentLeaves" />
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, onMounted, computed, ref} from 'vue'
// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
//related components
import EmployeeLeaves from './components/EmploymentLeave/index.vue'
//store
import { employmentLeaveStore } from '@/stores/employment/employment_leaves'




const props = defineProps({
  current_member: {
    type: Object as PropType<any>,
    default: null
  }
})

const currentDate = ref(new Date())

const employmentLeaves = computed(() => {
  let entry = employmentLeaveStore().entries.filter(
    (user: any) => user.user_id == props.current_member.user_id
  )
  return entry ? entry : props.current_member?.employment_leaves
})


const year = computed(() => {
    return currentDate.value.getFullYear()
})

const nextYear = computed(() => {
    return year.value + 1
})

const januaryFirst = computed(() => {
    return new Date(nextYear.value, 0, 1)
})

const formatNextAccrual = computed(() => {
    return useDateFormatter().formatDate(januaryFirst.value)
})

const formSickLeave = ref<Form>(
  new Form({
    leave_type: "Sick Leave",
    user_id:null,
    units: "credits",
    next_accrual: formatNextAccrual.value,
    earned: 0,
    approved: 0,
    balance: 0,
    pending_approval: "0 credits",
  })
)

const formVacationLeave = ref<Form>(
  new Form({
    leave_type: "Vacation Leave",
    user_id:null,
    units: "days",
    next_accrual: formatNextAccrual.value,
    earned: 0,
    approved: 0,
    balance: 0,
    pending_approval: "0 days",
  })
)

const formServiceIncentiveLeave = ref<Form>(
  new Form({
    leave_type: "Service Incentive Leave",
    user_id:null,
    units: "days",
    next_accrual: formatNextAccrual.value,
    earned: 0,
    approved: 0,
    balance: 0,
    pending_approval: "0 days",
  })
)

const formHolidayOffset = ref<Form>(
  new Form({
    leave_type: "Holiday Off-set",
    user_id:null,
    units: "days",
    next_accrual: formatNextAccrual.value,
    earned: 0,
    approved: 0,
    balance: 0,
    pending_approval: "0 days",
  })
)


function storeLeave(){
    employmentLeaveStore().post(formSickLeave.value)
    employmentLeaveStore().post(formVacationLeave.value)
    employmentLeaveStore().post(formServiceIncentiveLeave.value)
    employmentLeaveStore().post(formHolidayOffset.value)
}

onMounted(() => {
    if(employmentLeaves.value.length === 0){
        formSickLeave.value.user_id = props.current_member.user_id
        formVacationLeave.value.user_id = props.current_member.user_id
        formServiceIncentiveLeave.value.user_id = props.current_member.user_id
        formHolidayOffset.value.user_id = props.current_member.user_id
        storeLeave()
    }
    setInterval(() => {
        currentDate.value = new Date
    }, 86400000)

})

</script>
