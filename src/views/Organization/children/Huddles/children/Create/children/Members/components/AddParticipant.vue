<template>
  <div class="relative">
    <div class="flex items-start mt-2 shadow-sm">
      <div
        :class="[showResults ? 'rounded-b-none' : '']" 
        class="flex items-center justify-between p-2 gap-x-2 border border-gray-200 rounded-t-md rounded-b-md w-full dark:border-gray-600"
      >
        <div class="flex items-center gap-x-2">
          <div class="w-[42px] h-[42px] flex items-center justify-center rounded-full bg-slate-50 border text-slate-950 dark:border-gray-600 dark:bg-black-600">
            <Fa :icon="['fal', 'user-plus']" class="w-5 h-5 text-gray-800 font-semibold dark:text-white" />
          </div>
          <p class="text-indigo-500 text-base hover:underline hover:cursor-pointer dark:text-white" @click="handleClick" v-if="!isClicked">
            {{ label }}
          </p>
        </div>
        <div v-if="isClicked" class="relative grow">
          <input ref="user_input" type="text" v-model="search" @input="userSearch(($event.target as HTMLInputElement).value)" @focus="loadInitialUser" @keydown.enter="enter"
            class="w-full text-base p-1 border-x-0 border-t-0 border-b border-gray-300 focus:border-x-0 focus:border-t-0 focus:border-b focus:border-gray-300 focus:ring-0 dark:border-b-gray-600 dark:bg-black-600 dark:text-white" />
          <Spinner color="purple" class="absolute right-0 top-2" v-if="isLoading" />
        </div>
        <div class="flex items-center pl-2" v-if="hasDuration">
          <div class="flex items-center justify-center border border-gray-400 rounded-l-md w-8 text-center h-7 dark:border-gray-600">
            <Fa :icon="['fal', 'clock']" class="text-gray-500 dark:text-black-400" />
          </div>
          <div>
            <input type="number" v-model="duration" v-tippy="'Report Duration in Minutes'"
              class="w-10 text-sm text-black px-1 h-7 border-gray-400 border-l-0 rounded-r-sm transition duration-150 ease-in-out focus:border-0 focus:ring-2 focus:ring-blue-200 focus:outline-none focus:appearance-none leading-[26px] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
              dark:bg-black-600 dark:text-white dark:border-gray-600 dark:focus:ring-1 dark:focus:ring-gray-600"
              @keydown.enter.prevent />
          </div>
        </div>
      </div>
    </div>
    <div ref="results" class="left-0 right-0 z-10 absolute top-[calc(100% - 10px)] overflow-hidden">
      <PerfectScrollbar ref="scrollbar"
        :class="[showResults ? 'border-b-[1px] dark:border-b-gray-600' : 'border-b-0']"
        class="max-h-72 w-full bg-white border border-t-0 border-gray-200 rounded-b-md dark:bg-black-600 dark:border-gray-600" @ps-y-reach-end="onReachEnd"
        @keyup.esc="() => (showResults = !showResults)"
      >
        <div v-if="showResults">
          <div class="flex flex-col" v-for="user in filteredUsers" :key="user.user_id">
            <button class="flex w-full items-center hover:bg-gray-300 hover:cursor-pointer dark:hover:bg-black-700 text-left" @click="selectUser(user)">
              <div class="p-2 flex gap-x-2">
                <UserAvatar id="add-members" class="text-base font-semibold !text-gray-500" :size="42" :user="user" />
                <div>
                  <p class="text-gray-700 font-semibold leading-normal dark:text-white">{{ user.profile?.full_name }}</p>
                  <p class="text-sm text-gray-500 dark:text-black-400">{{ user.profile?.role ? user.profile?.role : 'Unassigned' }}</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </PerfectScrollbar>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { Spinner } from 'flowbite-vue'
import { type PerfectScrollbarExpose, PerfectScrollbar } from 'vue3-perfect-scrollbar'

//utils
import { computed, nextTick, ref, onUnmounted } from 'vue'
import { userStore } from '@/stores/user'
import { onClickOutside, useDebounceFn } from '@vueuse/core'

//types
import type { User } from '@/types/User/User'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  selectedUsers: {
    type: Array
  },
  hasDuration: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['userSelect'])

const search = ref('')
const users = ref<User[]>([])
const results = ref(null)
const scrollbar = ref<PerfectScrollbarExpose | null>(null)
const duration = ref(2)
const meta: any = ref({})
const abortController: any = ref(null)

const isClicked = ref(false)
const showResults = ref(false)
const isLoading = ref(false)
const isLoaded = ref(false)

const user_input = ref<HTMLInputElement | null>(null)

onUnmounted(() => {
  users.value = []
  meta.value = {}
  if (abortController.value) {
    abortController.value.abort()
  }
})

onClickOutside(results, handleClickOutside)

const filteredUsers = computed(() => {
  if (props.selectedUsers?.length && users.value && users.value.length > 1) {
    return users.value.filter((i) => !props.selectedUsers?.includes(i.user_id))
  }

  return users.value
})

const userSearch = useDebounceFn((search_string) => {
  search.value = search_string

  users.value = []
  meta.value = {}
  showResults.value = false
  fetchUsers()

  nextTick(() => scrollbar.value?.ps?.update())
}, 800)

async function handleClick() {
  isClicked.value = true
  await nextTick()
  user_input.value?.focus()
}

async function handleClickOutside(event: any) {
  await nextTick()
  if (event.target.tagName === 'INPUT' || document.activeElement === user_input.value) {
    return
  }

  showResults.value = false
  isClicked.value = false
}

function enter(event: { preventDefault: () => void; stopPropagation: () => void }) {
  event.preventDefault()
  event.stopPropagation()

  fetchUsers()
}

function selectUser(user: User) {
  emit('userSelect', {
    ...user,
    report_minutes: props.hasDuration ? duration.value : null
  })
  reset()
}

function reset() {
  isClicked.value = false
  showResults.value = false
  search.value = ''
}

function onReachEnd(event: any) {
  if (meta.value.current_page < meta.value.last_page && event.target.scrollTop > 0) {
    fetchUsers()
  }
}

function loadInitialUser() {
  isClicked.value = true
  showResults.value = true

  if (users.value.length < 2) {
    fetchUsers()
  }
}

function fetchUsers() {
  if (isLoading.value) return

  isLoading.value = true
  showResults.value = true

  if (abortController.value) {
    abortController.value.abort()
  }
  abortController.value = new AbortController()

  userStore()
    .get({
      params: {
        eager_loads: ['profile'],
        search: search.value,
        page: meta.value.current_page + 1
      },
      abort_controller: abortController.value
    })
    .then((data) => {
      users.value = [...users.value, ...data.data]
      meta.value = data.meta
      isLoaded.value = true
    })
    .finally(() => {
      isLoading.value = false
    })
}
</script>
