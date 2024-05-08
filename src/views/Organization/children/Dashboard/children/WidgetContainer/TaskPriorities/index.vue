<template>
  <div>
    <div class="space-y-2 w-full">
      <label for="huddle" class="text-sm leading-normal text-gray-700 font-bold">
        Select Huddle
      </label>
      <HuddleSearchSelect id="huddle" ref="huddleSelect" @selected-item="form.huddle_id = $event.huddle_id"
        @clearItem="form.huddle_id = null" :query="{ user_id: authStore().user?.user_id }" useSlot>
        <template v-slot:default="item">
          {{ item.name }}
        </template>
      </HuddleSearchSelect>
      <div class="w-full">
        <V135Model :huddleUser="currentHuddleUser" :date="currentDate" v-if="currentHuddleUser" />
        <div v-else class="border text-gray-600 p-2 text-base text-center">No huddle selected</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, watch, onMounted } from 'vue';
import Cookies from 'js-cookie'

// lib
import Form from '@/lib/Form'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { taskPriorityStore } from '@/stores/task/task_priority'
import { huddleStore } from '@/stores/huddle/huddle'
import { authStore } from '@/stores/auth'

// common components
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'

// relative components
import V135Model from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/index.vue'


const form = ref<Form>(
  new Form({
    huddle_id: null,
    huddle: null,
  })
)

const currentHuddleUser = computed((): any =>
  huddleUserStore().entries.find((i: any) => i.huddle_id === form.value.huddle_id && i.user_id === authStore().user?.user_id)
)
const currentDate = computed(() => taskPriorityStore().current_date)

const fetch = () => {
  huddleStore()
    .find(form.value.huddle_id, {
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
  form.value.huddle_id = Cookies.get('widget_taskPriorities_huddle_id')
})

watch(() => form.value.huddle_id, (val) => {
  if (val) {
    fetch()
    setTimeout(() => {
      Cookies.set('widget_taskPriorities_huddle_id', val)
    }, 100);
  }
}, { immediate: true })

</script>