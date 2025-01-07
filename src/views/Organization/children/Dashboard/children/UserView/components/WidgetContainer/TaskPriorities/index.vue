<template>
  <div>
    <Accordion title="Task Priorities">
      <div class="space-y-2 w-full py-4">
        <label for="huddle" class="text-sm leading-normal text-gray-700 font-bold">
          Select Huddle
        </label>


        <div class="relative" v-if="savedHuddle">
          <Input ref="huddleSearchInput" :value="savedHuddle.name"
            class="text-sm border border-gray-300 pr-[25px] pl-3 py-2 rounded" />

          <button type="button" class="absolute inset-y-0 right-2 flex items-center hover:text-red-500"
            @click="removeSelectedItem">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>

        <HuddleSearchSelect ref="huddleSelect" id="client" @selectedItem="handleSelectedItem"
          @clearItem="removeSelectedItem" :query="{ user_id: current_member.user_id }" useSlot v-else>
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
            <V135Model :widget-huddle="cookieHuddle" :huddleUser="currentHuddleUser" :date="currentDate"
              v-if="currentHuddleUser && taskPriorityFormat === '1-3-5-model'" />
            <div v-else class="rounded border text-gray-600 p-2 text-base text-center">No huddle selected</div>

            <div class="text-left mt-2" v-if="currentHuddleUser">
              <RouterLink :to="{ name: 'huddle.main', params: { huddle_id: currentHuddle?.huddle_id || cookieHuddle } }"
                class="whitespace-nowrap text-primary py-1 text-base font-medium" target="_blank">
                <Fa class="mr-1" :icon="['fal', 'arrow-right']" /> View Task Priorities
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </Accordion>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, watch, onMounted, type PropType } from 'vue';
import Cookies from 'js-cookie'

//type
import type { User } from '@/types/User/User'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { taskPriorityStore } from '@/stores/task/task_priority'
import { huddleStore } from '@/stores/huddle/huddle'
import { authStore } from '@/stores/auth'

// common components
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'

// relative components
import V135Model from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/index.vue'
import Accordion from '../../Accordion.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})


const currentHuddle: any = ref(null)
const cookieHuddle: any = ref(null)
const isLoading = ref(false)
const savedHuddle: any = ref(null)
const currentHuddleUser = computed((): any =>
  huddleUserStore().entries.find((i: any) => i.huddle_id == (currentHuddle?.value?.huddle_id || cookieHuddle.value) && i.user_id === props.current_member?.user_id)
)

const taskPriorityFormat = computed(
  () => currentHuddleUser?.value?.task_priority_format || currentHuddle.value.task_priority_format
)

const currentOrganizationId = computed(() => authStore().currentOrganization.organization_id)
const currentDate = computed(() => taskPriorityStore().current_date)

function handleSelectedItem(data: any) {
  currentHuddle.value = data
}

function removeSelectedItem() {
  currentHuddle.value = null
  savedHuddle.value = null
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
    }).then((data) => {
      savedHuddle.value = data
    })
}

onMounted(() => {
  cookieHuddle.value = Cookies.get(`widget_taskPriorities_huddle_id_${currentOrganizationId.value}`)

  if (cookieHuddle.value) {
    fetch()
  }
})

watch(() => currentHuddle.value, (val) => {
  setTimeout(() => {
    Cookies.set(`widget_taskPriorities_huddle_id_${currentOrganizationId.value}`, val.huddle_id, { expires: 365 })
  }, 100);
})
</script>