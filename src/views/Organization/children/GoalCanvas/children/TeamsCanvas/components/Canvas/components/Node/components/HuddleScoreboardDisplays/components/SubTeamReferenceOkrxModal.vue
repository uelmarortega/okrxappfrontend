<template>
  <Modal ref="modal" @hidden="goalCanvasStore().closeSubTeamReferenceModal">
    <div class="w-[800px]">
      <div class="bg-white p-4 flex justify-between items-center border-b rounded-t">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal">Sub-Team Reference OKRxs</h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>

      <div v-if="huddle" class="w-full flex flex-col bg-white px-4 py-2 rounded-b min-h-[350px]">
        <PerfectScrollbar class="w-[98%] flex justify-center pb-2">
          <Members class="flex-shrink-0" v-if="teamMembers" :teamMembers="teamMembers" :max="teamMembers.length"
            :huddleUsersCount="teamMembers.length" :clickable="true" :selectedHuddleUser="selectedTeamMember"
            @selectedTeamMember="handleSelectedTeamMember" />
        </PerfectScrollbar>

        <h5 v-if="selectedTeamMember === null" class="text-gray-400 flex items-center justify-center">
          Select Team Member
        </h5>

        <div v-else>
          <OkrxDisplays class="mt-3" :okrxDisplayableId="huddle.huddle_id" okrxDisplayableType="huddle"
            :okrxDisplayType="OkrxDisplayType.SubTeamReference" :ownerId="selectedTeamMember.user_id" />
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// dependencies
import { computed, ref } from 'vue'

// components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import OkrxDisplays from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/index.vue'
import Members from '../../Members/index.vue'

// type
import type { Huddle } from '@/types/Huddle/Huddle'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

// enums
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'
import HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'

// store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas'

// composables
import usePermission from '@/composables/usePermission'

const modal = ref()
const huddle = ref<Huddle>()
const selectedTeamMember = ref<HuddleUser | null>(null)
const teamMembers = computed(() => {
  return huddle.value?.huddle_users.filter((i: HuddleUser) => {
    if (isAbleToAddSubTeamReferenceOkrx(i.role)) {
      return i
    }
  })
})

function show() {
  if (modal.value) {
    huddle.value = goalCanvasStore().currentItem
    modal.value.show()
  }
}

function hide() {
  modal.value?.hide()
}

function handleSelectedTeamMember(huddleUser: HuddleUser) {
  selectedTeamMember.value = huddleUser
}

function isAbleToAddSubTeamReferenceOkrx(role: HuddleUserRole) {
  if (role === HuddleUserRole.Observer) {
    return false
  }

  return usePermission().isAdmin() || [HuddleUserRole.Leader, HuddleUserRole.SecondaryLeader].includes(role)
}

defineExpose({
  show,
  hide
})
</script>