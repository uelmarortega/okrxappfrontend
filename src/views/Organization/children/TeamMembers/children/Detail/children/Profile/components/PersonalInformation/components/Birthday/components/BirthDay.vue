<template>
  <div class="px-1">
    <FormSelect
      :size="'sm'"
      :model-value="convertInitialValueDay(form.birth_day)"
      :options="
        useGenerateOptions().generateOptionOneDimention(
          useGenerateDates().generateDaysofMonth(
            profile?.birth_year ? profile?.birth_year : '1950',
            profile?.birth_month ? profile?.birth_month : '01'
          ),
          'Day'
        )
      "
      :style="3"
      :for="'day'"
      @update:model-value-form-select="updateProfile"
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

//related components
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

const convertInitialValueDay = (value: any) => {
  if (value === null) {
    return 'Day'
  }
  return value
}

const emits = defineEmits(['showSpinner', 'updateBirthDay'])

const form = ref<Form>(
  new Form({
    birth_day: ''
  })
)

function updateProfile(value: any) {
  emits('showSpinner', true)
  if (value.for === 'day') {
    form.value.birth_day = value.value
    profileStore()
      .patch(props.profile.profile_id, form.value)
      .then(() => {
        emits('showSpinner', false)
        emits('updateBirthDay', value.value)
        useToast().success('Birthdate has been updated successfully.',{position: 'top-right'})
      })
  }
}

onMounted(async () => {
  form.value.fill(props.profile)
})
</script>
