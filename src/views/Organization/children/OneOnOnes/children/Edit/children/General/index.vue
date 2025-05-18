<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 dark:text-white">General Details</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="custom_room_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Custom Room Name
        </label>
        <FormInput id="custom_room_name" :form="form" field="name" @input="handleEditedName" />
      </div>

      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Description
        </label>
        <FormTextarea id="description" :form="form" field="description" @input="handleEditedDescription" />
      </div>

      <div class="space-y-2" v-if="authStore().isCurrentOrganizationGoTeam">
        <label for="client" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Client</label>
        <ClientSearchSelect ref="clientRef" id="client" @selected-item="addClient" @clearItem="removeClient" useSlot>
          <template v-slot:default="item">
            {{ item.name }}
          </template>
        </ClientSearchSelect>
        <div class="text-gray-500 text-sm dark:text-black-400">
          This 1-on-1 will appear on the client instance you select
        </div>
      </div>

      <div class="space-y-2">
        <label for="participants" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Participants
        </label>
        <div class="flex space-x-4">
          <div class="space-y-2 w-full">
            <label for="leader" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Leader
            </label>
            <div class="flex items-center justify-between border border-gray-200 p-1.5 rounded-md dark:border-gray-600">
              <div class="flex items-start gap-x-2">
                <UserAvatar id="huddle-members" class="text-base font-semibold !text-gray-500" :size="42"
                  :user="form.leader.user" />
                <div>
                  <p class="text-gray-900 font-semibold leading-normal dark:text-white">
                    {{ form.leader.user.profile?.full_name }}
                  </p>
                  <p class="text-sm text-gray-500 dark:text-black-400">
                    {{ form.leader.user.profile?.role ?? 'Unassigned' }}
                  </p>
                </div>
              </div>
              <div>
                <button type="button" @click="openChangeLeaderModal(form.leader.user)" v-tippy="'Change'"
                  class="rounded-full border border-gray-300 inline-flex items-center justify-center p-1.5 dark:text-black-400  dark:border-gray-600">
                  <Fa :icon="['fal', 'pen']" />
                </button>
              </div>
            </div>
          </div>
          <div class="space-y-2 w-full">
            <label for="member" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Team Member
            </label>
            <div class="flex items-center justify-between border border-gray-200 p-1.5 rounded-md dark:border-gray-600">
              <div class="flex items-start gap-x-2">
                <UserAvatar id="huddle-members" class="text-base font-semibold !text-gray-500" :size="42"
                  :user="form.member.user" />
                <div>
                  <p class="text-gray-900 font-semibold leading-normal dark:text-white">
                    {{ form.member.user.profile?.full_name }}
                  </p>
                  <p class="text-sm text-gray-500 dark:text-black-400">
                    {{ form.member.user.profile?.role ?? 'Unassigned' }}
                  </p>
                </div>
              </div>
              <div>
                <button type="button" @click="openChangeMemberModal(form.member.user)" v-tippy="'Change'"
                  class="rounded-full border border-gray-300 inline-flex items-center justify-center p-1.5 dark:text-black-400 dark:border-gray-600">
                  <Fa :icon="['fal', 'pen']" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Observers v-if="oneOnOne" :one-on-one="oneOnOne" />
    </div>
    <ChangeUserModal ref="changeLeaderModal" label="Change Leader" placeholder="Leader"
      @change-user="handleChangeLeader" />
    <ChangeUserModal ref="changeMemberModal" label="Change Member" placeholder="Member"
      @change-user="handleChangeMember" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { useRoute } from 'vue-router'

//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import ClientSearchSelect from '@/components/atomic-design/molecules/ClientSearchSelect.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import ChangeUserModal from './components/ChangeUserModal.vue'

//utils
import { computed, onMounted, ref } from 'vue'
import { useDebounceFn } from '@vueuse/core'

//types
import type { User } from '@/types/User/User'

//store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { clientableStore } from '@/stores/clientable/clientable'
import { authStore } from '@/stores/auth'

// relative components
import Observers from './components/Observers/index.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const route = useRoute()
const clientRef = ref<typeof ClientSearchSelect | null>(null)
const changeLeaderModal = ref<typeof ChangeUserModal | null>(null)
const changeMemberModal = ref<typeof ChangeUserModal | null>(null)

// computed
const oneOnOne = computed(() => oneOnOneStore().entries.find(i => i.one_on_one_id == Number(route.params.one_on_one_id)))

const handleEditedName = useDebounceFn((name: string) => {
  updateOneOnOneDetails({ name }, '1:1 Name Updated')
}, 700)

const handleEditedDescription = useDebounceFn((description: string) => {
  updateOneOnOneDetails({ description }, '1:1 Description Updated')
}, 700)

function handleChangeLeader(leader: User) {
  oneOnOneUserStore().patch(
    props.form.leader.one_on_one_user_id,
    new Form({
      user_id: leader.user_id
    })
  )
    .then(() => {
      props.form.leader = { ...props.form.leader, user: leader }
      toast.success('Leader changed', {
        position: 'top-right',
      })
    }).catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function handleChangeMember(member: User) {
  oneOnOneUserStore().patch(
    props.form.member.one_on_one_user_id,
    new Form({
      user_id: member.user_id
    })
  )
    .then(() => {
      props.form.member = { ...props.form.member, user: member }
      toast.success('Member changed', {
        position: 'top-right',
      })
    }).catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function addClient(client: any) {
  clientableStore().post(
    new Form({
      'organization_id': Number(client.organization_id),
      'resource_type': 'one_on_one',
      'resource_id': Number(route.params.one_on_one_id)
    })
  )
    .then((result: any) => {
      props.form.client = result
      props.form.client_id = client.organization_id
      toast.success('Client changed', {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function removeClient() {
  clientableStore()
    .delete(props.form.client.clientable_id)
    .then(() => {
      props.form.client_id = null
      props.form.client = null
      toast.success('Client removed', {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function openChangeLeaderModal(user: User) {
  if (changeLeaderModal.value) {
    changeLeaderModal.value.selectUser(user)
    changeLeaderModal.value.show()
  }
}

function openChangeMemberModal(user: User) {
  if (changeMemberModal.value) {
    changeMemberModal.value.selectUser(user)
    changeMemberModal.value.show()
  }
}

function updateOneOnOneDetails(details: {}, message: string) {
  oneOnOneStore()
    .patch(
      Number(route.params.one_on_one_id),
      new Form({ ...details })
    )
    .then(() => {
      toast.success(message, {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

onMounted(() => {
  if (props.form.client) {
    clientRef.value?.defaultSelected(props.form.client.client)
  }
})
</script>
