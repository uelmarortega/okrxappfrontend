<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 dark:text-white">General Details</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="custom_room_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Custom Room Name
        </label>
        <FormInput id="custom_room_name" :form="form" field="name" />
        <div>
          <CheckBox v-model="form.enableAutogenerate">
            Auto-generate room name format after selecting the participants
          </CheckBox>
        </div>
      </div>

      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Description
        </label>
        <FormTextarea id="description" :form="form" field="description" />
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
            <SearchSelect ref="leaderRef" id="leader" label="Leader" @selectedItem="addLeader" @clearItem="removeLeader"
              :form="form" field="leader_user_id" />
          </div>
          <div class="space-y-2 w-full">
            <label for="member" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Team Member
            </label>
            <SearchSelect ref="memberRef" id="member" label="Team Member" @selectedItem="addMember"
              @clearItem="removeMember" :addition-query="filterMemberByClient" :form="form" field="member_user_id" />
          </div>
        </div>
      </div>

      <div class="space-y-2">
        <label for="observers" class="text-sm text-gray-900 font-normal dark:text-black-400"> Observers </label>
        <div v-if="form.observer_users.length">
          <div class="flex items-center justify-between border border-gray-300 px-3 py-2 rounded-md mb-2 dark:border-gray-600"
            v-for="observer in form.observer_users" :key="observer.user_id">
            <div class="flex items-center gap-x-2">
              <UserAvatar id="retro_user_participant" class="text-base font-semibold !text-gray-500" :size="35"
                :user="observer" />
              <div class="flex flex-col">
                <p class="text-gray-600 font-base leading-normal dark:text-white">
                  {{ observer.profile?.full_name }}
                </p>
                <p class="text-sm text-gray-500 dark:text-black-400">{{ observer.profile?.role }}</p>
              </div>
            </div>
            <div class="cursor-pointer">
              <Fa :icon="['fal', 'trash-alt']" class="text-red-500" size="lg" @click="removeObserver(observer.user_id)" />
            </div>
          </div>
        </div>

        <div v-if="!showAddObserver" class="p-4 bg-gray-200 flex items-center gap-x-2 rounded-md cursor-pointer dark:bg-black-900/50"
          @click="showAddObserver = !showAddObserver">
          <Fa :icon="['fal', 'user-plus']" class="text-gray-700 dark:text-black-400" />
          <h6 class="text-gray-700 dark:text-black-400">Add Observer</h6>
        </div>

        <SearchSelect v-if="showAddObserver" ref="selectObserver" label="Observer" @selectedItem="addObserver"
          :exclude-user-ids="[...form.observers, form.leader_user_id, form.member_user_id]" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import ClientSearchSelect from '@/components/atomic-design/molecules/ClientSearchSelect.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'

//dependencies
import { computed, onMounted, ref, watch } from 'vue'

//types
import type { User } from '@/types/User/User'

//store
import { authStore } from '@/stores/auth'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const showAddObserver: any = ref(false)
const clientRef = ref<typeof ClientSearchSelect | null>(null)
const leaderRef = ref<typeof SearchSelect | null>(null)
const memberRef = ref<typeof SearchSelect | null>(null)
const selectObserver: any = ref(null)
const memberFirstName = ref('')
const filterMemberByClient = computed(() => {
  return {
    client_id: props.form.client_id
  }
})

function addLeader(user: User) {
  props.form.leader = user
  props.form.leader_user_id = user.user_id
}

function removeLeader() {
  props.form.leader = null
  props.form.leader_user_id = null
}

function addMember(user: User) {
  props.form.member = user
  props.form.member_user_id = user.user_id
  memberFirstName.value = user.profile?.first_name!
}

function removeMember() {
  props.form.member = null
  props.form.member_user_id = null
  memberFirstName.value = ''
}

async function addObserver(user: User) {
  props.form.observer_users.push(user)
  props.form.observers.push(user.user_id)

  selectObserver.value.clear()
}

function removeObserver(user_id: Number) {
  props.form.observer_users = props.form.observer_users.filter(
    (observer: { user_id: Number }) => observer.user_id != user_id
  )
  props.form.observers = props.form.observers.filter(
    (observer_id: Number) => observer_id != user_id
  )
}

function addClient(client: any) {
  props.form.client = client
  props.form.client_id = client.organization_id
}

function removeClient() {
  props.form.client = null
  props.form.client_id = null
}

onMounted(() => {
  if (props.form.leader) {
    leaderRef.value?.select(props.form.leader)
  }

  if (props.form.member) {
    memberRef.value?.select(props.form.member)
  }

  if (props.form.client) {
    clientRef.value?.select(props.form.client)
  }
})

watch(
  memberFirstName,
  (member_name: string) => {
    if (! props.form.enableAutogenerate) {
      return
    }

    if (member_name) {
      if (!props.form.name) {
        props.form.name = `1 on 1 session with ${member_name}`
      }

      if (props.form.errors.has('name')) {
        props.form.errors.clear('name')
      }
    } else {
      props.form.name = null
    }
  }
)
</script>
