<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white rounded">
      <div class="flex  p-3 border-b">
        <div class="flex grow">
          <div class="text-lg grow">Members</div>

          <div>
            <button @click="$emit('add'); close();" class="p-2 border rounded bg-gray-200">
              <Fa :icon="['fas', 'user-plus']" class="mr-2" />
              Add Members
            </button>
          </div>
        </div>
        <div class="ml-5">
          <button type="button" class="p-2" @click="close">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="p-4 overflow-auto max-h-[800px]">
        <div class="flex">
          <Input v-model="search"
            class="mb-3 ml-auto text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300"
            placeholder="Search Name" :debounce="500" style="width: 280px" />
        </div>
        <div style="min-height: 500px;">
          <Table @loaded="handleLoaded" ref="table" :query="query" :ajaxUrl="'user_roles'" identifierField="user_role_id">
            <template v-slot:header>
              <tr class="bg-gray-50 text-center">
                <th class="py-2">Name</th>
                <th class="py-2">Role</th>
                <th class="py-2">Action</th>
              </tr>
            </template>
            <template v-slot:body="row">
              <td class="border-r border-b text-base py-2 px-4">
                <div class="flex items-center">
                  <div>
                    <UserAvatar :user="row.user" class="mr-2" />
                  </div>
                  <div>
                    <div>
                      {{ row.user.profile.full_name }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="border-r border-b text-base py-2 px-4">
                {{ row.user.profile.role ? row.user.profile.role : 'Unassigned' }}
              </td>
              <td class="border-r border-b text-base py-2 px-4 text-center">
                <button @click="remove(row)" class="btn btn-sm btn-light hover:text-danger" v-tippy="'Unassign'">
                  <Fa :icon="['fal', 'trash-alt']" />
                </button>
              </td>
            </template>
          </Table>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue';

// types
import type { Role } from '@/types/User/Role/Role';

// stores
import { userRoleStore } from '@/stores/role/user_role';
import { roleStore } from '@/stores/role/role';

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Modal from '@/components/atomic-design/molecules/Modal.vue'

const props = defineProps({
  role: {
    type: Object as PropType<Role>,
    required: true
  }
})

// state
const search = ref(null)
const modal = ref<InstanceType<typeof Modal>>()
const table = ref<InstanceType<typeof Table>>()

// computed
const query = computed(() => {
  return {
    search: search.value,
    role_id: props.role.role_id,
    eager_loads: ['user.profile', 'user.positions']
  }
})

// methods
function remove(data: any) {
  Swal.fire({
    title: 'Are you sure?',
    text: `Are you sure to remove this ${data.user.profile.full_name}'s access?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return userRoleStore().delete(data.user_role_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'Member Role Removed', 'success')
      table.value?.fetch()

      roleStore().find(props.role.role_id, {
        eager_loads: ['limitedUsers.profile'],
        eager_load_counts: ['users'],
      })
    }
  })
}
function handleLoaded(data: any) {
  userRoleStore().merge(data.data)
}
function show() {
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