<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 leading-normal">Report Overview</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Retro Name
        </label>
        <FormInput :form="form" field="name" />
      </div>
      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Description (optional)
        </label>
        <Textarea :form="form" field="description" />
      </div>
      <div class="space-y-2">
        <div class="flex items-start space-x-2">
          <div class="w-2/5 space-y-2">
            <label for="start_date" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Schedule
            </label>
            <div class="flex-grow">
              <DatePicker id="start_date" :form="form" field="start_date" :min-date="new Date()" />
            </div>
          </div>
          <div class="space-y-2">
            <label for="time_slot" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Time Slot
            </label>
            <div>
              <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
            </div>
          </div>
        </div>
      </div>
      <div class="space-y-2">
        <label for="facilitator" class="text-[.875rem] leading-normal text-gray-600 font-normal">Facilitator</label>
        <div class="grid grid-cols-3 items-center gap-1 border border-gray-300 rounded p-1" v-if="facilitators.length">
          <div class="flex items-center justify-between gap-x-2 bg-gray-200 px-2 py-1.5 rounded cursor-auto"
            v-for="facilitator in facilitators" :key="facilitator.user_id">
            <div class="flex items-center gap-x-1">
              <UserAvatar class="rounded-full" :size="40" :user="facilitator" />
              <div>
                <p class="text-base font-normal leading-normal text-gray-600">
                  {{ facilitator.profile?.full_name }}
                </p>
                <p class="text-sm font-normal leading-normal text-gray-600">
                  {{ facilitator.profile?.role }}
                </p>
              </div>
            </div>
            <div>
              <Fa :icon="['fal', 'times']" size="lg" class="text-red-500 cursor-pointer"
                @click="removeFacilitator(facilitator)" />
            </div>
          </div>
        </div>
        <SearchSelect ref="facilitatorSelect" label="Facilitators" @selectedItem="handleFacilitatorSelected"
          :exclude-user-ids="form.participants.map((participant: any) => participant.user_id)" />
        <HasError :form="form" field="participants" />
        <span class="text-gray-400 text-base font-normal">You can add multiple entries</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
// @ts-ignore
import { HasError } from 'vform/src/components/tailwind'

//vue
import { ref } from 'vue'

//types
import type { User } from '@/types/User/User'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const facilitatorSelect = ref<typeof SearchSelect | null>(null)
const facilitators = ref<User[]>([])

function handleFacilitatorSelected(user: User) {
  if (props.form.errors.has('participants')) {
    props.form.errors.clear('participants')
  }
  
  props.form.participants.push({ user_id: user.user_id, role: 'facilitator' })
  facilitators.value.push(user)
  facilitatorSelect.value?.clear()
}

function removeFacilitator(facilitator: User) {
  props.form.participants = props.form.participants.filter(
    (participant: { user_id: number }) => participant.user_id !== facilitator.user_id
  )

  facilitators.value = facilitators.value.filter((f) => f.user_id !== facilitator.user_id)
}
</script>
