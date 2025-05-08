<template>
  <div class="grid grid-cols-12">
    <div class="w-full col-span-12">
      <div class="border rounded p-6 m-4 px-5 text-right bg-white dark:bg-black-700 dark:border-gray-600">
        <div class="flex">
          <div class="!text-left text-md font-semibold mb-5 mt-1 dark:text-black-400">Meeting Details</div>
          <div class="ml-auto">
            <Button
              v-tippy="{ content: 'Edit Retrospective' }"
              :to="{
                name: 'retrospectives.edit',
                params: { retrospective_id: retrospective.retrospective_id }
              }"
              variant="light"
              class="mr-2 dark:!bg-black-600 dark:border-gray-600 dark:hover:border-white dark:hover:text-white dark:text-black-400"
            >
              <Fa :icon="['fal', 'pen']" />
            </Button>
          </div>
        </div>

        <div class="md:grid grid-cols-4 gap-4 mb-1">
          <div class="col text-left sm:mb-2">
            <div class="text-base text-gray-500 mb-2 dark:text-black-400">Participants</div>
            <MemberListView :members="retrospectiveUsers" :max="10" moduleType="retrospective" />
          </div>
          <div class="col text-left sm:mb-2">
            <div class="text-base text-gray-500 mb-2 dark:text-black-400">Schedule</div>
            <div v-if="schedule" class="dark:text-black-400">
              <div v-if="!isRecurring">
                <span>Once on {{ useDateFormatter().formatDate(dateStringNotRecurring) }}</span>
              </div>
              <div v-else>
                {{ frequencyString }}
              </div>
            </div>
            <div v-else class="text-gray-400 dark:text-black-400">No schedule</div>
          </div>

          <div class="col text-left sm:mb-2 dark:text-black-400">
            <div class="text-base text-gray-500 mb-2">Time Slot</div>
            <p class="whitespace-nowrap" v-if="schedule">
              <TimeSchedule :time="schedule" />
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import getFrequencyString from '@/lib/Schedule/GetFrequencyString'

// stores
import { scheduleStore } from '@/stores/schedule/schedule'
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'

// enums
import Model from '@/enum/modules/Model'

// atomic components
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'

// common components
import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  color: {
    type: String
  }
})

// computed
const schedule = computed(() =>
  scheduleStore().entries.find(
    (i) =>
      i.scheduleable_id == props.retrospective.retrospective_id &&
      i.scheduleable_type == Model.Retrospective
  )
)
const retrospectiveUsers = computed(() =>
  retrospectiveUserStore().entries.filter(
    (i) => i.retrospective_id === props.retrospective.retrospective_id
  )
)
const frequencyString = computed(() => getFrequencyString(schedule.value))
const dateStringNotRecurring = computed(() => schedule.value?.start_date || '')
const isRecurring = computed(() => schedule.value?.is_recurring)
</script>

<style lang="scss" scoped>
.progress-row {
  .success {
    color: #34d188 !important;
  }

  .yellow {
    color: #ffa953 !important;
  }

  .danger {
    color: #ff4e66 !important;
  }
}
</style>
