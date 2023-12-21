<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 leading-normal">Report Overview</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Retro Name
        </label>
        <FormInput :form="form" field="name" @input="handleEditedName" />
      </div>
      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Description (optional)
        </label>
        <Textarea v-model="description" :debounce="700" />
      </div>
      <div class="space-y-2">
        <div class="flex items-start space-x-2">
          <div class="w-2/5 space-y-2">
            <label for="start_date" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Schedule
            </label>
            <div class="flex-grow">
              <DatePicker id="start_date" :form="form" field="start_date" :min-date="new Date()"
                @day-click="handleDayClick" />
            </div>
          </div>
          <div class="space-y-2">
            <label for="time_slot" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Time Slot
            </label>
            <div>
              <TimeSelect v-model:start-time="start_time" v-model:end-time="end_time" />
            </div>
          </div>
        </div>
      </div>
      <div class="space-y-2">
        <label for="facilitator" class="text-[.875rem] leading-normal text-gray-600 font-normal">Facilitator</label>
        <div class="grid grid-cols-3 items-center gap-1 border border-gray-300 rounded p-1" v-if="facilitators.length">
          <div class="flex items-center justify-between gap-x-2 bg-gray-200 px-2 py-1.5 rounded cursor-auto"
            v-for="facilitator in facilitators" :key="facilitator.user?.user_id">
            <div class="flex items-center gap-x-1">
              <UserAvatar class="rounded-full" :size="40" :user="facilitator.user" />
              <div>
                <p class="text-base font-normal leading-normal text-gray-600">
                  {{ facilitator.user?.profile?.full_name }}
                </p>
                <p class="text-sm font-normal leading-normal text-gray-600">
                  {{ facilitator.user?.profile?.role }}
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

//dependencies
import { computed, ref, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useDebounceFn } from '@vueuse/core'
import { useToast } from 'vue-toast-notification'
import 'vue-toast-notification/dist/theme-bootstrap.css'

//types
import type { User } from '@/types/User/User'
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser'

//store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { scheduleStore } from '@/stores/schedule/schedule'
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const toast = useToast()
const route = useRoute()
const facilitatorSelect = ref<typeof SearchSelect | null>(null)
const facilitators = ref<RetrospectiveUser[]>([])

//function
const handleEditedName = useDebounceFn((name: string) => {
  updateRetroDetails({ name }, 'Name Updated')
}, 700)

const description = computed({
  get() {
    return props.form.description
  },
  set(description) {
    updateRetroDetails({ description }, 'Description Updated')
  }
})

const start_time = computed({
  get() {
    return props.form.start_time
  },
  set(start_time: string) {
    props.form.start_time = start_time
    updateSchedule({ start_time }, 'Start Time Updated')
  }
})

const end_time = computed({
  get() {
    return props.form.end_time
  },
  set(end_time: string) {
    props.form.end_time = end_time
    updateSchedule({ end_time }, 'End Time Updated')
  }
})

function handleDayClick(start_date: string) {
  updateSchedule({ start_date }, 'Schedule Updated')
}

function handleFacilitatorSelected(user: User) {
  retrospectiveUserStore()
    .post(new Form({
      'retrospective_id': route.params.retrospective_id,
      'user_id': user.user_id,
      'role': 'facilitator',
      'order': facilitators.value.length + 1,
      'eager_loads': ['user.profile']
    }))
    .then((result: any) => {
      facilitators.value.push({ ...result })
      toast.success('Facilitator Added', {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
    .finally(() => facilitatorSelect.value?.clear())
}

function removeFacilitator(facilitator: RetrospectiveUser) {
  retrospectiveUserStore()
    .delete(facilitator.retrospective_user_id)
    .then(() => {
      facilitators.value = facilitators.value.filter((f) => f.user_id !== facilitator.user_id)
      toast.success('Facilitator Removed', {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function updateRetroDetails(details: {}, message: string) {
  retrospectiveStore()
    .patch(
      Number(route.params.retrospective_id),
      new Form({ ...details })
    )
    .then(() => {
      toast.success(message, {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function updateSchedule(details: {}, message: string) {
  scheduleStore()
    .patch(
      Number(props.form.schedule_id),
      new Form({ ...details })
    )
    .then(() => {
      toast.success(message, {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

watchEffect(() => {
  if (props.form.participants) {
    facilitators.value = props.form.participants.filter((participant: { role: string }) => participant.role === 'facilitator')
  }
})
</script>
