<template>
  <div class="p-4">
    <div class="container" v-if="oneOnOne">
      <div class="text-lg font-semibold mb-5">Teramind Activity</div>
      <div class="mb-5">
        <div class="content">
          <div class="line-nav flex border-b">
            <div v-for="(item, index) in navItems" :key="index" class="nav-item px-3 py-2 cursor-pointer"
              :class="view === item.view ? 'active text-primary border-b-2 border-primary' : 'text-gray-500'"
              @click="view = item.view">
              {{ item.label }}
            </div>
          </div>

          <div class="pt-4">
            <label for="date_time" class="flex items-center text-[.875rem] leading-normal text-gray-600 font-normal">
              Select Date
            </label>
            <div class="mt-2" id="date_time">
              <AdvancedDatePicker :form="form" :expanded="false" @applied="fetchProductivity" />
            </div>
          </div>

          <div class="pt-5 flex items-center space-x-3">
            <StatisticOverview :label="'Hours Worked'" :subInfo="'worked'" :hoursWorked="hoursWorked"
              :isLoading="isLoading" />
            <StatisticOverview :label="'Idle Time'" :subInfo="'idle'" :idle-hours="idledTime" :isLoading="isLoading" />
            <StatisticOverview :label="'Activity'" :subInfo="'activity'" :activity-percentage="activityRate"
              :isLoading="isLoading" />
          </div>


          <div class="pt-5">
            <Snapshot v-if="view == 'screen_snapshots'" :oneOnOne="oneOnOne" :form="query" :activities="activities"
              :perDayProductivities="perDayProductivities" :isLoading="isLoading" />
            <Application v-if="view == 'applications'" :oneOnOne="oneOnOne" :form="form" :activities="activities" />
            <Website v-if="view == 'websites'" :oneOnOne="oneOnOne" :form="form" :activities="activities" />
            <Keystroke v-if="view == 'keystrokes'" :oneOnOne="oneOnOne" :form="form" :activities="activities" />
          </div>
        </div>
      </div>
    </div>
    <div v-else class="absolute-center text-center">
      <LoaderPlaceholder />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, nextTick } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// stores
import { userStore } from '@/stores/user'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { productivityStore } from '@/stores/teramind/productivity'

// relative components
import Application from './components/Application/index.vue'
import Website from './components/Website/index.vue'
import Keystroke from './components/Keystroke/index.vue'
import Snapshot from './components/Snapshot/index.vue'
import StatisticOverview from './components/StatisticOverview.vue'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';
import AdvancedDatePicker from '@/components/atomic-design/molecules/AdvancedDatePicker.vue';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const view = ref('user_activity_summary')
const isLoading = ref(false)
const activities = ref({}) // overall activities
const perDayProductivities = ref([])

const hoursWorked = computed(() => productivityStore().userProductivity?.time_worked)
const idledTime = computed(() => productivityStore().userProductivity?.idle)
const activityRate = computed(() => productivityStore().userProductivity?.activity)

const oneOnOneUsers = computed<OneOnOneUser[]>(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)
const memberProfile = computed(() =>
  userStore().entries.find((i: any) => i.user_id == oneOnOneUsers.value.find((i: any) => i.role == 'member')?.user_id
  )?.profile)

const form: any = ref(
  new Form({
    from: null,
    to: null,
    user_id: memberProfile.value?.user_id
  })
)

const query = computed(() => {
  return {
    from: form.value.from,
    to: form.value.to,
    user_id: form.value.user_id
  }
})

const navItems = [
  { label: 'User Activity Summary', view: 'user_activity_summary' },
  { label: 'Screen Snapshots', view: 'screen_snapshots' },
  { label: 'Applications', view: 'applications' },
  { label: 'Websites', view: 'websites' },
  { label: 'Keystrokes', view: 'keystrokes' },
]


function fetchPerDayProductivity() {
  productivityStore().fetchUserDayProductivities({ ...query.value }).then((data: any) => {
    perDayProductivities.value = data
  })
}


function fetchProductivity() {
  isLoading.value = true
  productivityStore().fetchUserProductivities({ ...query.value }).then((data: any) => {
    activities.value = data.data
    isLoading.value = false
  })

  nextTick(() => {
    fetchPerDayProductivity()
  })
}

onMounted(() => {
  // ensuring that the cookie from advanced filters is set before loading this fetch
  // props.form data needs to go back here after watching from above component
  nextTick(() => {
    fetchProductivity()
  });
})

</script>