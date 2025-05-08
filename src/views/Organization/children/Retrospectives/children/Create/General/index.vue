<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 leading-normal dark:text-white">Report Overview</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Retro Name
        </label>
        <FormInput :form="form" field="name" />
      </div>
      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Description (optional)
        </label>
        <FormTextarea :form="form" field="description" />
      </div>
      <div class="space-y-2">
        <Schedule :form="form" />
        <!-- <div class="flex items-start space-x-2">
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
        </div> -->
      </div>
      <div class="space-y-2">
        <label for="facilitator" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Facilitator</label>
        <div class="grid grid-cols-2 items-center gap-1 border border-gray-300 rounded p-1 dark:border-gray-600" v-if="form.facilitators.length">
          <div class="flex items-center justify-between gap-x-2 bg-gray-200 px-2 py-1.5 rounded cursor-auto dark:bg-black-600"
            v-for="facilitator in form.facilitators" :key="facilitator.user_id">
            <div class="flex items-center gap-x-1">
              <UserAvatar class="rounded-full" :size="40" :user="facilitator" />
              <div>
                <p class="text-base font-normal leading-normal text-gray-600 dark:text-white">
                  {{ facilitator.profile?.full_name }}
                </p>
                <p class="text-sm font-normal leading-normal text-gray-600 break-words dark:text-black-400">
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
          :exclude-user-ids="form.participants.map((participant: any) => participant.user_id)" :form="form" field="participants" />
        <span class="text-gray-400 text-base font-normal dark:text-black-400/80">You can add multiple entries</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// relative components
import Schedule from './components/Schedule.vue'

//types
import type { User } from '@/types/User/User'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const facilitatorSelect = ref<typeof SearchSelect | null>(null)

function handleFacilitatorSelected(user: User) {
  if (props.form.errors.has('participants')) {
    props.form.errors.clear('participants')
  }
  
  props.form.participants.push({ user_id: user.user_id, role: 'facilitator' })
  props.form.facilitators.push(user)
  facilitatorSelect.value?.clear()
}

function removeFacilitator(facilitator: User) {
  props.form.participants = props.form.participants.filter(
    (participant: { user_id: number }) => participant.user_id !== facilitator.user_id
  )

  props.form.facilitators = props.form.facilitators.filter((f: { user_id: number }) => f.user_id !== facilitator.user_id)
}
</script>
