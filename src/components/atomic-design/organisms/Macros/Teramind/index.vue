<template>
  <div :class="{ 'p-4': actionableType == Model.OneOnOne }">
    <div class="relative" v-if="actionableData">
      <div class="flex items-center justify-between dark:text-white" :class="{ 'mb-5': actionableType == Model.OneOnOne }">
        <div class="text-lg font-semibold" :class="{ 'invisible': actionableType == Model.WinWinReport }">Teramind
          Activity</div>
        <div class="flex items-center dark:text-black-400"
          v-tippy="{ content: colorCodeTooltipContent, placement: 'left', hideOnClick: false }">
          <Fa :icon="['fal', 'info-circle']" class="text-primary mr-1 dark:text-white" />
          <div class="text-sm">Teramind Color Guide</div>
        </div>
      </div>
      <div class="mb-5">
        <div class="content">
          <div class="line-nav flex border-b dark:border-b-gray-600">
            <div v-for="(item, index) in navItems" :key="index" class="nav-item px-3 py-2 cursor-pointer"
              :class="view === item.view ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'"
              @click="view = item.view">
              {{ item.label }}
            </div>
          </div>

          <div class="pt-4">
            <label for="date_time" class="flex items-center text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Select Date
            </label>
            <div class="mt-2" id="date_time">
              <AdvancedDatePicker :form="form" :expanded="false" :actionableData="actionableData"
                :actionableType="actionableType" @applied="fetchProductivity" />
            </div>
          </div>

          <div class="pt-5 flex items-center space-x-3">
            <StatisticOverview :label="'Hours Worked'" :subInfo="'worked'" :activities="activities"
              :isLoading="isLoading" />
            <StatisticOverview :label="'Idle Time'" :subInfo="'idle'" :activities="activities" :isLoading="isLoading" />
            <StatisticOverview :label="'Activity'" :subInfo="'activity'" :activities="activities"
              :isLoading="isLoading" />
          </div>

          <div class="pt-5" v-if="!errorData.isError">
            <UserActivity v-if="view == 'user_activity_summary'" :actionableData="actionableData"
              :actionableType="actionableType" :form="query" :activities="activities" :isLoading="isLoading" />
            <Snapshot v-if="view == 'screen_snapshots'" :actionableData="actionableData"
              :actionableType="actionableType" :form="query" :activities="activities" :isLoading="isLoading" />
            <Application v-if="view == 'applications'" :form="form" :activities="activities" />
            <Website v-if="view == 'websites'" :form="form" :activities="activities" />
            <!-- <Keystroke v-if="view == 'keystrokes'" :oneOnOne="oneOnOne" :form="form" :activities="activities" /> -->
          </div>
        </div>

        <UnableToAccessTeramind v-if="errorData.isError" />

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
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// stores
import { userStore } from '@/stores/user'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { productivityStore } from '@/stores/teramind/productivity'

// enums
import Model from '@/enum/modules/Model';

// relative components
import Application from './components/Application/index.vue'
import Website from './components/Website/index.vue'
// import Keystroke from './components/Keystroke/index.vue'
import Snapshot from './components/Snapshot/index.vue'
import UserActivity from './components/UserActivity/index.vue'
import StatisticOverview from './components/StatisticOverview.vue'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';
import AdvancedDatePicker from './components/AdvancedDatepicker.vue';
import UnableToAccessTeramind from './components/UnableToAccessTeramind.vue'


type ActionableData = OneOnOne | WinWinReport

const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
  },
  actionableId: {
    type: Number,
    required: true
  },
  actionableType: {
    type: String,
    required: true
  },
})

const view = ref('user_activity_summary')
const isLoading = ref(false)
const activities = ref({}) // overall activities
const errorData = ref({
  isError: false,
  isMsg: ""
})

const oneOnOneUsers = computed<OneOnOneUser[]>(() => {
  if (props.actionableType === Model.OneOnOne) {
    // 1:1
    return oneOnOneUserStore().entries.filter(
      (entry: OneOnOneUser) => entry.one_on_one_id === props.actionableData?.one_on_one_id
    );
  }
  return []; // Fallback if actionableType is not OneOnOne
});


const memberProfile = computed(() =>
  userStore().entries.find((i: any) => i.user_id == oneOnOneUsers.value.find((i: any) => i.role == 'member')?.user_id
  )?.profile)


const userId = computed(() => {
  // @ts-ignore
  return props.actionableType === Model.OneOnOne ? memberProfile.value?.user_id : props.actionableData?.user_id;
});


const form: any = ref(
  new Form({
    from: null,
    to: null,
    user_id: userId.value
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
  // { label: 'Screen Snapshots', view: 'screen_snapshots' },
  // { label: 'Applications', view: 'applications' },
  // { label: 'Websites', view: 'websites' },
  // { label: 'Keystrokes', view: 'keystrokes' },
]

const colorCodeTooltipContent = computed(() => {

  let html = `<div class="w-[170px] pb-1">
  <div class="font-semibold text-base uppercase mb-2">Teramind Color Guide: </div>

  <div class="flex items-center mb-1">
    <div class="!mr-[5px] !h-[15px] w-[30px] rounded-sm" style="background-color:#486d49"> </div>
    <div class="text-xs">Green: 70%-100% Activity</div>
  </div>
  <div class="flex items-center mb-1">
    <div class="!mr-[5px] !h-[15px] w-[30px] rounded-sm" style="background-color:#f1ad4b"> </div>
    <div class="text-xs">Yellow: 11%-69% Activity</div>
  </div>
  <div class="flex items-center">
    <div class="!mr-[5px] !h-[15px] w-[30px] rounded-sm" style="background-color:#cb5047"> </div>
    <div class="text-xs">Red: 0%-10% Activity</div>
  </div>
  </div>
`
  return html
})

function fetchProductivity() {
  isLoading.value = true
  productivityStore().fetchUserProductivities({ ...query.value }).then((data: any) => {
    activities.value = data.data

    setTimeout(() => {
      isLoading.value = false
    }, 1000);
  }).catch((error: any) => {
    isLoading.value = false
    errorData.value.isError = true
    errorData.value.isMsg = error.response.data.message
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