<template>
  <div>
    <div class="relative">
      <!-- Initializing section in absolute due to ranges -->
      <div v-if="isLoading"
        class="absolute inset-0 flex items-center justify-center z-20 w-full h-full bg-white bg-opacity-70">
        <div class="mx-auto p-4 animate-pulse"> Initializing Ranges...</div>
      </div>

      <Accordion class="grouped-collapsed mb-3" v-for="(day, index) in  perDayProductivities" :key="index"
        @click="fetch(day.date)" :activities="activities">
        <template v-slot:header>
          <div class="flex items-center space-x-2">
            <div class="member">
              <!-- @vue-ignore -->
              <UserAvatar class="rounded-full hover:ring-2 hover:ring-green-300" :size="32" :user="user" v-tippy="{
        content: `<span class='capitalize text-sm'>${user.profile?.full_name} </br>(Member) </span>`,
        placement: 'top'
      }" />
            </div>
            <div class="date font-semibold text-base"> {{ formatDate(day.date, 'dd MMMM yyyy') }}</div>
            <div :class="`font-semibold px-2 rounded text-${progression(day.total_productivity, 'perDay')}`">{{
        day.total_productivity }}%</div>
          </div>
        </template>

        <template v-slot:body>

          <PerfectScrollbar ref="scrollbar" :options="{ wheelPropagation: false }"
            class="w-full max-h-[400px] top-full translate-y-[1px] grid grid-cols-4 gap-4"
            :class="{ '!w-full !grid-cols-1': itemsByDate[formatDate(day.date, 'yyyy-MM-dd')]?.isBusy || itemsByDate[formatDate(day.date, 'yyyy-MM-dd')].items.length === 0 }">

            <div v-for="(item, index) in itemsByDate[formatDate(day.date, 'yyyy-MM-dd')]?.items || []" :key="index"
              class="border-b hover:bg-gray-100 relative">
              <div class="relative">
                <div class="text-gray-900 font-bold mb-2">{{
        useDateFormatter().formatUnixTimestamp(item.unix_timestamp)
      }}
                </div>
                <div><img class="rounded-t-md activity-icon mr-3 w-full" :src="`data:image/png;base64,${item.image}`" />
                </div>
              </div>
              <div class="py-1 px-4 rounded-b-md"
                :class="`text-midnight bg-${progression(item.productivity, 'perMin')}`">
                <div class="text-white">
                  <div class="text-light text-sm">Productivity</div>
                  <div class="font-bold text-md text-base">{{ item.productivity }}%</div>
                </div>
              </div>
            </div>

            <div v-if="itemsByDate[formatDate(day.date, 'yyyy-MM-dd')]?.isBusy"
              class="animate-pulse p-3 mx-auto flex items-center justify-center">
              <div class="mx-auto p-4">
                <span>
                  <Spinner color="purple" size="10" class="inline-block mr-2" />
                </span>
                Loading...
              </div>
            </div>
            <div
              v-if="itemsByDate[formatDate(day.date, 'yyyy-MM-dd')] && itemsByDate[formatDate(day.date, 'yyyy-MM-dd')].items.length === 0 && !itemsByDate[formatDate(day.date, 'yyyy-MM-dd')]?.isBusy"
              class="text-gray-500 p-3 mx-auto flex items-center justify-center">
              <div class="mx-auto p-4">
                No results found
              </div>
            </div>

          </PerfectScrollbar>
        </template>
      </Accordion>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch } from 'vue'
import { format } from 'date-fns';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { Spinner } from 'flowbite-vue'

// stores
import { snapshotStore } from '@/stores/teramind/snapshot'
import { userStore } from '@/stores/user'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { User } from '@/types/User/User'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// relative components
import Accordion from './components/Accordion.vue'

interface DayProductivity {
  date: Date;
  total_productivity: number;
}


type ActionableData = OneOnOne | WinWinReport

const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
    required: true
  },
  user: {
    type: Object as PropType<User>,
    default: null
  },
  form: {
    type: Object,
    required: true
  },
  activities: {
    type: Object,
    required: true
  },
  perDayProductivities: {
    type: Array as PropType<DayProductivity[]>,
  },
  isLoading: {
    type: Boolean
  }
})

// refs
const itemsByDate = ref<Record<string, { items: any[], isBusy: boolean }>>({})
const formatDate = (day: Date, dateFormat: string) => {
  const dayParse = new Date(day)
  return format(dayParse, dateFormat);
};

// computed
const user = computed(() =>
  userStore().entries.find((i: any) => i.user_id == props.user.user_id)
)

function fetch(day: Date) {
  const parseDate = new Date(day)
  const formattedDate = format(parseDate, 'yyyy-MM-dd')


  if (itemsByDate.value[formattedDate]?.isBusy) return

  if (!itemsByDate.value[formattedDate]) {
    itemsByDate.value[formattedDate] = { items: [], isBusy: true }
  } else {
    itemsByDate.value[formattedDate].isBusy = true
  }

  const query = {
    from: formattedDate,
    to: formattedDate,
    user_id: user.value?.user_id,
  }

  snapshotStore().get({
    params: { ...query },
    use_fetch_history: true
  }).then((data) => {
    itemsByDate.value[formattedDate] = {
      items: data.data,
      isBusy: false
    }
  }).catch(() => {
    itemsByDate.value[formattedDate].isBusy = false
  })
}


function progression(productivity: number, type: string) {

  // we based this color code strictly from teramind color guide:: 

  const toleranceFrom = 70;
  const toleranceTo = 10;

  let color = null
  if (productivity <= toleranceTo) {
    color = type == 'perDay' ? 'danger bg-[#ffe7e6]' : 'danger'
  } else if (productivity > toleranceTo && productivity < toleranceFrom) {
    color = type == 'perDay' ? 'warning bg-[#ffeee2]' : 'warning'
  } else if (productivity >= toleranceFrom && productivity <= 100) {
    color = type == 'perDay' ? 'success bg-[#d9fbea]' : 'success'
  }
  return color
}



watch(() => props.activities, () => {
  itemsByDate.value = {}
  snapshotStore().clear()
}, { immediate: true })
</script>

<style lang="scss" scoped>
.panel {
  position: absolute;
  width: 100%;
  left: 0px;
  transition: 200ms ease all;
}
</style>