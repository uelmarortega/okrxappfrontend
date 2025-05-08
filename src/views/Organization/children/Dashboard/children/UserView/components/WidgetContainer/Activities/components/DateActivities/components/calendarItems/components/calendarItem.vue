<template>
  <div>
    <!-- @vue-ignore -->
    <Popover :referenceProps="{ class: 'grow flex-col flex' }" :schedule="schedule" :date="date">
      <div class="flex">
        <div class="w-[25%] p-2 border-r dark:border-r-gray-600">
          <div class="text-primary font-medium flex items-center dark:text-white">
            {{ formattedDate }}
            <div class="ml-auto">
              <!-- @vue-ignore -->
              <IconStatus :sessionableId="schedule.scheduleable_id" :sessionableType="schedule.scheduleable_type"
                :date="date" :sessionName="sessionName(schedule)" :isNotRecurring="!schedule.is_recurring"
                :isOneSessionPerDay="isOneSessionPerDay(isOneSessionPerDay)" />
            </div>
          </div>
          <span class="text-gray-600 text-base dark:text-black-400">
            {{ useDateFormatter().formatDate(getZonedTimeToUtc(schedule, schedule.start_time), 'h:mm a')
            }}
          </span>
        </div>
        <div class="w-[75%] p-2 !pb-1">
          <div class="text-gray-700 font-semibold dark:text-white"> {{ schedule.title }}</div>

          <div class="hidden lg:inline xl:hidden 2xl:inline">
            <div class="flex items-center">
              <span class="text-xs font-medium px-1 rounded-sm mr-2 color-palette"
                :class="moduleTypePalette(schedule.scheduleable_type)">{{
                  moduleTypeText(schedule.scheduleable_type) }}
              </span>

              <MembersListView :schedule="schedule" :view="view" />
            </div>
          </div>

          <div class="hidden lg:hidden xl:inline 2xl:hidden">
            <span class="text-xs font-medium px-1 rounded-sm mr-2 color-palette"
              :class="moduleTypePalette(schedule.scheduleable_type)">{{
                moduleTypeText(schedule.scheduleable_type) }}
            </span>

            <MembersListView :schedule="schedule" :view="view" class="mt-2" />
          </div>

        </div>
      </div>
    </Popover>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { format, isToday } from 'date-fns';
import { computed, type PropType } from 'vue';

// types
import type { Schedule } from '@/types/Schedule/Schedule';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// enums
import Model from '@/enum/modules/Model';

// libs
import getZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc';

// relative
import Popover from '@/views/Organization/children/Calendar/components/CalendarDay/components/CalendarItems/components/CalendarItem/components/Popover/index.vue'
import MembersListView from '../../../../Members.vue'
import IconStatus from '../../IconStatus.vue';

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  view: {
    type: String,
    required: true
  }
})


const formattedDate = computed(() => {
  return isToday(props.date) ? 'Today' : format(props.date, 'dd, MMM');
});


function moduleTypeText(type: string) {
  if (Model.Huddle === type) {
    return 'Huddle'
  } else if (Model.OneOnOne === type) {
    return '1:1'
  } else if (Model.WinWinReport === type) {
    return 'WIN:WIN'
  } else if (Model.Retrospective === type) {
    return 'Retrospective'
  } else if (Model.ReportOut === type) {
    return 'Report out'
  }
}

function moduleTypePalette(type: string) {
  if (Model.Huddle === type) {
    return 'huddle'
  } else if (Model.OneOnOne === type) {
    return 'one_on_one'
  } else if (Model.WinWinReport === type) {
    return 'win_win_report'
  } else if (Model.Retrospective === type) {
    return 'retrospective'
  } else if (Model.ReportOut === type) {
    return 'report_out'
  }
}

function sessionName(date: any) {
  switch (date.scheduleable_type) {
    case Model.Huddle:
      return 'Huddle'
    case Model.OneOnOne:
      return '1on1'
    case Model.WinWinReport:
      return 'WIN:WIN Report'
    case Model.Retrospective:
      return 'Retrospective'
    case Model.ReportOut:
      return 'Report Out'
  }
  return
}

function isOneSessionPerDay(date: any) {
  return date.scheduleable_type == Model.OneOnOne
}

</script>

<style lang="scss" scoped>
.color-palette {
  padding: 2px;
  border-radius: 3px;
  border: 1px solid #4D11F6;
  background: #4d11f62e;

  &.huddle {
    border: 1px solid #4D11F6;
    color: #4D11F6;
    background: #4d11f62e;
  }

  &.one_on_one {
    border: 1px solid #c252f6;
    color: #c252f6;
    background: #c252f642;
  }

  &.retrospective {
    border: 1px solid #ff8a3c;
    color: #ff8a3c;
    background: #ff8a3c42;
  }

  &.win_win_report {
    border: 1px solid #34d188;
    color: #34d188;
    background: #34d18842;
  }

  &.report_out {
    border: 1px solid #ff4e66;
    color: #ff4e66;
    background: #fe4e6647;
  }
}
</style>