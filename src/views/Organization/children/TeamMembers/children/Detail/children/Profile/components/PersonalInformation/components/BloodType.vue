<template>
  <div class="relative">
    <p class="mb-1 text-gray-600 dark:text-black-400">Blood Type</p>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px]" />
      </div>
      <FormSelect
        :size="'sm'"
        :options="useMemberUtility().bloodType"
        :style="2"
        :model-value="convertInitialValue(form.blood_type)"
        :for="'blood_type'"
        @update:modelValueFormSelect="updateProfile"
      ></FormSelect>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//related component
import FormSelect from '../../../../../components/FormSelect.vue'

//type
import type { Profile } from '@/types/Profile/Profile'

//store
import { profileStore } from '@/stores/profile'

const props = defineProps({
  profile: {
    type: Object as PropType<Profile>,
    required: true
  }
})
const form = ref<Form>(
  new Form({
    blood_type: ''
  })
)

const convertInitialValue = (value: any) => {
  if (value === null) {
    return '--'
  }
  return value
}

function updateProfile(value: any) {
  if (value.for === 'blood_type') {
    form.value.blood_type = value.value
    profileStore().patch(props.profile.profile_id, form.value).then(() => {
      useToast().success('Blood type has been updated successfully.',{position: 'top-right'})
    })
  }
}

onMounted(async () => {
  form.value.fill(props.profile)
})
</script>
