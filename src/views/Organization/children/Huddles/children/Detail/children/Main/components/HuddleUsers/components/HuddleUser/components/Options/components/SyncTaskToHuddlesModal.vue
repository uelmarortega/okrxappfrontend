<template>
  <Modal ref="syncTaskModal">
    <div class="w-[50rem]">
      <div class="bg-white p-5 flex justify-between items-start rounded-t-md dark:bg-black-700">
        <div class="leading-5">
          <h1 class="text-gray-800 text-md font-medium leading-normal capitalize dark:text-white">
            Huddle Preference
          </h1>
          <p class="text-sm text-gray-700 font-normal dark:text-black-400">
            This setting customizes your view only.
          </p>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none dark:text-black-400 dark:hover:text-white" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="w-5 h-5 ml-auto cursor-pointer" />
          </button>
        </div>
      </div>

      <div class="flex flex-col justify-between bg-white rounded-b-md px-5 space-y-4 min-h-[350px] dark:bg-black-700">
        <div class="space-y-3">
          <label for="task_priority_format" class="text-[.875rem] text-gray-800 font-medium leading-normal dark:text-black-400">
            Task Priority Format
          </label>
          <Select id="task_priority_format" v-model="form.task_priority_format" :options="taskPriorityFormat" />
        </div>

        <div class="pt-4 pb-3">
          <label for="sync_huddles" class="text-[.875rem] text-gray-800 font-medium leading-normal dark:text-black-400">
            Sync Huddles
          </label>
          <div id="sync_huddles" class="mt-2">
            <Radio name="progress_type" v-model="isSynched" :checked="!huddleUser?.is_synched" value="false">
              <p class="text-[14px] font-medium text-gray-800 dark:text-black-400">Independent</p>
            </Radio>
            <div class="text-gray-700 text-sm mb-3 ml-6 mt-1 dark:text-black-400">
              Priorities are added specific for this huddle only.
            </div>
            <Radio name="progress_type" v-model="isSynched" :checked="huddleUser?.is_synched" value="true">
              <p class="text-[14px] font-medium text-gray-800 dark:text-black-400">Sync</p>
            </Radio>
            <div class="text-gray-700 text-sm mb-3 ml-6 mt-1 dark:text-black-400">
              This huddle will share the same priority format and task with your selected huddle below.

              <div class="mt-3">
                <TagInput placeholder="Select Huddles" v-model="selectedHuddles" :suggestions="availableHuddles"
                  :disabled="isSynched === 'false'" />
                <p class="mt-2 text-gray-700 text-sm font-semibold dark:text-black-400">Accept Multiple Entries</p>
              </div>
            </div>
          </div>
        </div>

        <div v-if="authStore().isCurrentOrganizationGoTeam" class="pb-2">
          <label for="sync_to_dothisto" class="text-[.875rem] text-gray-800 font-medium leading-normal dark:text-black-400">
            Sync to <span class="text-blue-500">DothisTo</span>
          </label>
          <CheckBox id="sync_to_dothisto" class="mt-2" :modelValue="huddleUser?.is_synched_to_dothisto" @update:modelValue="syncTaskPrioritiesToDothisto($event)">
            <span class="font-normal text-gray-800 dark:text-black-400">Sync your task priorities to DothisTo</span>
          </CheckBox>
        </div>

        <div class="space-y-4 pb-4">
          <Alert icon type="info" class="rounded-md">
            All tasks priorities, moving forward, will be synchronized on all selected huddles but the pre-existing
            task priorities will remain as is.
          </Alert>

          <Alert icon type="warning" class="rounded-md">
            That said, all selected huddles will convert to the same task priority format. As a result, it may cause
            some pre-existing task
            priorities to disappear because of a change in format.
          </Alert>
        </div>

        <div class="flex pb-4">
          <div class="ml-auto space-x-3">
            <button type="button" class="px-3 py-2 rounded-2xl text-red-700 text-sm" @click="hide">
              Discard
            </button>
            <button type="button"
              class="px-5 py-1.5 rounded-md text-white text-sm bg-blue-500 hover:bg-blue-800 disabled:bg-gray-300"
              :disabled="isDisabled" @click="save">
              <span class="flex items-center gap-2">
                <spinner v-if="form.busy" />
                Save
              </span>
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
import TagInput from '@/components/atomic-design/molecules/TagInput.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import Radio from '@/components/atomic-design/atoms/Radio.vue'
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'
import { Alert, Spinner } from 'flowbite-vue'

//utils
import { ref, computed } from 'vue'

//store
import { huddleStore } from '@/stores/huddle/huddle'
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { authStore } from '@/stores/auth'

//types
import { type Huddle } from '@/types/Huddle/Huddle'
import { type HuddleUser } from '@/types/Huddle/HuddleUser'

const abortController: any = ref(null)
const abortController2: any = ref(null)
const syncTaskModal = ref<typeof Modal | null>(null)
const huddleUser = ref<HuddleUser | null>(null)
const isSynched = ref()
const currentTaskPriorityFormat = ref()

