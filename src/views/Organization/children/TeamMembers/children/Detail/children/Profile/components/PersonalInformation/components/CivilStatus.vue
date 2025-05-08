<template>
  <div class="relative">
    <label class="mb-1 text-gray-600 dark:text-black-400">Civil Status</label>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px]" />
      </div>
      <FormSelect
        :size="'sm'"
        class="w-[150px]"
        :options="useMemberUtility().civilStatus"
        :style="2"
        :model-value="convertInitialValue(form.civil_status)"
        :for="'civil_status'"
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

const convertInitialValue = (value: any) => {
  if (value === null) {
    return '--'
  }
  return value
}

const form = ref<Form>(
  new Form({
    civil_status: null
  })
)

function updateProfile(value: any) {
  if (value.for === 'civil_status') {
    ;(form.value.civil_status = value.value),
      profileStore().patch(props.profile.profile_id, form.value).then(() => {
        useToast().success('Civil Status has been updated successfully.',{position: 'top-right'})
      })
  }
}
onMounted(async () => {
  form.value.fill(props.profile)
})
</script>
