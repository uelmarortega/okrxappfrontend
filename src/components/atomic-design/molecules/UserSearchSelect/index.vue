<template>
  <div class="w-full">
    <Dropdown align="right" fullWidth>
      <template #trigger>
        <div class="relative" @click="isLoaded = true">
          <div class="relative">
            <div class="avatar-container">
              <UserAvatar v-if="selected" class="rounded-full" :size="32" :user="selected" />
              <Avatar v-else :src="noImage" :size="32" />
            </div>
            <Input v-model="searchInput" class="text-sm border rounded-md pl-[50px] pr-[25px] h-[40px] px-3 dark:border-gray-600"
              :class="form?.errors.has(field) ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'" :placeholder="`Select a ${label}`"
              :debounce="500" />

            <button v-if="selected" type="button" class="absolute inset-y-0 right-2 flex items-center hover:text-red-500"
              @click="clear">
              <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" />
            </button>
            <button type="button" class="absolute inset-y-0 right-2 flex items-center" v-else>
              <Fa :icon="['fal', 'chevron-down']" class="text-gray-600 dark:text-black-400" />
            </button>
          </div>
        </div>
      </template>

      <template #content>
        <InfiniteScroll v-if="isLoaded" :query="query" :store="userStore()" identifierField="user_id"
          class="w-full max-h-[200px] top-full translate-y-[1px]">
          <template v-slot:body="item">
            <!-- item -->
            <button class="flex px-3 py-1 items-center dark:hover:bg-black-700 w-full text-left" @click="select(item)"
              v-if="item.profile.first_name.toLowerCase().includes(searchInput.toLowerCase())">
              <slot v-if="useSlot" v-bind="item" />
            </button>
          </template>
        </InfiniteScroll>
      </template>
    </Dropdown>
    <HasError v-if="form" :form="form" :field="field" />
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed } from 'vue'

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Avatar from '@/components/atomic-design/atoms/Avatar.vue'
//@ts-ignore
import { HasError } from 'vform/src/components/tailwind'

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
    type: Array<Number>
  },
  useSlot: Boolean,
  form: Object,
  field: String,
})

const isLoaded = ref(false)
const query = computed(() => {
  return {
    eager_loads: ['profile'],
    //make sure there's exception in the backend
    exceptions: props.selectedUserIds
  }
})

const noImage = computed(() => {
  return '/images/avatar/avatar.svg'
})

function select(item: any) {
  emits('selectedItem', item)
  selected.value = item
  searchInput.value = item.profile.full_name

  if (props.form && props.field) {
    if (props.form.errors.has(props.field)) {
      props.form.errors.clear(props.field)
    }
  }
}

function clear() {
  emits('clearItem', selected.value)
  selected.value = null
  searchInput.value = ''
}

defineExpose({
  clear,
  select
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
