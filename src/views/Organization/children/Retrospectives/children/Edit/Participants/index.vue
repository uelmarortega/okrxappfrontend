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
            v-for="retro_huddle in form.huddles" :key="retro_huddle.huddle_id">
            <div>
              <p class="text-[.875rem] font-normal leading-relaxed text-gray-600 dark:text-black-400">
                {{ retro_huddle.huddle.name }}
              </p>
            </div>
            <div>
              <Fa :icon="['fal', 'times']" size="lg" class="text-red-500 cursor-pointer" @click="removeHuddle(retro_huddle)" />
            </div>
          </div>
        </div>
        <HuddleSearchSelect ref="huddleSelect" id="huddle" @selected-item="handleSelectHuddle"
        :exclude-huddle-ids="form.huddles.map((huddle: any) => huddle.huddle_id)" useSlot>
          <template v-slot:default="item">
            <div class="block space-y-1">
              <p class="text-sm dark:text-white">{{ item.name }}</p>
              <p class="text-sm text-gray-500 dark:text-black-400">{{ item.huddle_users.length }} team members</p>
            </div>
          </template>
        </HuddleSearchSelect>
      </div>
      <div class="space-y-2" v-if="members.length">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Individuals
        </label>
        <div class="flex items-center justify-between border border-gray-300 px-4 py-3 rounded-md dark:border-gray-600"
          v-for="member in members" :key="member.user_id">
          <div class="flex items-center gap-x-2">
            <UserAvatar id="retro_user_participant" class="text-base font-semibold !text-gray-500" :size="35"
              :user="member.user" />
            <div class="flex flex-col">
              <p class="text-gray-600 font-medium leading-normal dark:text-white">
                {{ member.user.profile?.full_name }}
              </p>
              <p class="text-sm text-gray-500 dark:text-black-400">{{ member.user.profile?.role }}</p>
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

//dependencies
import { nextTick, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

//store
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'
import { retrospectiveHuddleStore } from '@/stores/retrospective/retrospective_huddle'

//types
import type { RetrospectiveHuddle } from '@/types/Retrospective/RetrospectiveHuddle'
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser'
import type { Huddle } from '@/types/Huddle/Huddle'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const route = useRoute()
const showAddMember = ref(false)
const members = ref<RetrospectiveUser[]>([])
const membersSelect = ref<typeof SearchSelect | null>(null)
const huddleSelect = ref<typeof HuddleSearchSelect | null>(null)
const huddle_ids = ref<number[]>([])

async function handleSelectHuddle(huddle: Huddle) {
  retrospectiveHuddleStore()
    .post(new Form({
      'retrospective_id': route.params.retrospective_id,
      'huddle_id': huddle.huddle_id,
      'eager_loads': ['huddle']
    }))
    .then((result: any) => {
      props.form.huddles.push({ ...result })
      huddle_ids.value.push(huddle.huddle_id)
      toast.success('A huddle has been added', {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })

  await nextTick
  huddleSelect.value?.clear()
}

function removeHuddle(retro_huddle: RetrospectiveHuddle) {
  retrospectiveHuddleStore()
    .delete(retro_huddle.retrospective_huddle_id)
    .then(() => {
      props.form.huddles = props.form.huddles.filter((h: { huddle_id: number }) => h.huddle_id !== retro_huddle.huddle_id)
      huddle_ids.value = huddle_ids.value.filter(id => id !== retro_huddle.huddle_id)
      toast.success('A huddle has been removed', {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function handleMemberSelected(user: RetrospectiveUser) {
  retrospectiveUserStore()
    .post(new Form({
      'retrospective_id': route.params.retrospective_id,
      'user_id': user.user_id,
      'role': 'contributor',
      'order': members.value.length + 1,
      'eager_loads': ['user.profile']
    }))
    .then((result: any) => {
      members.value.push({ ...result })
      props.form.participants.push({ ...result })
      toast.success('A participant has been added', {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
    .finally(() => membersSelect.value?.clear())
}

function removeMember(member: RetrospectiveUser) {
  retrospectiveUserStore()
    .delete(member.retrospective_user_id)
    .then(() => {
      members.value = members.value.filter((f) => f.user_id !== member.user_id)
      props.form.participants = props.form.participants.filter((participant: { user_id: number }) => participant.user_id !== member.user_id)
      toast.success('A participant has been removed', {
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
  if (props.form.participants) {
    members.value = props.form.participants
      .filter((participant: { role: string }) => participant.role !== 'facilitator')
  }
})
</script>
