<template>
  <div class="w-100">
    <Dropdown align="right" fullWidth>
      <template #trigger>
        <div class="relative" @click="isLoaded = true">
          <div class="relative">
            <div class="avatar-container">
              <UserAvatar v-if="selected" class="rounded-full" :size="32" :user="selected" />
              <Avatar v-else :src="noImage" :size="32" />
            </div>
            <Input
              v-model="searchInput"
              class="text-sm border border-gray-300 rounded-md pl-[50px] pr-[25px] h-[40px] px-3"
              :placeholder="`Select a ${label}`"
              :debounce="500"
            />

            <button
              v-if="selected"
              type="button"
              class="absolute inset-y-0 right-2 flex items-center hover:text-red-500"
              @click="clear"
            >
              <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
            </button>
            <button type="button" class="absolute inset-y-0 right-2 flex items-center" v-else>
              <Fa :icon="['fal', 'chevron-down']" class="text-gray-600" />
            </button>
          </div>
        </div>
      </template>

      <template #content>
        <InfiniteScroll
          v-if="isLoaded"
          :query="query"
          :store="userStore()"
          identifierField="user_id"
          class="w-full max-h-[200px] top-full translate-y-[1px]"
        >
          <template v-slot:body="item">
            <!-- item -->
            <div
              class="flex px-3 py-1 items-center"
              @click="select(item)"
              v-if="item.profile.first_name.toLowerCase().includes(searchInput.toLowerCase())"
            >
              <slot v-if="useSlot" v-bind="item" />
            </div>
          </template>
        </InfiniteScroll>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, watch, type PropType } from 'vue'
import { Button } from 'flowbite-vue'

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Avatar from '@/components/atomic-design/atoms/Avatar.vue'

// stores
import { userStore } from '@/stores/user'

const searchInput = ref('')
const selected = ref(null)
const emits = defineEmits(['selectedItem', 'clearItem'])

const props = defineProps({
  label: {
    type: String,
    default: 'User'
  },
  selectedUserIds: {
    type: Object
  },
  useSlot: Boolean
})

const isLoaded = ref(false)
const query = computed(() => {
  return {
    eager_loads: ['profile'],
    //make sure there's exception in the backend
    exceptions: props.selectedUsers?.users.map((i) => i.user.user_id)
  }
})

const noImage = computed(() => {
  return '/src/assets/images/avatar/avatar.svg'
})

function select(item: any) {
  emits('selectedItem', item)
  selected.value = item
  searchInput.value = item.profile.full_name
}

function clear() {
  emits('clearItem', selected.value)
  selected.value = null
  searchInput.value = ''
}

defineExpose({
  clear
})
</script>

<style lang="scss" scoped>
.avatar-container {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}
</style>
