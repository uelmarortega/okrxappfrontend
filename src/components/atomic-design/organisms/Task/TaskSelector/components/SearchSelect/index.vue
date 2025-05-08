<template>
  <div ref="target" class="bg-white rounded border dark:border-gray-600 dark:bg-black-600">
    <div class="relative">
      <Input :debounce="500" ref="searchInput" v-model="search" class="w-full p-2 border-0 outline-none rounded-t"  @update:modelValue="ignoreSearch = false"
        placeholder="Select existing task" @click="isShowSearchResults = true" />
      <InfiniteScroll v-if="isShowSearchResults" :query="taskQuery" :store="taskStore()" identifier-field="task_id"
        class="!absolute w-full max-h-[300px] top-full translate-y-[1px] bg-white z-20 shadow-sm dark:bg-black-600">
        <template v-slot:body="item">
          <TaskItem class="cursor-pointer hover:bg-gray-100 dark:text-black-400 dark:hover:bg-black-700 dark:hover:text-white" @click="handleSelectedTask(item)" :task="item" />
        </template>
      </InfiniteScroll>
    </div>
    <div class="text-right p-2 border-t dark:border-t-gray-600">
      <button @click="$emit('cancel')" type="button" class="mr-2 p-1 text-sm border rounded text-gray-500 font-semibold dark:text-white dark:border-gray-600">
        Cancel
      </button>
      <button :disabled="!selectedTask" @click="$emit('selected', selectedTask)" class="p-1 text-sm border rounded text-white bg-success font-semibold dark:border-success">
        Create
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from 'vue';
import { onClickOutside } from '@vueuse/core';

// stores
import { taskStore } from '@/stores/task/task';

// custom types
import type { Task } from '@/types/Task/Task';

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'

// relative components
import TaskItem from './components/TaskItem.vue' 

// state
const isShowSearchResults = ref(false)
const ignoreSearch = ref(false)
const search = ref('')
const selectedTask = ref<Task>()
const target = ref()

// computed
const taskQuery = computed(() => ({
  search: ignoreSearch.value ? null : search.value,
}))

// functions
function handleSelectedTask(task: Task) {
  selectedTask.value = task
  ignoreSearch.value = true
  search.value = task.title
  isShowSearchResults.value = false
}

onMounted(() => {
  onClickOutside(target, () => {
    isShowSearchResults.value = false
  })
})
</script>