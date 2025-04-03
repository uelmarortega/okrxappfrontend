<template>
  <div
    class="w-full mx-auto py-[50px] px-60"
    v-permission="'Team Members.view-all|Team Members.view-own'"
  >
    <p class="sub-content-label mb-1 text-black-900 font-semibold text-[15px] dark:text-white">Resignation</p>
    <span class="text-gray-600 dark:text-black-400"
      >Only authorized administrators have the ability to edit these fields.</span
    >
    <div class="w-full mt-6" v-if="employmentOffboarding">
      <div class="w-full flex mb-6">
        <div class="w-1/2 relative">
          <DateTendered :employment-offboarding="employmentOffboarding" />
        </div>
        <div class="w-1/2 relative">
          <EffectDate :employment-offboarding="employmentOffboarding" />
        </div>
      </div>
      <div class="w-full flex mb-6">
        <div class="w-1/2 relative">
          <ResignationType :employment-offboarding="employmentOffboarding" />
        </div>
        <div class="w-1/2 relative">
          <ReasonForLeaving
            :employment-offboarding="employmentOffboarding"
            @getValueReasonForLeaving="receiveValue"
            @setValueReasonForLeaving="setValueReason"
          />
        </div>
      </div>
      <div class="w-full flex">
        <div class="w-1/2 relative">
          <OtherReason
            :employment-offboarding="employmentOffboarding"
            :reasonForLeaving="reasonForLeaving"
            ref="otherReason"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, computed, ref, onMounted } from 'vue'

//related components
import DateTendered from './components/DateTendered.vue'
import EffectDate from './components/EffectDate.vue'
import ResignationType from './components/ResignationType.vue'
import ReasonForLeaving from './components/ReasonForLeaving.vue'
import OtherReason from './components/OtherReason.vue'

//store
import { employmentOffboardingStore } from '@/stores/employment/employment_offboarding'

const props = defineProps({
  current_member: {
    type: Object as PropType<any>,
    default: null
  }
})

const otherReason = ref()

const employmentOffboarding = computed(() => {
  let entry = employmentOffboardingStore().entries.find(
    (user: any) => user.user_id == props.current_member.user_id
  )
  return entry ? entry : props.current_member?.employment_offboarding
})

const reasonForLeaving = ref('')

const form = ref<Form>(
  new Form({
    user_id: ''
  })
)

function storeOffboarding() {
  if (!props.current_member?.employment_offboarding) {
    form.value.fill(props.current_member)
    employmentOffboardingStore().post(form.value)
  }
}

function receiveValue(value: any) {
  reasonForLeaving.value = value
  otherReason.value.updateFormReason(value)
}

function setValueReason(value: any) {
  reasonForLeaving.value = value
  otherReason.value.updateFormReason(value)
}

onMounted(async () => {
  storeOffboarding()
})
</script>
