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
                  <Fa :icon="['fal', 'lock']" v-if="row.user_id === authStore().user?.user_id" />
                  <Fa :icon="['fal', 'trash-alt']" @click="removeCollaborator(row.user_id)"
                    class="text-red-500 cursor-pointer" v-else />
                </div>
              </div>
            </td>
            <td class="border text-center align-middle py-2 px-4 dark:border-gray-600">
              <Radio class="justify-center" :name="`permission_for_user_${row.user_id}`" v-model="row.permission"
                :value="row.permission" :checked="row.permission === 'read'"
                :disabled="row.user_id === authStore().user?.user_id" />
            </td>
            <td class="border text-center py-2 px-4 dark:border-gray-600">
              <Radio class="justify-center" :name="`permission_for_user_${row.user_id}`" v-model="row.permission"
                :value="row.permission" :checked="row.permission === 'write'"
                :disabled="row.user_id === authStore().user?.user_id" />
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
import { authStore } from '@/stores/auth'

//types
import type { User } from '@/types/User/User'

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

  props.form.collaborators.push({
    user_id: user.user_id,
    permission: 'write',
    role: 'collaborator',
    user: user
  })

  collaboratorSelect.value?.clear()
}

function removeCollaborator(user_id: Number) {
  props.form.collaborators = props.form.collaborators.filter(
    (collaborator: { user_id: Number }) => collaborator.user_id !== user_id
  )
}
</script>
