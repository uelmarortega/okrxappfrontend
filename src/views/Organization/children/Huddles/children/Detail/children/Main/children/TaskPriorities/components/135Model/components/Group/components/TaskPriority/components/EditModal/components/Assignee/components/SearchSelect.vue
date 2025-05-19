<template>
  <div class="w-full">
    <Dropdown align="right" ref="target" fullWidth>
      <template #trigger="{ show }">
        <div class="relative" @click="isLoaded = true">
          <div class="relative">
            <div class="avatar-container">
              <UserAvatar v-if="selected" class="rounded-full" :size="32" :user="selected" />
              <Avatar v-else :src="noImage" :size="32" />
            </div>
            <Input
              v-model="searchInput"
              class="text-sm border pl-[50px] pr-[25px] px-3"
              :class="[hasAppended ? 'rounded-l-none rounded-r-md' : 'rounded-md', height, form?.errors.has(field) ? 'border-red-500' : 'border-gray-300']"
              :placeholder="`Select ${label}`"
              :debounce="700"
              @keydown.enter="show"
            />

            <button
              v-if="selected"
              type="button"
              class="absolute inset-y-0 right-2 flex items-center hover:text-red-500 dark:hover:text-white"
              @click="clear"
            >
              <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
            </button>
            <button type="button" class="absolute inset-y-0 right-2 flex items-center dark:hover:text-white" v-else>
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
          class="w-full max-h-[200px] top-full"
        >
          <template v-slot:body="item">
            <!-- item -->
            <button
              class="flex px-3 py-1 items-center hover:bg-gray-100 cursor-pointer border-b-4 dark:hover:bg-black-700 dark:!border-b-0 dark:pb-2 w-full text-left"
              @click="select(item)"
            >
              <slot v-if="useSlot" v-bind="item" />
              <div v-else class="flex items-center">
                <UserAvatar :user="item" class="w-[35px] h-[35px]  rounded-full" :size="35" />
                <div class="ml-3">
                  <div class=" text-indigo-700 font-semibold dark:text-white">
                    {{ item.profile.full_name }}
                  </div>
                </div>
              </div>
            </button>
          </template>
          <template v-slot:remove v-if="selected">
            <button class="flex px-3 py-1 items-center hover:bg-gray-100 cursor-pointer border-b-4 dark:hover:bg-black-700 dark:!border-b-0 dark:pb-2 w-full text-left" @click="clear">
              <Avatar
                :size="35"
                class="w-[35px] h-[35px] items-center mr-3"/>
                <p class="text-indigo-700 font-semibold dark:text-white">Remove Assignment</p>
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
import { ref, computed, onMounted } from 'vue'
import { onClickOutside } from '@vueuse/core'

// common components
import InfiniteScroll from './InfiniteScroll.vue'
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
const target = ref()

onClickOutside(target, () =>{
  if(target.value) {
    target.value?.close()
  }

})

const props = defineProps({
  label: {
    type: String,
    default: 'a User'
  },
  excludeUserIds: {
    type: Object
  },
  size: {
    type: String,
    default: 'md'
  },
  additionQuery: Object,
  useSlot: Boolean,
  hasAppended: Boolean,
  form: Object,
  field: String,
  selectedUser: Object,
  search: String
})

const isLoaded = ref(false)
const query = computed(() => {
  return {
    search: searchInput.value,
    eager_loads: ['profile'],
    //make sure there's exception in the backend
    exceptions: props.excludeUserIds,
    ...props.additionQuery
  }
})

const height = computed(() => {
  if (props.size === 'sm') {
    return 'h-[33.2px]'
  } else {
    return 'h-[40px]'
  }
})

const noImage = computed(() => {
  return '/images/avatar/avatar.svg'
})

function select(item: any) {
  selected.value = item
  searchInput.value = item.profile.full_name
  emits('selectedItem', item)

  if (props.form && props.field) {
    if (props.form.errors.has(props.field)) {
      props.form.errors.clear(props.field)
    }
  }
}

function defaultSelected(item: any) {
  selected.value = item
  searchInput.value = item.profile.full_name
}

function clear() {
  emits('clearItem', selected.value)
  selected.value = null
  searchInput.value = ''
}

defineExpose({
  clear,
  select,
  defaultSelected
})

onMounted(() => {
  if (props.selectedUser) {
    defaultSelected(props.selectedUser)
  }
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
