<template>
  <div>
    <div class="py-2">
      <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
        Name
      </label>
      <FormInput :form="form" field="title" />
    </div>

    <div class="py-2">
      <label for="participants" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
        Participants
      </label>
      <Participants :form="form" :participants="participants" />
    </div>

    <DateTime :form="form" />
    <div class="py-2">
      <label class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400"> Frequency </label>
      <Frequency :form="form" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { onMounted } from 'vue'

// store
import { authStore } from '@/stores/auth'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'

// relative components
import Participants from './components/Participants/index.vue'
import DateTime from '../../../../../DateTime/index.vue'
import ScheduleFrequency from '@/enum/modules/schedule/ScheduleFrequency'
import useDays from '@/composables/utils/Schedule/useDays'

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  participants: {
    type: Object,
    required: true
  }
})

onMounted(() => {
  props.participants.users = [
    {
      user: authStore().user,
      role: 'leader'
    }
  ]

  props.form.is_recurring = true
  props.form.frequency = ScheduleFrequency.Week
  props.form.frequency_number = 1
  props.form.frequency_days = useDays().weekDays.value
})
</script>
