<template>
  <label class="mb-3 text-gray-600 dark:text-black-400">Leadership Coach</label>
  <UserSearchSelect ref="selectSearch" :placeholder="'Select Coach'" :input-class="'pl-[50px] h-[40px]'"
    :inputWidth="'w-[222px]'" :query="query" :store="userStore()" :show-avatar="true" :display-text="displayText"
    :inputValue="'full_name'" @removeItem="deleteCoach" :for="'leadership_coach'" @setSelectedItem="updateSelected"
    :expected-value="'user_id'" :initial-value="coachedData"
    :disabled="!usePermission().hasPermission('Team Members.update-all')" />
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, computed, onMounted } from 'vue'
import Swal from 'sweetalert2'
import { useToast } from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//store
import { userStore } from '@/stores/user'
import { employmentProfileStore } from '@/stores/employment/employment_profiles'

//related components
import UserSearchSelect from '../../../../../../../components/SearchSelect.vue'

//type
import type { EmploymentProfile } from '@/types/Employment/EmploymentProfile'

//use
import usePermission from '@/composables/usePermission'

const props = defineProps({
  employmentProfile: {
    type: Object as PropType<EmploymentProfile>,
    required: true
  }
})

const query = computed(() => {
  return {
    eager_loads: ['profile', 'positions']
  }
})

const form = ref<Form>(
  new Form({
    result_coach: {}
  })
)

const selectSearch = ref()

const displayText = ref(['full_name', 'position'])
const currentSelectedCoach = computed(() => employmentProfileStore().currentSelectedCoach)

const coachedData = computed(() => {
  if (currentSelectedCoach.value) {
    return currentSelectedCoach.value
  } else {
    return props.employmentProfile?.results_coach
  }
})

function deleteCoach(value: any) {
  if (value.for === 'leadership_coach') {
    Swal.fire({
      title: `Unassign Results Coach`,
      text: 'Are you sure?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#df4740',
      cancelButtonColor: '#e8e8e8',
      confirmButtonText: 'Confirm',
      cancelButtonText: "<p style='color:#555; font-weight: bold'> Cancel </p>",
      customClass: {
        actions: 'my-actions',
        cancelButton: 'order-1 right-gap',
        confirmButton: 'order-2'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        selectSearch.value.removeSuccess()
        form.value.result_coach = null
        employmentProfileStore().currentSelectedCoach = null
        employmentProfileStore().patch(props.employmentProfile?.employment_profile_id, form.value).then(() => {
          useToast().success('Leadership Coach has been unassigned.', { position: 'top-right' })
        })
      }
    })
  }
}

function updateSelected(value: any, data: any) {
  if (value.for === 'leadership_coach') {
    form.value.result_coach = value.value
    employmentProfileStore().currentSelectedCoach = data
    employmentProfileStore().patch(props.employmentProfile?.employment_profile_id, form.value).then(() => {
      useToast().success('Leadership Coach has been assigned.', { position: 'top-right' })
    })
  }
}

onMounted(async () => {
  form.value.fill(props.employmentProfile)
})
</script>

<style lang="scss">
.my-actions {
  margin-right: 25px;
}

.order-1 {
  order: 1;
}

.order-2 {
  order: 2;
}
</style>
