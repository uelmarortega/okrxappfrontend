<template>
  <div>
    <div class="px-10 h-[150px] py-5 text-gray-500 dark:text-black-400" v-if="!editDescription && !task.description" @click="editDescription = !editDescription">Add a description...</div>
    <div v-else class="w-full flex justify-center mb-2">
      <RickTextEditor  :debounce="1000" v-model="form.description" @change="handleChange" label="Description" class="h-full w-[90%] border dark:bg-black-600 dark:text-white dark:bg-black-600 dark:border-gray-600">
        <template #prependToolbar>
          <div  class="flex mr-5 items-center" v-if="form.busy">
            <Spinner color="purple" class="mr-2" />
            Saving...
          </div>
        </template>
        <template #appendToolbar>
          <slot name="appendToolbar" />
        </template>
      </RickTextEditor>
      
    </div>
    <div class="w-full px-4">
      <div class="w-full border-b dark:border-b-gray-600"></div>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue'
import { useToast } from 'vue-toast-notification'
import 'vue-toast-notification/dist/theme-sugar.css'
//type
import type { Task } from '@/types/Task/Task'
//common components
import RickTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'
//store
import { taskStore } from '@/stores/task/task'


const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true
  }
})
const form = ref<Form>(new Form({
  description: null
}))
const editDescription = ref(false)

function handleChange() {
  console.log('form.value', form.value)
  taskStore().patch(props.task.task_id, form.value, null, true).then(() => {
      useToast().success('Task has been updated successfully.',{position: 'top-right'})
    })
}

onMounted(() => {
  form.value.description = props.task.description ? props.task.description : ''
})


</script>

