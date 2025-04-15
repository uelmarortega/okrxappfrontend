<template>
  <div ref="target">
    <Button v-if="!isCreating" size="xs" @click="onAdd" outline class="dark:bg-black-600 dark:border dark:border-white dark:text-white rounded-md">
      <Fa class="mr-2" :icon="['fas', 'plus']" /> Add
    </Button>

    <div v-else>
      <div class="rounded border bg-white dark:bg-black-600 dark:border-white dark:border-gray-600"
        :class="form.errors.any() ? 'border-danger' : isFocused ? 'border-primary' : ''"
        :id="`${priority}-${huddleUser.user_id}`">
        <div class="flex items-center border-b relative dark:border-b-gray-600">
          <div class="pl-2" :class="enablePowerMoveOption ? 'hidden' : ''">
            <TaskType v-model="form.task_type" />
          </div>
          <div class="grow">
            <input v-if="!isSelectingTask" ref="input" v-model="form.title" @focus="isFocused = true"
              class="w-full p-2 border-0 outline-none rounded-t dark:bg-black-600 dark:text-white"
              placeholder="Add a new task priority" @keydown.enter="submit" @input="form.errors.clear('title')"
              :disabled="form.busy" />
            <Input v-else :debounce="500" ref="searchInput" v-model="search" @update:modelValue="ignoreSearch = false"
              class="w-full p-2 border-0 outline-none rounded-t dark:bg-black-600 dark:text-white"
              placeholder="Select existing task" @click="isShowSearchResults = true" />
          </div>
          <div @click="selectExistingTask" class="pr-2 cursor-pointer dark:text-black-400">
            <Fa icon="fas fa-search" :class="{ 'text-primary dark:text-white': isSelectingTask }" />
          </div>
          <InfiniteScroll v-if="isShowSearchResults && isSelectingTask" :query="taskQuery" :store="taskStore()"
            identifier-field="task_id"
            class="!absolute w-full max-h-[300px] top-full translate-y-[1px] bg-white z-20 shadow-sm dark:bg-black-600">
            <template v-slot:body="item">
              <TaskItem class="cursor-pointer hover:bg-gray-100 dark:hover:bg-black-700" @click="selectTask(item)" :task="item" />
            </template>
          </InfiniteScroll>
        </div>
        <div v-if="isUsingScoreboardSuggestions" class="p-2">
          <MatchScoreboard v-show="!form.busy" ref="matchScoreboard" :form="form" :huddleId="huddleUser.huddle_id"
            :userId="huddleUser.user_id" :task-title="form.title" />
        </div>
        <div class="flex p-2">
          <div v-if="!isUsingScoreboardSuggestions">
            <button @click="isUsingScoreboardSuggestions = !isUsingScoreboardSuggestions" v-tippy="'Match Scoreboard'"
              class="px-2 py-1">
              <AiHelpIcon :class="{ 'primary': isUsingScoreboardSuggestions }" />
            </button>
          </div>
          <div v-if="enablePowerMoveOption">
            <div class="flex items-center">
              <DueDateSettings class="mr-2" :form="formTaskPowerMove" />
              <PrioritySettings class="mr-2" :formTaskPowerMove="formTaskPowerMove" :form="form" />
              <div class="point-this">
                <OKRxIcon :is-active="formTaskPowerMove.okrx_ids > 0 ? true : false" width="15"
                  @click="showBrainstormSelector" />
              </div>
            </div>
          </div>

          <div class="ml-auto">
            <Button :disabled="form.busy" size="xs" outline class="mr-2 border-0" @click="isCreating = false"
              color="red">
              Discard
            </Button>
            <Button :disabled="form.busy" size="xs" class="mr-2" @click="submit">
              <spinner v-if="form.busy" class="inline-block mr-1" />
              Create
            </Button>
          </div>
        </div>
      </div>

      <!-- task priority -->
      <ErrorIndicator ref="errorIndicator" v-if="form.errors.any()" :form="form"
        :triggerElId="`${priority}-${huddleUser.user_id}`" />

      <!-- task with power move -->
      <ErrorIndicator ref="errorIndicator" v-if="formTaskPowerMove.errors.any()" :form="formTaskPowerMove"
        :triggerElId="`${priority}-${huddleUser.user_id}`" />
    </div>

    <PowerMoves ref="powerMoves" :form="formTaskPowerMove" :huddleUser="huddleUser" @submit-okrx-ids="submit" />

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, nextTick, watchEffect, type PropType } from 'vue'
import { Button } from 'flowbite-vue'
import { onClickOutside } from '@vueuse/core'
import { Spinner } from 'flowbite-vue'
import { useRoute } from 'vue-router'

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'


// store
import { taskStore } from '@/stores/task/task'
import { taskPriorityStore } from '@/stores/task/task_priority'
import { huddleStore } from '@/stores/huddle/huddle'

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import OKRxIcon from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import AiHelpIcon from '@/components/atomic-design/atoms/icons/AI/AiHelp.vue'

// relative components
import TaskType from './components/TaskType.vue'
import TaskItem from './components/TaskItem.vue'
import ErrorIndicator from './components/ErrorIndicator.vue'
import PowerMoves from './components/PowerMoves/index.vue'
import PrioritySettings from './components/PowerMoves/components/Settings/Priority.vue'
import DueDateSettings from './components/PowerMoves/components/Settings/DueDate/index.vue'
import MatchScoreboard from './components/MatchScoreboard/index.vue'

