<template>
  <Modal ref="modal">
    <div class="w-[900px]">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t-md dark:bg-black-700 dark:border-b-gray-600">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">
            Select Multiple Team Members
          </h1>
        </div>
        <div> 
          <button
            type="button"
            class="outline-none ring-0 focus:outline-none dark:text-black-400 dark:hover:text-white"
            @click.prevent="hide"
          >
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="bg-white rounded-b-md dark:bg-black-700">
        <div class="p-4 min-h-[300px]">
          <div class="w-fit relative inline-flex align-middle mb-5 border border-gray-200 rounded dark:border-gray-600">
            <button
              type="button"
              class="px-2 py-1.5 text-[11px] relative flex-auto"
              :class="[
                selectedType === 'team_member' ? 'text-indigo-500 dark:text-white dark:bg-black-700' : ' bg-gray-200 text-gray-500 dark:text-white dark:bg-black-600'
              ]"
              @click="selectedType = 'team_member'"
            >
              Team Member
            </button>
            <button
              type="button"
              class="px-2 py-1.5 text-[11px] -ml-[1px]"
              :class="[selectedType === 'huddle' ? 'text-indigo-500 dark:text-white dark:bg-black-700' : ' bg-gray-200 text-gray-500 dark:text-white dark:bg-black-600']"
              @click="selectedType = 'huddle'"
            >
              Huddle
            </button>
          </div>
          <div class="">
            <div v-if="selectedType === 'team_member'">
              <SearchSelect
                ref="searchSelect"
                @selectedItem="handleSelectedItem"
                :exclude-user-ids="computedExcludeUserIds"
              />
            </div>
            <div v-if="selectedType === 'huddle'">
              <HuddleSearchSelect
                ref="huddleSelect"
                id="client"
                @selected-item="handleSelectHuddle"
                useSlot
              >
                <template v-slot:default="item">
                  <div class="block space-y-1">
                    <p class="text-sm dark:text-white">{{ item.name }}</p>
                    <p class="text-sm text-gray-500 dark:text-black-400">{{ item.huddle_users.length }} team members</p>
                  </div>
                </template>
              </HuddleSearchSelect>
            </div>

            <div class="mt-3" v-if="selectedUsers.length > 0">
              <div class="text-sm text-gray-600 mb-2 dark:text-black-400">Selected Users</div>

              <Item
                class="mr-3 mb-3"
                :user="user"
                v-for="user in selectedUsers"
                :key="user.user_id"
                @remove="handleRemove"
              />
            </div>
          </div>
        </div>
        <div class="flex mt-5 p-6 border-t">
          <div class="ml-auto space-x-3">
            <button
              type="button"
              class="px-3 py-2 rounded-2xl text-white text-sm bg-green-500 hover:bg-green-800 disabled:bg-green-300"
              :disabled="selectedUsers.length == 0"
              @click="submit"
            >
              Submit
            </button>
            <button
              type="button"
              class="px-3 py-2 rounded-2xl text-gray-700 text-sm bg-gray-100 hover:bg-gray-200"
              @click="hide"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
//components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import Item from '@/components/atomic-design/molecules/User/MultipleSelectorModal/components/Item.vue'

//vue
import { computed, ref } from 'vue'

// types
import { type User } from '@/types/User/User'
import { type Huddle } from '@/types/Huddle/Huddle'

const props = defineProps({
  excludeUserIds: {
    type: Array<Number>,
    default: () => []
  }
})

const emit = defineEmits(['submit'])

const searchSelect = ref<typeof SearchSelect>()
const huddleSelect = ref<typeof HuddleSearchSelect>()
const modal = ref<typeof Modal | null>(null)
const selectedUsers = ref<User[]>([])
const selectedType = ref('team_member')

const computedExcludeUserIds = computed(() => {
  return [...props.excludeUserIds, ...selectedUsers.value.map((user) => user.user_id)]
})

function show() {
  if (modal.value) {
    modal.value.show()
  }
}

function hide() {
  modal.value?.hide()
  selectedUsers.value = []
}

function submit() {
  emit('submit', selectedUsers.value)
  hide()
}

function handleSelectedItem(data: any) {
  selectedUsers.value.push(data)
  searchSelect.value?.clear()
}
function handleRemove(data: any) {
  selectedUsers.value = selectedUsers.value.filter((user) => user.user_id !== data.user_id)
}

function handleSelectHuddle(huddle: Huddle) {
  huddle.huddle_users.map((huddle) => selectedUsers.value.push(huddle.user))
  huddleSelect.value?.clear()
}

defineExpose({
  show
})
</script>
