<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal dark:text-white">Participants</h6>
    <h6 class="font-normal text-gray-600 leading-normal mb-4 dark:text-black-400">
      Search a group or specify team members to participate during the retrospective
    </h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Select from Huddle Group
        </label>
        <div class="grid grid-cols-2 items-center gap-1 border border-gray-300 rounded p-1 dark:border-gray-600" v-if="form.huddles.length">
          <div class="flex items-center justify-between bg-gray-200 px-3 py-1.5 rounded cursor-auto dark:bg-black-600"
            v-for="huddle in form.huddles" :key="huddle.id">
            <div>
              <p class="text-[.875rem] font-normal leading-relaxed text-gray-600 dark:text-black-400">
                {{ huddle.name }}
              </p>
            </div>
            <div>
              <Fa :icon="['fal', 'times']" size="lg" class="text-red-500 cursor-pointer" @click="removeHuddle(huddle)" />
            </div>
          </div>
        </div>
        <HuddleSearchSelect ref="huddleSelect" id="huddle" @selected-item="handleSelectHuddle"
          :exclude-huddle-ids="form.huddle_ids" useSlot>
          <template v-slot:default="item">
            <div class="block space-y-1">
              <p class="text-sm">{{ item.name }}</p>
              <p class="text-sm text-gray-500">{{ item.huddle_users.length }} team members</p>
            </div>
          </template>
        </HuddleSearchSelect>
      </div>
      <div class="space-y-2" v-if="form.members.length">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Individuals
        </label>
        <div class="flex items-center justify-between border border-gray-300 px-4 py-3 rounded-md dark:border-gray-600"
          v-for="member in form.members" :key="member.user_id">
          <div class="flex items-center gap-x-2">
            <UserAvatar id="retro_user_participant" class="text-base font-semibold !text-gray-500" :size="35"
              :user="member" />
            <div class="flex flex-col">
              <p class="text-gray-600 font-medium leading-normal dark:text-white">
                {{ member.profile?.full_name }}
              </p>
              <p class="text-sm text-gray-500 dark:text-black-400">{{ member.profile?.role }}</p>
            </div>
          </div>
          <div class="cursor-pointer">
            <Fa :icon="['fal', 'trash-alt']" class="text-red-500" size="lg" @click="removeMember(member)" />
          </div>
        </div>
      </div>
      <div class="p-4 bg-gray-200 flex items-center gap-x-2 rounded-md cursor-pointer dark:bg-black-900/50"
        @click="showAddMember = !showAddMember">
        <Fa :icon="['fal', 'user-plus']" class="text-gray-700 dark:text-black-400" />
        <h6 class="text-gray-700 dark:text-black-400">Add Member</h6>
      </div>
      <div v-if="showAddMember">
        <SearchSelect ref="membersSelect" label="Members" @selectedItem="handleMemberSelected"
          :exclude-user-ids="form.participants.map((participant: User) => participant.user_id)" />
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
import { nextTick, ref } from 'vue'

//types
import type { User } from '@/types/User/User'
import type { Huddle } from '@/types/Huddle/Huddle'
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
const membersSelect = ref<typeof SearchSelect | null>(null)
const huddleSelect = ref<typeof HuddleSearchSelect | null>(null)

async function handleSelectHuddle(huddle: Huddle) {
  props.form.huddle_ids.push(huddle.huddle_id)
  props.form.huddles.push({ id: huddle.huddle_id, name: huddle.name })

  await nextTick
  huddleSelect.value?.clear()
}

function removeHuddle(huddle: selectedHuddle) {
  props.form.huddle_ids = props.form.huddle_ids.filter((id: number) => id !== huddle.id)
  props.form.huddles = props.form.huddles.filter((h: { id: number }) => h.id !== huddle.id)
}

function handleMemberSelected(user: User) {
  props.form.participants.push({ user_id: user.user_id, role: 'contributor' })
  props.form.members.push(user)

  membersSelect.value?.clear()
}

function removeMember(member: User) {
  props.form.participants = props.form.participants.filter(
    (participant: { user_id: number }) => participant.user_id !== member.user_id
  )

  props.form.members = props.form.members.filter((f: { user_id: number }) => f.user_id !== member.user_id)
}
</script>
