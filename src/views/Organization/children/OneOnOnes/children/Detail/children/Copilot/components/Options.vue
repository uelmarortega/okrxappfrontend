<template>
  <div class="w-full">
    <Dropdown align="right" fullWidth>
      <template #trigger>
        <div class="relative" @click="isLoaded = true">

          <button class="border rounded p-1 px-2 w-[270px]">

            <div class="flex">
              <!-- @vue-ignore -->
              <Fa :icon="['fas', `${selected.icon}`]" class="pt-1 mr-2 text-gray-500" />
              <!-- @vue-ignore -->
              {{ selected.label }}
            </div>
          </button>

          <button type="button" class="absolute inset-y-0 right-2 flex items-center">
            <Fa :icon="['fal', 'chevron-down']" class="text-gray-600" />
          </button>
        </div>
      </template>

      <template #content>
        <div v-for="(item, index) in options" :key="index">
          <button class="flex px-3 items-start py-1 cursor-pointer hover:bg-gray-100 w-full text-left" @click="select(item)">


            <Fa :icon="['fas', `${item.icon}`]" class="pt-1 mr-2 text-gray-500" />

            <div class="text-base">
              <div class="font-semibold">{{ item.label }}</div>
              <div class="text-sm text-gray-500">{{ item.description }}</div>
            </div>
          </button>
        </div>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, onMounted, computed, type PropType } from 'vue'

//types
import type { User } from '@/types/User/User';

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'


const props = defineProps({
  member: {
    type: Object as PropType<User>,
  },
})


const selected = ref<Item>({
  value: '',
  label: '',
  icon: '',
  description: ''
})
const emits = defineEmits(['selectedItem'])

const isLoaded = ref(false)

interface Item {
  value: string,
  label: string,
  icon: string,
  description: string
}


const options = computed(() => [
  {
    value: "oneOnOne",
    label: `1-on-1 Meeting w/${props.member?.profile?.first_name ?? 'Unknown'}`, // Fallback in case first_name is undefined
    icon: "message-lines",
    description: "For questions specific to the current meeting."
  },
  {
    value: "general",
    label: "General",
    icon: "file-lines",
    description: "For general questions and assistance."
  }
]);


function select(item: Item) {
  emits('selectedItem', item)
  selected.value = item
}

onMounted(() => {
  selected.value = options.value[0]
})
</script>
