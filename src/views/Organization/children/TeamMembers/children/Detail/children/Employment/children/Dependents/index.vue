<template>
  <div class="w-full mx-auto py-[50px] px-60">
    <div class="flex flex-row">
      <label class="text-[#0b153e] text-[15px] font-semibold mr-2 dark:text-black-400">Family Members</label>
      <div class="flex items-center" v-if="show">
        <spinner /><span class="ml-1">Adding ...</span>
      </div>
    </div>
    <Table
      class="mt-[10px] dark:bg-black-900"
      :items="employmentDependents"
      :identifier-field="'employment_dependent_id'"
    >
      <template v-slot:header>
        <tr class="bg-gray-50 dark:bg-black-900 dark:text-black-400">
          <th class="text-start px-4 py-3 w-[248px] text-gray-700 border font-bold dark:text-black-400 dark:border-gray-700">
            Full Name
          </th>
          <th class="text-start px-4 py-2 w-[148px] text-gray-700 border font-bold dark:text-black-400 dark:border-gray-700">
            Relationship
          </th>
          <th class="text-start px-4 py-2 w-[224px] text-gray-700 border font-bold dark:text-black-400 dark:border-gray-700">
            Contact Number
          </th>
          <th class="text-start px-4 py-2 w-[222px] text-gray-700 border-b border-t !border-r-none font-bold dark:text-black-400 dark:border-gray-700">
            As Emergency Contact
          </th>
          <th class="w-[40px] bg-gray-50 border-t dark:border-t-gray-700 dark:bg-black-900">
            
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="px-3 py-3 border text-base dark:border-gray-700" @click="selectItem(row.employment_dependent_id)">
          <FullName :employmentDependent="row" @show-spiner="isShowSpinner" />
        </td>
        <td class="px-4 py-4 border text-base dark:border-gray-700" @click="selectItem(row.employment_dependent_id)">
          <Relationship :employmentDependent="row" @show-spiner="isShowSpinner" />
        </td>
        <td class="px-4 py-4 border text-base dark:border-gray-700" @click="selectItem(row.employment_dependent_id)">
          <ContactNo :employmentDependent="row" @show-spiner="isShowSpinner" />
        </td>
        <td class="px-4 py-4 text-base dark:border-gray-700" @click="selectItem(row.employment_dependent_id)">
          <AsEmergencyContact :employmentDependent="row" @show-spiner="isShowSpinner" />
        </td>
        <DeleteDependent :activeItem="activeItem || 0" :identifier="row.employment_dependent_id" />
      </template>
    </Table>
    <AddDependent
      v-if="isAdd"
      @closeAddForm="close()"
      @show-spiner="isShowSpinner"
      @update-added="employmentEntries"
    />
    <button
      class="text-[#4D11F6] mt-3 hover:bg-[#4D11F6] rounded-md p-[4px] hover:text-white dark:text-white"
      @click="add()"
      v-if="!isAdd"
    >
      <Fa :icon="['fal', 'plus']" class="w-[7px]" /><span class="text-[12px]">
        Add Family Member</span
      >
    </button>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, computed, ref, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'

// atom components
import Table from '@/components/atomic-design/atoms/Table.vue'

//common components
import FullName from './components/FullName.vue'
import Relationship from './components/Relationship.vue'
import ContactNo from './components/ContactNo.vue'
import AsEmergencyContact from './components/AsEmergencyContact.vue'
import DeleteDependent from './components/DeleteDependent.vue'
import AddDependent from './components/AddDependent.vue'

//type
import type { User } from '@/types/User/User'

//store
import { employmentDependentStore } from '@/stores/employment/employment_dependents'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const employmentDependents = computed(() => {
  return employmentDependentStore().entries.filter(
    (user: any) => user.user_id === props.current_member?.user_id
  )
})

const activeItem = ref(null)

const isAdd = ref(false)

const show = ref(false)

function selectItem(value: any) {
  isAdd.value = false
  activeItem.value = value
}

function add() {
  activeItem.value = null
  isAdd.value = true
}

function close() {
  isAdd.value = false
}

function isShowSpinner(value: any) {
  show.value = value
}

function employmentEntries() {
  employmentDependentStore().get({
    params: {
      user_id: props.current_member.user_id,
      not_paginated: true
    }
  })
}
onMounted(async () => {
  employmentEntries()
})
</script>
