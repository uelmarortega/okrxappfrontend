<template>
  <div>
    <Dropdown text="Bottom" placement="left">
      <template #trigger>
        <button class="text-white text-base bg-primary rounded py-1 px-2">
          Add
          <Fa class="ml-2" :icon="['fal', 'chevron-down']"></Fa>
        </button>
      </template>
      <list-group>
        <list-group-item @click="addTeamOkrx">
          Add Team OKRx
        </list-group-item>
        <list-group-item @click="addMemberOkrx" v-if="user">
          Add OKRx for {{ user?.profile?.first_name }}
        </list-group-item>
        <list-group-item @click="addReferenceScoreboard">
          Add Reference Scoreboard
        </list-group-item>
        <list-group-item v-if="canAddSubTeamReferenceOkrx" @click="addSubTeamReferenceScoreboard">
          Add Sub-Team Reference Scoreboard
        </list-group-item>
      </list-group>
    </Dropdown>
    <Create ref="createReferenceScoreboard" class="mr-2" :huddle="huddle" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { useRouter } from 'vue-router'

// custom types
import type { Huddle } from '@/types/Huddle/Huddle'

// store
import { userStore } from '@/stores/user'
import { sessionStore } from '@/stores/session/session'
import { authStore } from '@/stores/auth'
import { huddleUserStore } from '@/stores/huddle/huddle_user'

// composables
import usePermission from '@/composables/usePermission'

// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'
import HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'

// relative components
import Create from './components/Create.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
})

const router = useRouter()

// state
const createReferenceScoreboard = ref<InstanceType<typeof Create>>()

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === sessionStore().meta?.current_user_id))
const huddleUser = computed(() => huddleUserStore().entries.find(i => i.huddle_id === props.huddle.huddle_id && i.user_id === authStore().user?.user_id))
const canAddSubTeamReferenceOkrx = computed(() => {
  return usePermission().isAdmin() ||
    huddleUser.value && [HuddleUserRole.Leader, HuddleUserRole.SecondaryLeader].includes(huddleUser.value.role) ||
    (sessionStore().meta?.current_user_id === authStore().user?.user_id)
})

// functions
function addTeamOkrx() {
  router.push({ name: 'huddle.main.okrxs', query: { okrxable_type: 'team' } })
}

function addMemberOkrx() {
  router.push({ name: 'huddle.main.okrxs', query: { okrxable_type: 'user', okrxable_id: sessionStore().meta?.current_user_id } })
}

function addReferenceScoreboard() {
  if (createReferenceScoreboard.value) {
    createReferenceScoreboard.value.displayType(OkrxDisplayType.Reference)
    createReferenceScoreboard.value.show()
  }
}

function addSubTeamReferenceScoreboard() {
  if (createReferenceScoreboard.value) {
    createReferenceScoreboard.value.displayType(OkrxDisplayType.SubTeamReference)
    createReferenceScoreboard.value.show()
  }
}
</script>