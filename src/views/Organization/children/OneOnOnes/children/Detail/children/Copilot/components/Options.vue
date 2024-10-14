<template>
  <div class="w-full">
    <Dropdown align="right" fullWidth>
      <template #trigger>
        <div class="relative" @click="isLoaded = true">

          <div class="border rounded p-1 px-2 w-[250px]">

            <div class="flex">
              <!-- @vue-ignore -->
              <Fa :icon="['fas', `${selected.icon}`]" class="pt-1 mr-2 text-gray-500" />
              <!-- @vue-ignore -->
              {{ selected.label }}
            </div>

          </div>

          <button type="button" class="absolute inset-y-0 right-2 flex items-center">
            <Fa :icon="['fal', 'chevron-down']" class="text-gray-600" />
          </button>
        </div>
      </template>

      <template #content>
        <div v-for="(item, index) in options" :key="index">
          <div class="flex px-3 items-start py-1 cursor-pointer hover:bg-gray-100" @click="select(item)">


            <Fa :icon="['fas', `${item.icon}`]" class="pt-1 mr-2 text-gray-500" />

            <div class="text-base">
              <div class="font-semibold">{{ item.label }}</div>
              <p class="text-sm text-gray-500">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, onMounted } from 'vue'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

const searchInput = ref('')
const selected = ref({})
const emits = defineEmits(['selectedItem', 'clearItem'])

const isLoaded = ref(false)

interface Item {
  value: string,
  label: string,
  icon: string,
  description: string
}


const options = ref([
  {
    value: "oneOnOne",
    label: "1-on-1 Meeting w/Vivian",
    icon: "message-lines",
    description: "For questions specific to the current meeting"
  },
  {
    value: "general",
    label: "General",
    icon: "file-lines",
    description: "For general questions and assistance"
  }
])


function select(item: Item) {
  emits('selectedItem', item)
  selected.value = item
  searchInput.value = ''
}

function clear() {

}

onMounted(() => {
  selected.value = options.value[0]
})

defineExpose({
  clear,
  select
})
</script>
