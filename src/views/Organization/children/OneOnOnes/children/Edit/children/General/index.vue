<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900">General Details</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="custom_room_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Custom Room Name
        </label>
        <FormInput id="custom_room_name" :form="form" field="name" @input="handleEditedName" />
      </div>

      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Description
        </label>
        <FormTextarea id="description" :form="form" field="description" @input="handleEditedDescription" />
      </div>

      <div class="space-y-2">
        <label for="client" class="text-[.875rem] leading-normal text-gray-600 font-normal">Client</label>
        <ClientSearchSelect ref="clientRef" id="client" @selected-item="addClient" @clearItem="removeClient" useSlot>
          <template v-slot:default="item">
            {{ item.name }}
          </template>
        </ClientSearchSelect>
        <div class="text-gray-500 text-sm">
          This 1-on-1 will appear on the client instance you select
        </div>
      </div>

      <div class="space-y-2">
        <label for="participants" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Participants
        </label>
        <div class="flex space-x-4">
          <div class="space-y-2 w-full">
            <label for="leader" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Leader
            </label>
            <div class="flex items-center justify-between border border-gray-200 p-1.5 rounded-md">
              <div class="flex items-start gap-x-2">
                <UserAvatar id="huddle-members" class="text-base font-semibold !text-gray-500" :size="42"
                  :user="form.leader.user" />
                <div>
                  <p class="text-gray-900 font-semibold leading-normal">
                    {{ form.leader.user.profile?.full_name }}
                  </p>
                  <p class="text-sm text-gray-500">
                    {{ form.leader.user.profile?.role ?? 'Unassigned' }}
                  </p>
                </div>
              </div>
              <div>
                <button type="button" @click="openChangeLeaderModal(form.leader.user)" v-tippy="'Change'"
                  class="rounded-full border border-gray-300 inline-flex items-center justify-center p-1.5">
                  <Fa :icon="['fal', 'pen']" />
                </button>
              </div>
            </div>
          </div>
          <div class="space-y-2 w-full">
            <label for="member" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Team Member
            </label>
            <div class="flex items-center justify-between border border-gray-200 p-1.5 rounded-md">
              <div class="flex items-start gap-x-2">
                <UserAvatar id="huddle-members" class="text-base font-semibold !text-gray-500" :size="42"
                  :user="form.member.user" />
                <div>
                  <p class="text-gray-900 font-semibold leading-normal">
                    {{ form.member.user.profile?.full_name }}
                  </p>
                  <p class="text-sm text-gray-500">
                    {{ form.member.user.profile?.role ?? 'Unassigned' }}
                  </p>
                </div>
              </div>
              <div>
                <button type="button" @click="openChangeMemberModal(form.member.user)" v-tippy="'Change'"
                  class="rounded-full border border-gray-300 inline-flex items-center justify-center p-1.5">
                  <Fa :icon="['fal', 'pen']" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-2">
        <label for="observers" class="text-sm text-gray-900 font-normal"> Observers </label>
        <div v-if="observers.length">
          <div class="flex items-center justify-between border border-gray-300 px-3 py-2 rounded-md mb-2"
            v-for="observer in observers" :key="observer.user_id">
            <div class="flex items-center gap-x-2">
              <UserAvatar id="retro_user_participant" class="text-base font-semibold !text-gray-500" :size="35"
                :user="observer" />
              <div class="flex flex-col">
                <p class="text-gray-600 font-base leading-normal">
                  {{ observer.profile?.full_name }}
                </p>
                <p class="text-sm text-gray-500">{{ observer.profile?.role }}</p>
              </div>
            </div>
            <div class="cursor-pointer">
              <Fa :icon="['fal', 'trash-alt']" class="text-red-500" size="lg" @click="removeObserver(observer.user_id)" />
            </div>
          </div>
        </div>

        <div v-if="observers.length == 0" class="p-4 bg-gray-200 flex items-center gap-x-2 rounded-md cursor-pointer"
          @click="showAddObserver = !showAddObserver">
          <Fa :icon="['fal', 'user-plus']" class="text-gray-700" />
          <h6 class="text-gray-700">Add Observer</h6>
        </div>

        <SearchSelect v-if="showAddObserver" ref="selectObserver" label="Observer" @selectedItem="addObserver"
          :exclude-user-ids="excludedUsers" />
      </div>
    </div>
    <ChangeUserModal ref="changeLeaderModal" label="Change Leader" placeholder="Leader" @change-user="handleChangeLeader" />
    <ChangeUserModal ref="changeMemberModal" label="Change Member" placeholder="Member" @change-user="handleChangeMember" />
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import ClientSearchSelect from '@/components/atomic-design/molecules/ClientSearchSelect.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import ChangeUserModal from './components/ChangeUserModal.vue'

//utils
import { nextTick, onMounted, ref } from 'vue'
import { useDebounceFn } from '@vueuse/core'
import { useToast } from 'vue-toast-notification'
import 'vue-toast-notification/dist/theme-bootstrap.css'

//types
import type { User } from '@/types/User/User'
import { useRoute } from 'vue-router'

//store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const toast = useToast()
const route = useRoute()
const clientRef = ref<typeof ClientSearchSelect | null>(null)
const changeLeaderModal = ref<typeof ChangeUserModal | null>(null)
const changeMemberModal = ref<typeof ChangeUserModal | null>(null)
const showAddObserver: any = ref(false)
const observers = ref<User[]>([])
const selectObserver: any = ref(null)
const excludedUsers = ref<Array<Number>>([])

const handleEditedName = useDebounceFn((name: string) => {
  updateOneOnOneDetails({ name }, '1:1 Name Updated')
}, 700)

const handleEditedDescription = useDebounceFn((description: string) => {
  updateOneOnOneDetails({ description }, '1:1 Description Updated')
}, 700)


async function addObserver(user: User) {
  observers.value.push(user)
  props.form.observers.push(user.user_id)
  excludedUsers.value.push(user.user_id)

  await nextTick()

  selectObserver.value.clear()
}

function handleChangeLeader(leader: User) {
  oneOnOneUserStore().patch(
    props.form.leader.one_on_one_user_id,
    new Form({
      user_id: leader.user_id
    })
  )
    .then(() => {
      props.form.leader = {...props.form.leader, user: leader}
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
      props.form.member = {...props.form.member, user: member}
      toast.success('Member changed', {
        position: 'top-right',
      })
    }).catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function removeObserver(user_id: Number) {
  observers.value = observers.value.filter(
    (observer: { user_id: Number }) => observer.user_id != user_id
  )
  props.form.observers = props.form.observers.filter(
    (observer_id: Number) => observer_id != user_id
  )

  excludedUsers.value = excludedUsers.value.filter((excluded_id: Number) => excluded_id != user_id)
}

function addClient(client: any) {
  props.form.client = client
  props.form.client_id = client.organization_id
}

function removeClient() {
  props.form.client = null
  props.form.client_id = null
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
    clientRef.value?.select(props.form.client)
  }

  if (props.form.one_on_one_users) {
    observers.value = props.form.one_on_one_users.filter((user: { role: string }) => user.role === 'observer')
  }
})
</script>
