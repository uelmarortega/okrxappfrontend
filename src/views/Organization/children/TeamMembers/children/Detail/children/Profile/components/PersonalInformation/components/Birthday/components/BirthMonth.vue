<template>
  <div class="px-1">
    <FormSelect
      :size="'sm'"
      :model-value="convertInitialValueMonth(convertMonth(form.birth_month))"
      :options="
        useGenerateOptions().generateOptionOneDimention(useGenerateDates().monthShort, 'Month')
      "
      :style="3"
      @update:model-value-form-select="updateProfile"
      :for="'month'"
    />
  </div>
</template>
<script setup lang="ts">
//npm dependencies
import { type PropType, ref, onMounted } from 'vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//utility
import useGenerateOptions from '@/composables/utils/useGenererateOptions'

//related components
import FormSelect from '../../../../../../../components/FormSelect.vue'

//type
import type { Profile } from '@/types/Profile/Profile'

//store
import { profileStore } from '@/stores/profile'
import useGenerateDates from '@/composables/utils/useGenereteDates'

const props = defineProps({
  profile: {
    type: Object as PropType<Profile>,
    required: true
  }
})

const form = ref<Form>(
  new Form({
    birth_month: ''
  })
)

const emits = defineEmits(['showSpinner', 'updateValueMonth'])

function updateProfile(value: any) {
  emits('showSpinner', true)
  if (value.for === 'month') {
    form.value.birth_month = (useGenerateDates().monthShort.indexOf(value.value) + 1)
      .toString()
      .padStart(2, '0')
    profileStore()
      .patch(props.profile.profile_id, form.value)
      .then(() => {
        emits('updateValueMonth', form.value.birth_month)
        emits('showSpinner', false)
        useToast().success('Birthdate has been updated successfully.',{position: 'top-right'})
      })
  }
}

const convertInitialValueMonth = (value: any) => {
  if (value === null) {
    return 'Month'
  }
  return value
}

const convertMonth = (value: any) => {
  if (value !== null) {
    return useGenerateDates().monthShort[value - 1]
  }
  return value
}

onMounted(async () => {
  form.value.fill(props.profile)
})
</script>
