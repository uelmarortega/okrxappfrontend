<template>
  <div class="px-1">
    <FormSelect
      :size="'sm'"
      :model-value="convertInitialValueYear(form.birth_year)"
      :options="
        useGenerateOptions().generateOptionOneDimention(
          useGenerateDates().generateYearsFromCurrent('1950'),
          'Year'
        )
      "
      :style="3"
      @update:model-value-form-select="updateProfile"
      :for="'year'"
    ></FormSelect>
  </div>
</template>
<script setup lang="ts">
//npm dependencies
import { type PropType, ref, onMounted } from 'vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//utility
import useGenerateOptions from '@/composables/utils/useGenererateOptions'
import useGenerateDates from '@/composables/utils/useGenereteDates'

//relative components
import FormSelect from '../../../../../../../components/FormSelect.vue'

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
    birth_year: ''
  })
)

const convertInitialValueYear = (value: any) => {
  if (value === null) {
    return 'Year'
  }
  return value
}

const emits = defineEmits(['showSpinner', 'updateValueYear'])

function updateProfile(value: any) {
  emits('showSpinner', true)
  if (value.for === 'year') {
    form.value.birth_year = value.value
    profileStore()
      .patch(props.profile.profile_id, form.value)
      .then(() => {
        emits('updateValueYear', value.value)
        emits('showSpinner', false)
        useToast().success('Birthdate has been updated successfully.',{position: 'top-right'})
      })
  }
}

onMounted(async () => {
  form.value.fill(props.profile)
})
</script>
