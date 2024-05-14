<template>
  <div>
    <Accordion title="TaskPriorities">
      <div class="space-y-2 w-full">
        <label for="huddle" class="text-sm leading-normal text-gray-700 font-bold">
          Select Huddle
        </label>

        <HuddleSearchSelect ref="huddleSelect" id="client" @selectedItem="handleSelectedItem"
          @clearItem="removeSelectedItem" :query="{ user_id: current_member.user_id }" useSlot>
          <template v-slot:default="item">
            <div class="block space-y-1">
              <p>{{ item.name }}</p>
            </div>
          </template>
        </HuddleSearchSelect>

        <div class="w-full">
          <div v-if="isLoading">
            <LoaderPlaceholder />
          </div>
          <div v-else>
            <V135Model :huddleUser="currentHuddleUser" :date="currentDate" v-if="currentHuddleUser" />
            <div v-else class="border text-gray-600 p-2 text-base text-center">No huddle selected</div>
          </div>
        </div>
      </div>
    </Accordion>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, watch, onMounted, type PropType, onBeforeMount } from 'vue';
import Cookies from 'js-cookie'

//type
import type { User } from '@/types/User/User'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { taskPriorityStore } from '@/stores/task/task_priority'
import { huddleStore } from '@/stores/huddle/huddle'

// common components
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import V135Model from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/index.vue'
import Accordion from '../components/Accordion.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})


const currentHuddle: any = ref(null)
const cookieHuddle: any = ref(null)
const isLoading = ref(false)

const currentHuddleUser = computed((): any =>
  huddleUserStore().entries.find((i: any) => i.huddle_id == (currentHuddle?.value?.huddle_id || cookieHuddle.value) && i.user_id === props.current_member?.user_id)
)

const currentDate = computed(() => taskPriorityStore().current_date)

function handleSelectedItem(data: any) {
  currentHuddle.value = data
}

function removeSelectedItem() {
  currentHuddle.value = null
}

const fetch = () => {
  huddleStore()
    .find(cookieHuddle.value, {
      eager_loads: [
        'huddleUsers.user.profile',
        'huddleUsers.user.birdProfile',
        'huddleUsers.user.loveLanguage',
        'huddleUsers.user.latestUserLeave',
        'videoRoom',
        'todaysSession.stopwatch',
        'latestSession.stopwatch',
        'schedule',
        'department'
      ],
      eager_load_counts: [
        'unreadChats'
      ],
    })
}

onMounted(() => {
  cookieHuddle.value = Cookies.get('widget_taskPriorities_huddle_id')

  fetch()
})

watch(() => currentHuddle.value, (val) => {
  setTimeout(() => {
    Cookies.set('widget_taskPriorities_huddle_id', val.huddle_id)
  }, 100);
})
</script>