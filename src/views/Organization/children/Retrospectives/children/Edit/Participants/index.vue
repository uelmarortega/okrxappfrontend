<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal">Participants</h6>
    <h6 class="font-normal text-gray-600 leading-normal mb-4">
      Search a group or specify team members to participate during the retrospective
    </h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">Select from Huddle Group
        </label>
        <div class="grid grid-cols-2 items-center gap-1 border border-gray-300 rounded p-1" v-if="huddleSelected.length">
          <div class="flex items-center justify-between bg-gray-200 px-3 py-1.5 rounded cursor-auto"
            v-for="huddle in huddleSelected" :key="huddle.id">
            <div>
              <p class="text-[.875rem] font-normal leading-relaxed text-gray-600">
                {{ huddle.name }}
              </p>
            </div>
            <div>
              <Fa :icon="['fal', 'times']" size="lg" class="text-red-500 cursor-pointer" @click="removeHuddle(huddle)" />
            </div>
          </div>
        </div>
        <HuddleSearchSelect ref="huddleSelect" id="client" @selected-item="handleSelectHuddle"
          :exclude-huddle-ids="huddleSelected.map((huddle) => huddle.id)" useSlot>
          <template v-slot:default="item">
            <div class="block space-y-1">
              <p>{{ item.name }}</p>
              <p class="text-sm text-gray-500">{{ item.huddle_users.length }} team members</p>
            </div>
          </template>
        </HuddleSearchSelect>
      </div>
      <div class="space-y-2" v-if="members.length">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Individuals
        </label>
        <div class="flex items-center justify-between border border-gray-300 px-4 py-3 rounded-md"
          v-for="member in members" :key="member.user_id">
          <div class="flex items-center gap-x-2">
            <UserAvatar id="retro_user_participant" class="text-base font-semibold !text-gray-500" :size="35"
              :user="member" />
            <div class="flex flex-col">
              <p class="text-gray-600 font-medium leading-normal">
                {{ member.profile?.full_name }}
              </p>
              <p class="text-sm text-gray-500">{{ member.profile?.role }}</p>
            </div>
          </div>
          <div class="cursor-pointer">
            <Fa :icon="['fal', 'trash-alt']" class="text-red-500" size="lg" @click="removeMember(member)" />
          </div>
        </div>
      </div>
      <div class="p-4 bg-gray-200 flex items-center gap-x-2 rounded-md cursor-pointer"
        @click="showAddMember = !showAddMember">
        <Fa :icon="['fal', 'user-plus']" class="text-gray-700" />
        <h6 class="text-gray-700">Add Member</h6>
      </div>
      <div v-if="showAddMember">
        <SearchSelect ref="membersSelect" label="Members" @selectedItem="handleMemberSelected"
          :exclude-user-ids="form.participants.map((participant: RetrospectiveUser) => participant.user_id)" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'

//vue
import { nextTick, ref, watchEffect } from 'vue'

//types
import type { User } from '@/types/User/User'
import type { Huddle } from '@/types/Huddle/Huddle'
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser'
interface selectedHuddle {
  id: number
  name: string
}

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const showAddMember = ref(false)
const members = ref<User[]>([])
const membersSelect = ref<typeof SearchSelect | null>(null)
const huddleSelect = ref<typeof HuddleSearchSelect | null>(null)
const huddleSelected = ref<selectedHuddle[]>([])

async function handleSelectHuddle(huddle: Huddle) {
  props.form.huddle_ids.push(huddle.huddle_id)
  huddleSelected.value.push({ id: huddle.huddle_id, name: huddle.name })

  await nextTick
  huddleSelect.value?.clear()
}

function removeHuddle(huddle: selectedHuddle) {
  props.form.huddle_ids = props.form.huddle_ids.filter((id: number) => id !== huddle.id)
  huddleSelected.value = huddleSelected.value.filter((h) => h.id !== huddle.id)
}

function handleMemberSelected(user: User) {
  props.form.participants.push({ user_id: user.user_id, role: 'contributor' })
  members.value.push(user)

  membersSelect.value?.clear()
}

function removeMember(member: User) {
  props.form.participants = props.form.participants.filter(
    (participant: { user_id: number }) => participant.user_id !== member.user_id
  )

  members.value = members.value.filter((f) => f.user_id !== member.user_id)
}

watchEffect(() => {
  if (props.form.huddles) {
    huddleSelected.value = props.form.huddles.map((huddle: { huddle_id: number; name: string }) => { return { id: huddle.huddle_id, name: huddle.name } })
  }

  if (props.form.participants) {
    members.value = props.form.participants
      .filter((participant: { role: string }) => participant.role !== 'facilitator')
      .map((participant: RetrospectiveUser) => {
        return { ...participant.user }
      })
  }
})
</script>
