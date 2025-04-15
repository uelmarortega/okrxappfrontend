<template>
  <Modal ref="modal">
    <div v-show="isLoading" class="p-4 w-[500px] bg-white rounded dark:bg-black-700">
      <Spinner color="purple" class="mx-auto" size="10" />
    </div>
    <div v-show="!isLoading && !isAccessible" class="w-[500px] h-[300px] relative bg-white rounded dark:bg-black-700">
      <UnableToAccessPage title="Access denied" description="You need permission to update this scoreboard." />
    </div>
    <div v-show="isAccessible" class="w-[28rem] rounded-t">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b dark:bg-black-700 dark:border-b-gray-600">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">Transfer OKRx To</h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none dark:text-black-400 dark:hover:text-white" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="w-full flex flex-col gap-y-4 p-2 bg-white rounded-b dark:bg-black-700">
        <div class="w-fit relative inline-flex align-middle border border-gray-200 rounded dark:border-gray-600">
          <button type="button" class="px-2 py-1.5 text-[11px]"
            :class="[selectedType === 'huddle' ? 'text-indigo-500 dark:bg-black-800 dark:text-white' : ' bg-gray-200 text-gray-500 dark:bg-black-600 dark:text-white']"
            @click="selectedType = 'huddle'">
            Huddle
          </button>
          <button type="button" class="px-2 py-1.5 text-[11px] relative flex-auto" :class="[
            selectedType === 'user' ? 'text-indigo-500 dark:bg-black-800 dark:text-white' : ' bg-gray-200 text-gray-500 dark:bg-black-600 dark:text-white'
          ]" @click="selectedType = 'user'">
            Team Member
          </button>
        </div>
        <div v-if="selectedType === 'user'">
          <SearchSelect ref="searchSelect" @selectedItem="handleUserSelected" @clearItem="disabled = true" />
        </div>
        <div v-if="selectedType === 'huddle'">
          <HuddleSearchSelect ref="huddleSelect" id="huddle-select" @selectedItem="handleHuddleSelected" useSlot
            @clearItem="disabled = true">
            <template v-slot:default="item">
              <div class="block space-y-1">
                <p class="text-sm">{{ item.name }}</p>
                <p class="text-sm text-gray-500">{{ item.huddle_users.length }} team members</p>
              </div>
            </template>
          </HuddleSearchSelect>
        </div>
        <button type="button" @click="transfer"
          class="text-white text-center flex justify-center rounded-md bg-blue-500 shadow-sm px-3 py-2 disabled:bg-blue-400"
          :disabled="disabled || form.busy">
          Transfer
        </button>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { Spinner } from 'flowbite-vue'
import { ref, type PropType, watch } from 'vue'

//components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'

//types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { User } from '@/types/User/User'
import type { Huddle } from '@/types/Huddle/Huddle'

//store
import { okrxStore } from '@/stores/okrx/okrx'


const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true,
  }
})

//data
const modal = ref<typeof Modal | null>(null)
const searchSelect = ref<typeof SearchSelect>()
const huddleSelect = ref<typeof HuddleSearchSelect>()
const selectedName = ref('')
const disabled = ref(true)
const selectedType = ref('huddle')
const form = ref(
  new Form({
    'okrxable_type': null,
    'okrxable_id': null,
  })
)
const isLoading = ref(true)
const isAccessible = ref(false)

//functions
function show() {
  isLoading.value = true

  if (modal.value) {
    clearForm()
    modal.value.show()
  }

  okrxStore().validateAccess(props.okrx.okrx_id)
    .then((data) => {
      if (data) {
        isAccessible.value = true
      }
      isLoading.value = false
    })
}

function hide() {
  modal.value?.hide()
}

function handleUserSelected(user: User) {
  form.value.update({
    'okrxable_type': 'user',
    'okrxable_id': user.user_id,
  })

  selectedName.value = user.profile ? user.profile.full_name : ''
}

function handleHuddleSelected(huddle: Huddle) {
  form.value.update({
    'okrxable_type': 'huddle',
    'okrxable_id': huddle.huddle_id,
  })

  selectedName.value = huddle.name
}

function clearForm() {
  form.value.update({
    'okrxable_type': null,
    'okrxable_id': null,
  })
}

function transfer() {
  if (!form.value.okrxable_id && !form.value.okrxable_type) {
    return
  }

  const okrx_type = props.okrx.okrxable_type === 'huddle' ? 'Team' : 'individual'

  Swal.fire({
    title: 'Transfer OKRx',
    text: `Do you want to transfer this ${okrx_type} OKRx to ${selectedName.value}?`,
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
  }).then((result) => {
    if (result.isConfirmed) {
      okrxStore()
        .transfer(props.okrx.okrx_id, form.value)
        .then(() => {
          toast.success('Successfully transferred OKRx', {
          position: 'top-right',
        })
          hide()
        })
        .catch(() => {
          toast.error('Failed to transfer OKRx', {
          position: 'top-right',
        })
        })
    }
  })
}

watch(
  selectedType,
  () => {
    clearForm()
  }
)

watch(
  () => form.value.okrxable_id,
  (okrxable_id) => {
    disabled.value = okrxable_id === null
  }
)

defineExpose({
  show,
  hide
})
</script>