const props = defineProps({
  priority: {
    type: String,
    required: true
  },
  priorityDate: {
    type: String,
    required: true
  },
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
  order: {
    type: [String, Number],
    default: 1
  },
  status: {
    type: String,
  },
  enablePowerMoveOption: Boolean,
  firstDateInWeek: {
    type: String,
  },
  lastDateInWeek: {
    type: String,
  },
})

// state
const route = useRoute()
const matchScoreboard = ref<InstanceType<typeof MatchScoreboard>>()
const target = ref(null)
const input = ref<InstanceType<typeof Input>>()
const searchInput = ref<InstanceType<typeof Input>>()
const isCreating = ref(false)
const isFocused = ref(false)
const isSelectingTask = ref(false)
const isShowSearchResults = ref(false)
const powerMoves: any = ref(null)
const form = ref(
  new Form({
    title: null,
    priority_date: null,
    priority: null,
    task_type: 'task',
    task_id: null,
    order: null,
    user_id: null,
    huddle_id: null,
    status: 'today',
    okrx_ids: [],
    eager_loads: ['task.powerMoves']
  })
)
const isUsingScoreboardSuggestions = ref(false)

const formTaskPowerMove = ref(
  new Form({
    title: null,
    start_date: null,
    due_date: null,
    assigned_user_id: null,
    huddle_id: null,
    status: 'today',
    type: 'power-move',
    priority: null,
    order: null,
    okrx_ids: [],
    eager_loads: ['powerMoves']
  })
)

const search = ref('')
const ignoreSearch = ref(false)
const errorIndicator = ref<InstanceType<typeof ErrorIndicator>>()

// computed
const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == route.params.huddle_id)
)
const taskQuery = computed(() => ({
  search: ignoreSearch.value ? null : search.value,
  assigned_user_id: props.huddleUser.user_id
}))

// methods
function selectTask(task: any) {
  form.value.task_id = task.task_id
  form.value.title = task.title
  search.value = task.title
  isShowSearchResults.value = false
  ignoreSearch.value = true
}

function onAdd() {
  isCreating.value = true
  isFocused.value = true
  nextTick(() => {
    input.value?.focus()
  })
}

function selectExistingTask() {
  isSelectingTask.value = !isSelectingTask.value

  if (isSelectingTask.value) {
    isShowSearchResults.value = true
    nextTick(() => {
      searchInput.value?.focus()
    })
  }
}

function submit() {
  if (huddle.value?.task_frequency == 'weekly') {
    //regular tasks
    form.value.status = 'this-week'
    form.value.prioriy_date = props.firstDateInWeek
    form.value.due_date = props.lastDateInWeek
  }

  //if type is power-move, call taskStore and trigger okrx selector
  if (form.value.task_type == 'power-move') {
    formTaskPowerMove.value.title = form.value.title
    formTaskPowerMove.value.order = props.order
    if (formTaskPowerMove.value.okrx_ids.length === 0) {
      powerMoves.value.show()
      return;
    }

    taskStore().post(formTaskPowerMove.value).then((data: any) => {

      form.value.task_id = data.task_id
      form.value.order = props.order
      form.value.priority = props.priority || form.value.priority

      //trigger task priority that has taskID prepared
      taskPriorityStore()
        .post(form.value).then(() => {
          form.value.title = null

          nextTick(() => {
            input.value?.focus()
          })
        })
    }).catch(() => {
      nextTick(() => {
        errorIndicator.value?.show()
      })
    })
  } else {
    if (!isSelectingTask.value) {
      form.value.task_id = null
    }
    form.value.order = props.order
    matchScoreboard.value?.abort()
    taskPriorityStore()
      .post(form.value)
      .then((data: any) => {
        if (isUsingScoreboardSuggestions.value && form.value.okrx_ids.length == 0) {
          taskPriorityStore().insert({
            task_priority_id: data.task_priority_id,
            is_suggesting_scoreboards: true
          })
        }
        nextTick(() => {
          reset()
          isUsingScoreboardSuggestions.value = false
          input.value?.focus()
        })
      })
      .catch(() => {
        nextTick(() => {
          errorIndicator.value?.show()
        })
      })
  }

}

function reset() {
  form.value.reset()
  form.value.priority_date = props.priorityDate
  form.value.priority = props.priority
  form.value.user_id = props.huddleUser.user_id
  form.value.huddle_id = props.huddleUser.huddle_id
  isSelectingTask.value = false
}

function showBrainstormSelector() {
  powerMoves.value.show()
}



onMounted(() => {
  form.value.priority_date = props.priorityDate
  form.value.priority = props.priority
  form.value.user_id = props.huddleUser.user_id
  form.value.huddle_id = props.huddleUser.huddle_id

  //power-moves
  formTaskPowerMove.value.huddle_id = props.huddleUser.huddle_id
  formTaskPowerMove.value.priority = props.priority
  formTaskPowerMove.value.assigned_user_id = props.huddleUser.user_id

  if (props.enablePowerMoveOption) {
    form.value.task_type == 'power-move'
    form.value.status = props.status
    formTaskPowerMove.value.status = props.status
  }


  onClickOutside(target, () => {
    isFocused.value = false
    isShowSearchResults.value = false
  })
})

watchEffect(() => {
  if (props.enablePowerMoveOption) {
    form.value.task_type = 'power-move'
    form.value.status = props.status
    formTaskPowerMove.value.status = props.status
  }
})
</script>
