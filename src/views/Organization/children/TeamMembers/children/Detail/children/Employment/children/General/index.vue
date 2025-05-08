<template>
  <div
    class="w-full mx-auto py-[50px] px-60"
    v-if="employmentProfile"
    v-permission="'Team Members.view-all|Team Members.view-own'"
  >
    <p class="sub-content-label mb-1 text-black-900 font-semibold text-[15px] dark:text-white">General Details</p>
    <span class="text-gray-600 dark:text-black-400"
      >Only authorized administrators have the ability to edit these fields.</span
    >
    <GeneralDetails
      :employment-profile="employmentProfile"
      :current_member="current_member"
      v-if="current_member"
    />
    <p class="sub-content-label mb-0 text-black-900 font-semibold text-[15px] dark:text-black-400">Client Details</p>
    <ClientDetails :employment-profile="employmentProfile" />
    <p class="sub-content-label mb-3 text-black-900 font-semibold text-[15px] dark:text-black-400">
      Set-up and Accessibility
    </p>
    <SetUpAndAccessibilty :employment-profile="employmentProfile" />
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, computed, onMounted } from 'vue'

//related components
import GeneralDetails from './components/GeneralDetails/index.vue'
import ClientDetails from './components/ClientDetails/index.vue'
import SetUpAndAccessibilty from './components/Set-upAndAccessibility/index.vue'

//type
import type { User } from '@/types/User/User'

//store
import { employmentProfileStore } from '@/stores/employment/employment_profiles'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const form = ref<Form>(
  new Form({
    user_id: '',
    work_email: ''
  })
)

const employmentProfile = computed(() => {
  let entry = employmentProfileStore().entries.find(
    (user: any) => user.user_id == props.current_member.user_id
  )
  return entry ? entry : props.current_member?.employment_profile
})

function storeGeneral() {
  if (!props.current_member?.employment_profile) {
    form.value.fill(props.current_member)
    form.value.work_email = props.current_member?.email
    employmentProfileStore().post(form.value)
  }
}

onMounted(async () => {
  storeGeneral()
})
</script>
