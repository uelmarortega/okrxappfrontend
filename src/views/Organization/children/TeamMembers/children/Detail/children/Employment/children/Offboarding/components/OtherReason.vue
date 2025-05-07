<template>
  <div class="flex flex-col relative">
    <label class="mb-1 text-gray-600 dark:text-black-400">If reason is others, please specify:</label>
    <div class="flex flex-row">
      <div class="flex relative" v-if="form.busy && form.reason !== null">
        <spinner class="absolute left-[-21px]" />
      </div>
      <Textarea
        v-model="form.reason"
        :placeholder="'--'"
        class="p-1 custom-style"
        :disabled="enableReasonText"
        @change="updateEmploymentOffboarding"
      ></Textarea>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, type PropType, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//atom-component
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

//store
import { employmentOffboardingStore } from '@/stores/employment/employment_offboarding'

//type
import type { EmploymentOffboarding } from '@/types/Employment/EmploymentOffboarding'

//use
import usePermission from '@/composables/usePermission'

const props = defineProps({
  reasonForLeaving: {
    type: String,
    default: null
  },
  employmentOffboarding: {
    type: Object as PropType<EmploymentOffboarding>,
    default: null
  }
})

const enableReasonText = ref(true)

const form = ref<Form>(
  new Form({
    reason: null
  })
)

function updateEmploymentOffboarding() {
  employmentOffboardingStore().patch(
    props.employmentOffboarding?.employment_offboarding_id,
    form.value
  ).then(() => {
    if(form.value.reason){
      useToast().success('Reason has been updated successfully.',{position: 'top-right'})
    }
  }).catch(() => {
      useToast().error('Error in updating the field.',{position: 'top-right'})
    })
}

function updateFormReason(value: any) {
  if (usePermission().hasPermission('Team Members.update-all')) {
    if (value !== 'others') {
      enableReasonText.value = true
      form.value.reason = null
      updateEmploymentOffboarding()
    } else {
      enableReasonText.value = false
    }
  }
}

onMounted(async () => {
  form.value.fill(props.employmentOffboarding)
})

defineExpose({
  updateFormReason
})
</script>
<style scoped>
.custom-style {
  background-color: transparent;
  border: none;
  border-radius: 5px;
}
.custom-style:hover {
  background-color: ghostwhite;
}
.custom-style:focus {
  border-color: #4D11F6; /* Change the border color when in focus */
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25); /* Add a shadow when in focus */
}
</style>
