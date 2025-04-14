<template>
  <div>
    <div class="flex" :class="!notCollapsed ? 'bg-light rounded items-center' : 'items-end'">
      <div class="task-main-info flex">
        <div class="task-placeholder rounded-t px-1" :class="status + (!notCollapsed ? ' rounded' : ' rounded-top')">
          {{ label }}
        </div>
        <div v-if="!notCollapsed" class="text-muted ml-2">
          {{ totalItemsCount }} task(s)
        </div>
      </div>
      <div class="ml-auto flex">
        <div v-if="tasks.length > 0 && notCollapsed" class="okrx-column px-2">OKRx</div>
        <div v-if="tasks.length > 0 && notCollapsed" class="frequency-column px-2">FREQUENCY</div>
        <div v-if="tasks.length > 0 && notCollapsed" class="assignee-column px-2 text-center">ASSIGNEE</div>
        <div class="option-column px-2 text-right">
          <button @click="notCollapsed = !notCollapsed" class="p-0">
            <Fa :icon="['fal', 'fa-chevron-down']" class="mr-2 collapse-indicator" v-if="!notCollapsed" />
            <Fa :icon="['fal', 'fa-chevron-up']" class="mr-2 collapse-indicator" v-else />
          </button>
        </div>
      </div>
    </div>

    <Accordion :modelValue="notCollapsed">
      <div class="list-container rounded-b relative" :style="`min-height: ${tasks.length == 0 ? '70px' : ''}`">
        <Draggable v-if="initialLoaded" class="relative min-h-[20px]" :list="tasks" @sorted="handleSorted"
          :group="'tasks'" handleButtonTop="5px" identifier-field="task_id" itemsNoMarginBottom>
          <template v-slot:footer>
            <div v-if="tasks.length == 0">
              <div class="p-3">
                <div class="border border-dashed border-gray-500  p-3 rounded dark:border-gray-600 dark:text-black-400">
                  No task available
                </div>
              </div>
            </div>
          </template>
          <template v-slot:body="{ item }">
            <Task :task="item" />
          </template>
        </Draggable>
        <div v-if="isLoading" class="px-3 pt-3">
          <spinner class="inline-block mr-2" />
        </div>
        <div v-if="canCreate">
          <Create class="mt-2" :huddleUser="huddleUser" :priority="''" :priorityDate="currentDate" :status="status"
            enablePowerMoveOption />
        </div>

      </div>
    </Accordion>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, onMounted, watch, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

// store
import { taskStore } from '@/stores/task/task'
import { taskPriorityStore } from '@/stores/task/task_priority'

// common components
import Accordion from './components/Accordion.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import Create from '../../TaskPriorities/components/135Model/components/Group/components/Create/index.vue'

// relative components
import Task from './components/Task/index.vue'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

const props = defineProps({
  userId: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    required: true
  },
  label: {
    type: String,
    required: true
  },
  notPaginated: {
    type: Boolean
  },
  canCreate: {
    type: Boolean
  },
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
})

const isLoading = ref(false)
const notCollapsed = ref(true)
const initialLoaded = ref(false)
const abortController: any = ref(null)
const currentDate = computed(() => taskPriorityStore().current_date)
const tasks = computed(() =>
  taskStore().entries.filter(i => i.assigned_user_id === props.userId && i.type === 'power-move' && i.status === props.status).sort((a: any, b: any) => a.sort - b.sort)
)
const fetchHistory = computed(() => taskStore().fetch_histories.find(i => i.assigned_user_id === props.userId && i.status == props.status))
const totalItemsCount = computed(() => tasks.value.length)
const canLoadMore = computed(() => fetchHistory.value?.meta?.current_page < fetchHistory.value?.meta?.last_page)

function fetch() {
  const params: any = {
    assigned_user_id: props.userId,
    status: props.status,
    not_paginated: props.notPaginated,
    type: 'power-move',
    eager_loads: ['powerMoves.okrx']
  }

  abortController.value = new AbortController()

  if (!fetchHistory.value || canLoadMore.value) {
    isLoading.value = true
    taskStore().get({ params, abort_controller: abortController.value, use_fetch_history: true }).then(() => {

      isLoading.value = false
      initialLoaded.value = true
    })
  } else {
    initialLoaded.value = true
  }
}

function handleSorted(data: Array<any>) {
  taskStore().sort({
    sort_data: data.map((i: any, index: number) => ({
      task_id: i.task_id,
      sort: index + 1,
      placeholder: props.status,
      status: props.status,
    }))
  })
}

onMounted(() => {
  fetch()
})

watch(
  () => [props.userId],
  () => {
    fetch()
  },
  {
    immediate: true
  }
)

</script>

<style lang="scss" scoped>
.task-main-info {
  width: calc(100% - 550px);
}

.okrx-column {
  width: 250px;
}

.frequency-column {
  width: 165px;
}

.assignee-column {
  width: 150px;
}

.option-column {
  width: 50px;
}

.collapse-indicator {
  transition: 300ms ease all;
}
</style>

