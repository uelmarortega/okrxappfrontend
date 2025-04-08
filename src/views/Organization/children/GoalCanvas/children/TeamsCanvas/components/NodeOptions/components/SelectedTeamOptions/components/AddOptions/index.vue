<template>
  <Dropdown dontCloseOnContentClick align="bottom" width="[180px]">
    <template #trigger>
      <button
        class="py-1 px-3 text-green-500 text-[12px] font-bold flex hover:text-white border border-green-500 p-1 rounded-md hover:bg-green-500">
        + Add
        <Fa :icon="['fal', 'chevron-down']" class="text-[10px] mt-[3px] ml-1" />
      </button>
    </template>

    <template #content="{ }">
      <div class="w-[180px] dark:bg-black-600">
        <div class="py-1 border-b dark:border-b-gray-600 dark:hover:bg-black-700 dark:text-black-400" @click="addModalComp.show()">
          <div class="hover:bg-slate-100 p-3 dark:hover:bg-black-700">
            <span class=" ml-3">Child Team</span>
          </div>
        </div>
        <div class="py-1 border-b dark:border-b-gray-600">
          <div class="hover:bg-slate-100 dark:hover:bg-black-700 dark:text-black-400 p-3 cursor-pointer" @click="showAddFunction('member')">
            <span class=" ml-3"> Team Member </span>
          </div>
          <div class="hover:bg-slate-100 dark:hover:bg-black-700 dark:text-black-400 p-3 cursor-pointer" @click="showAddFunction('observer')">
            <span class=" ml-3"> Observer </span>
          </div>
        </div>
        <div class="py-1 cursor-pointer" @click="createOKRX!.show()">
          <div class="hover:bg-slate-100 dark:hover:bg-black-700 dark:text-black-400 p-3">
            <span class=" ml-3"> Add OKRX </span>
          </div>
        </div>
      </div>
    </template>
  </Dropdown>
  <AddHuddleUsers ref="addHuddleUsers" :addDetails="details" />
  <AddModal ref="addModalComp" :parent-huddle="huddle" />
  <CreateOKRX ref="createOKRX" />
</template>
<script setup lang="ts">
//npm
import { ref, type PropType } from 'vue';

//common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import AddHuddleUsers from './components/AddHuddleUsers/index.vue';
import AddModal from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/Canvas/components/AddModal/index.vue'
import CreateOKRX from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/NodeOptions/components/SelectedTeamOptions/components/AddOptions/components/CreateOKRX/index.vue'
//type
import type { Huddle } from '@/types/Huddle/Huddle';

type role = "member" | "observer"

defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    default: null
  },
})

const addHuddleUsers = ref()
const details = ref<role>('member')
const addModalComp = ref()
const createOKRX = ref<typeof CreateOKRX>()

function showAddFunction(value: role) {
  details.value = value
  addHuddleUsers.value.show()
}
</script>