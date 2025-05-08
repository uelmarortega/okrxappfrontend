<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal dark:text-white">General Details</h6>
    <h6 class="mb-4 font-normal text-gray-600 leading-normal dark:text-black-400">
      Search a group or specify team members to participate during the retrospective
    </h6>
    <div class="space-y-4">
      <div>
        <Table :items="form.collaborators">
          <template v-slot:header>
            <tr class="bg-gray-50 th:border dark:bg-black-700">
              <th class="px-4 py-2 text-gray-700 text-left border font-normal text-normal dark:border-gray-600 dark:text-black-400">
                Collaborator
              </th>
              <th class="px-4 py-2 text-gray-700 text-center border font-normal text-normal dark:border-gray-600 dark:text-black-400">
                Read
              </th>
              <th class="px-4 py-2 text-gray-700 text-center border font-normal text-normal dark:border-gray-600 dark:text-black-400">
                Write
              </th>
            </tr>
          </template>

          <template v-slot:body="row">
            <td class="border text-base py-3 px-4 dark:border-gray-600">
              <div class="flex items-center justify-between">
                <div class="flex gap-x-2">
                  <UserAvatar class="rounded-full" :size="40" :user="row.user" />
                  <div>
                    <p class="text-base font-normal leading-normal text-gray-600 dark:text-white">
                      {{ row.user.profile?.full_name }}
                    </p>
                    <p class="text-sm font-normal leading-normal text-gray-600 dark:text-black-400">
                      {{ row.user.profile?.role }}
                    </p>
                  </div>
                </div>
                <div>
                  <Fa :icon="['fal', 'trash-alt']" @click="removeCollaborator(row)" class="text-red-500 cursor-pointer" />
                </div>
              </div>
            </td>
            <td class="border text-center align-middle py-2 px-4 dark:border-gray-600">
              <Radio class="justify-center" :name="`permission_for_user_${row.user_id}`" value="read"
                @change="handlePermissionChange({ ...row, permission: $event.target.value })"
                :checked="row.permission === 'read'" />
            </td>
            <td class="border text-center py-2 px-4 dark:border-gray-600">
              <Radio class="justify-center" :name="`permission_for_user_${row.user_id}`" value="write"
                @change="handlePermissionChange({ ...row, permission: $event.target.value })"
                :checked="row.permission === 'write'" />
            </td>
          </template>
        </Table>
      </div>
      <div>
        <button v-if="isClicked === false" type="button" @click="isClicked = true"
          class="text-sm border border-blue-600 px-2 py-1 text-indigo-600 rounded hover:bg-blue-600 hover:text-white transition ease-in dark:border-gray-600 dark:text-black-400 dark:hover:text-white dark:hover:border-white">
          <Fa :icon="['fal', 'plus']" size="sm" class="dark:text-black-400"/>
          Add
        </button>
        <SearchSelect v-if="isClicked" ref="collaboratorSelect" label="Team Member"
          @selectedItem="handleCollaboratorSelected" :exclude-user-ids="form.collaborators.map((collaborator: any) => collaborator.user_id)
            " />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import Table from '@/components/atomic-design/atoms/Table.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Radio from '@/components/atomic-design/atoms/Radio.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'

//utils
import { ref } from 'vue'

//store
import { reportOutCollaboratorStore } from '@/stores/report_out/report_out_collaborator'

//types
import type { User } from '@/types/User/User'
import type { ReportOutCollaborator } from '@/types/ReportOut/ReportOutCollaborator'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const isClicked = ref(false)
const collaboratorSelect = ref<typeof SearchSelect | null>(null)

function handleCollaboratorSelected(user: User) {
  if (props.form.errors.has('collaborators')) {
    props.form.errors.clear('collaborators')
  }

  let new_collaborator = {
    report_out_id: props.form.report_out_id,
    user_id: user.user_id,
    permission: 'write',
    role: 'collaborator',
    user: user,
    eager_loads: [
      'user.profile',
      'user.positions',
    ]
  }

  reportOutCollaboratorStore()
    .post(new Form(new_collaborator))
    .then((result: any) => {
      toast.success('Collaborator Added.', {
        position: 'top-right',
      })
      props.form.collaborators.push({ ...result })
    })
    .catch(error => console.error(error))

  collaboratorSelect.value?.clear()
}

function handlePermissionChange(collaborator: ReportOutCollaborator) {
  reportOutCollaboratorStore()
    .patch(
      collaborator.report_out_collaborator_id,
      new Form({
        permission: collaborator.permission
      })
    )
    .then(() => {
      toast.success('Permission Changed.', {
        position: 'top-right',
      })
    })
    .catch(error => console.error(error))
}

function removeCollaborator(collaborator: ReportOutCollaborator) {
  Swal.fire({
    title: `Remove ${collaborator.user.profile?.full_name}`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    showConfirmButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    allowOutsideClick: () => !Swal.isLoading()
  }).then((action) => {
    if (action.isConfirmed) {
      reportOutCollaboratorStore()
        .delete(collaborator.report_out_collaborator_id)
        .then(() => {
          props.form.collaborators = props.form.collaborators.filter(
            (collaborator_: { report_out_collaborator_id: Number }) => collaborator_.report_out_collaborator_id !== collaborator.report_out_collaborator_id
          )

          toast.success('Collaborator successfully removed.', {
            position: 'top-right',
          })
        })
        .catch(error => console.error(error))
      Swal.close()
    }
  })
}
</script>
