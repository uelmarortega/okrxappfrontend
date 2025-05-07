<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white dark:bg-black-600 rounded">
      <div class="flex  p-3 border-b dark:border-b-gray-600">
        <div class="flex grow">
          <div class="text-lg grow dark:text-white">Assign Team Members</div>
        </div>
        <div class="ml-5">
          <button type="button" class="p-2" @click="close">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" />
          </button>
        </div>
      </div>
      <div class="p-4">
        <div class="mb-3">
          <div class="text-sm text-gray-500 mb-1 dark:text-white">
            Role
          </div>
          <div class="dark:text-white">
            {{ role.name }}
          </div>
        </div>
        <div class="mb-3">
          <div class="text-sm text-gray-500 mb-1 dark:text-white">
            Select Team Members
          </div>
          <SearchSelect ref="searchSelect" :excludeUserIds="excludeUserIds" @selectedItem="handleSelectedItem" />
        </div>
        <div>
          <div class="text-sm text-gray-500 mb-3 dark:text-white">
            Selected Team Members
          </div>
          <div>
            <Item @remove="handleRemove" :user="user" class="inline-block mr-2" v-for="user in selectedUsers"
              :key="user.user_id" />
          </div>
          <div v-if="selectedUsers.length === 0" class="text-muted text-gray-500 dark:text-white">
            No team members selected yet.
          </div>
        </div>
      </div>
      <div class="border-t dark:border-t-gray-600 flex p-3">
        <div class="ml-auto">
          <button @click="close" class="p-2 text-gray-500">
            Close
          </button>
          <Button class="py-[0.5rem]" :disabled="form.busy" @click="submit">
            <div class="flex">
              <Spinner color="purple" v-if="form.busy" class="mr-3" />
              Save
            </div>
          </Button>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue';
import { Button, Spinner } from 'flowbite-vue'

// types
import type { Role } from '@/types/User/Role/Role';
import type { User } from '@/types/User/User';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue';

// relative components
import Item from './components/Item.vue'
import { userRoleStore } from '@/stores/role/user_role';
import { roleStore } from '@/stores/role/role';

const props = defineProps({
  role: {
    type: Object as PropType<Role>,
    required: true
  }
})

// state
const modal = ref<InstanceType<typeof Modal>>()
const searchSelect = ref<InstanceType<typeof SearchSelect>>()
const selectedUsers = ref<User[]>([])
const form = ref<Form>(new Form({
  items: [],
  role_id: null
}))

// computed
const excludeUserIds = computed(() => selectedUsers.value.map(i => i.user_id))

// methods
function submit() {
  form.value.role_id = props.role.role_id
  form.value.items = selectedUsers.value.map(i => i.user_id)

  userRoleStore().bulkStore(form.value)
    .then(() => {
      close()
      roleStore().find(props.role.role_id, {
        eager_loads: ['limitedUsers.profile'],
        eager_load_counts: ['users'],
      })
    })
}
function handleSelectedItem(user: User) {
  selectedUsers.value.push(user)
  searchSelect.value?.clear()
}
function handleRemove(user: User) {
  selectedUsers.value = selectedUsers.value.filter(u => u.user_id !== user.user_id)

}
function show() {
  selectedUsers.value = []
  modal.value?.show()
}
function close() {
  modal.value?.hide()
}

defineExpose({
  show,
  close
})
</script>