const availableHuddles = ref<{ id: number, label: string; value: string }[]>([])
const selectedHuddles = ref<{ id: number, label: string; value: string }[]>([])

const form = ref(
  new Form({
    'task_priority_format': null,
    'is_synched': null,
    'synched_huddle_ids': null,
  })
)

const taskPriorityFormat = [
  { label: 'Top 3', value: 'top-3' },
  { label: '1-3-5 Model', value: '1-3-5-model' },
]

const isDisabled = computed(() => {
  if (isSynched.value === "false") {
    return false
  }

  if (isSynched.value === 'true' && selectedHuddles.value.length == 0) {
    return true
  }

  return false
})

const huddle = computed(() => {
  return huddleStore().entries.find((huddle: Huddle) => huddle.huddle_id === huddleUser.value?.huddle_id)
})

function show() {
  syncTaskModal.value?.show()
}

function hide() {
  syncTaskModal.value?.hide()
}

function save() {
  if (form.value.task_priority_format !== currentTaskPriorityFormat.value) {
    Swal.fire({
      title: 'Warning',
      text: `You are about to change the task priority format of the selected huddles to ${taskPriorityFormat.find((i) => i.value === form.value.task_priority_format)?.label}`,
      icon: 'warning',
      showCancelButton: true,
      showConfirmButton: true,
      confirmButtonColor: '#4D11F6',
      cancelButtonColor: '#9ca3af',
      confirmButtonText: 'Confirm',
      allowOutsideClick: false,
    }).then((action) => {
      if (action.isConfirmed) {
        syncHuddles()
      }
    });
  } else {
    syncHuddles()
  }
}

function syncHuddles() {
  if (huddleUser.value) {
    form.value.is_synched = (isSynched.value === 'true')
    form.value.synched_huddle_ids = isSynched.value == 'false' ? null : selectedHuddles.value.map((huddle) => Number(huddle.value))

    huddleUserStore()
      .patch(huddleUser.value.huddle_user_id, form.value)
      .then((huddle_user: any) => {
        if (huddle_user.is_synched === false) {
          selectedHuddles.value = []
        }
      })
      .finally(() => hide())
  }
}

function setHuddleUser(huddle_user: HuddleUser) {
  huddleUser.value = huddle_user
  isSynched.value = huddle_user.is_synched + ''
  if (huddle_user.task_priority_format) {
    form.value.task_priority_format = huddle_user.task_priority_format
    currentTaskPriorityFormat.value = huddle_user.task_priority_format
  } else {
    form.value.task_priority_format = huddle.value?.task_priority_format
    currentTaskPriorityFormat.value = huddle.value?.task_priority_format
  }

  if (huddleUser.value) {
    if (availableHuddles.value.length == 0) {
      getAvailableHuddles()
    }

    if (huddleUser.value.is_synched) {
      getSynchHuddleIds()
    }
  }
}

function getAvailableHuddles() {
  abortController.value = new AbortController()

  huddleStore()
    .get({
      params: {
        eager_loads: ['huddleUsers'],
        user_id: huddleUser.value?.user_id,
        exceptions: [huddleUser.value?.huddle_id],
        except_observer: true,
        not_paginated: true
      },
      abort_controller: abortController.value
    })
    .then((result) => {
      availableHuddles.value = result.data.map((huddle: Huddle) => {
        return {
          id: huddle.huddle_id,
          value: huddle.huddle_id + '',
          label: huddle.name
        }
      })
    })
    .catch(e => console.error('failed to get available huddles', e))
}

async function getSynchHuddleIds() {
  abortController2.value = new AbortController()

  await huddleStore()
    .get({
      params: {
        huddle_ids: huddleUser.value?.synched_huddle_ids,
        eager_loads: ['huddleUsers']
      },
      abort_controller: abortController.value
    })
    .then((result) => {
      selectedHuddles.value = result.data.map((huddle: Huddle) => {
        return {
          id: huddle.huddle_id,
          value: huddle.huddle_id + '',
          label: huddle.name
        }
      })
    })
    .catch((e) => console.error('error fetching huddles', e))
}

function syncTaskPrioritiesToDothisto(is_synched_to_dothisto: boolean) {
  if (huddleUser.value) {
    huddleUserStore().patch(huddleUser.value.huddle_user_id, new Form({
      is_synched_to_dothisto: is_synched_to_dothisto
    }))
      .then(() => {
        let message = is_synched_to_dothisto ? 'Task priorities synced to Dothisto' : 'Task priorities un-synced from Dothisto'
        toast.success(message, {
          position: 'top-right',
        })
      })
      .catch(() => {
        toast.error('Failed to sync task priorities to Dothisto', {
          position: 'top-right',
        })
      })
  }
}

defineExpose({
  setHuddleUser,
  show,
  hide,
})
</script>