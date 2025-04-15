<template>
  <div class="bg-white rounded border dark:bg-black-600 dark:border-gray-600">
    <form @submit.prevent="submit" @keydown="form.onKeydown($event)">
      <div class="relative">
        <input placeholder="Enter task title" :disabled="form.busy" :class="{ 'cursor-progress': form.busy }"
          v-model="form.title" class="relative font-semibold
              rounded-b-none p-2 bg-transparent border-0 
            border-gray-300 text-gray-900 text-sm rounded
            focus:ring-blue-300 block w-full pr-10 dark:text-white dark:border-gray-600" type="text">
        <button type="button" v-tippy="'Set Assignee'" @click="searchSelectModal?.show()"
          class="absolute right-2 top-1 rounded bg-gray-100 hover:bg-gray-200 dark:bg-black-600 dark:text-white">
          <div v-if="!selectedUser" class="p-1">
            <Fa :icon="['fal', 'user-plus']" />
          </div>
          <UserAvatar v-tippy="selectedUser.profile?.full_name" v-else :user="selectedUser" />
        </button>
      </div>
      <div class="border-t flex p-2 dark:border-t-gray-600">
        <div class="grow">
          <button @click="$emit('selectExisting')" type="button" class="text-gray-500 dark:text-black-400">
            <Fa :icon="['fal', 'search']" class="mr-2" />
            Or, select existing task
          </button>
        </div>
        <div>
          <button @click="$emit('cancel')" type="button" class="mr-2 p-1 text-sm border rounded text-gray-500 font-semibold dark:text-white">
            Cancel
          </button>
          <button :disabled="!form.title || form.busy" :class="{'bg-success/20' : !form.title || form.busy}" class="p-1 text-sm border rounded text-white bg-success font-semibold inline-flex dark:border-success">
            <Spinner color="purple" v-if="form.busy" class="mr-2" />
            Create
          </button>
        </div>
      </div>
    </form>
    <SearchSelectModal label="Select Assignee" @submit="handleSelectedUser" ref="searchSelectModal" />
  </div>
</template>
<script setup lang="ts">
import SearchSelectModal from '@/components/atomic-design/molecules/User/SearchSelectModal.vue';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import { taskStore } from '@/stores/task/task';
import type { User } from '@/types/User/User';
import { Spinner } from 'flowbite-vue';
import { onMounted, ref } from 'vue';

const props = defineProps({
  formData: {
    type: Object,
    required: true
  },
})

const emits = defineEmits(['created', 'selectExisting', 'cancel'])

// state
const form = ref(new Form({
  title: null,
  assigned_user_id: null,
}))
const searchSelectModal = ref<InstanceType<typeof SearchSelectModal>>()
const selectedUser = ref<User>()


// functions
function submit() {
  taskStore().post(form.value)
  .then((task) => {
    emits('created', task)
  })
}
function handleSelectedUser(data: User) {
  selectedUser.value = data
  form.value.assigned_user_id = data.user_id
}

onMounted(() => {
  form.value.fill(props.formData)
})
</script>