<template>
  <div>
    <Dropdown dontCloseOnContentClick align="right" width="[400px]">
      <template #trigger>
        <Button class="rounded-md py-[0.4rem]" color="light" size="xs">
          <span class="cursor-pointer text-[12px]">
            <Fa :icon="['fal', 'objects-align-top']" class="fa-lg cursor-pointer mr-1" /> <span
              class="text-[12px]">Widget
              Options</span>
          </span></Button>
      </template>
      <template #content>
        <div class="w-[400px] layout-options mx-auto">
          <div class="border-b p-3 pb-5">
            <p class="mb-4 text-gray-800 text-center text-[16px] font-medium">Available Widgets</p>

            <div class="relative pl-3 mb-4">
              <div class="relative flex">
                <Input v-model="searchInput" class="text-sm border border-gray-300 rounded-md py-2 px-3 truncate w-full"
                  :placeholder="`Search Widgets`" :debounce="500" />
                <div class="absolute inset-y-0 right-2 flex items-center">
                  <Fa :icon="['fal', 'search']" class="text-gray-600" />
                </div>
              </div>
            </div>


            <div v-for="(  item, index  ) in   filteredWidgets  " :key="index">
              <div class="px-3 mt-1" v-tippy="{ content: item.name, placement: 'left' }">
                <div class="flex items-center">
                  <input class="border border-gray-400 rounded-sm mr-3" type="checkbox" :checked="isSelected(item)"
                    @change="toggleSelection(item)" />
                  {{ item.name }}
                </div>
              </div>
            </div>
          </div>

          <div class="flex p-4">
            <p class="text-gray-600 text-base">Selecting widgets may alter current <br> dashboard.</p>
            <Button class="!text-base !px-2 !py-1 !rounded ml-auto w-[120px]" type="button" size="xs"
              :disabled="savingWidgets" @click="saveWidget">
              <span v-if="savingLayout">Saving...</span><span v-else>Apply and Save</span>
            </Button>
          </div>
        </div>
      </template>
    </Dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, onMounted } from 'vue'
import { Button } from 'flowbite-vue'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'

const props = defineProps({
  savingWidgets: {
    type: Boolean,
    required: true
  },
})
const emits = defineEmits(['widgets'])
const searchInput = ref('')
const widgets = ref([
  {
    value: 'Attendances',
    name: 'Attendance'
  },
  {
    value: 'Scoreboards',
    name: 'OKRx Scoreboard'
  },
  {
    value: 'Activities',
    name: 'Activities'
  },
  {
    value: 'Priorities',
    name: 'Task Priorities'
  },
  {
    value: 'WinWins',
    name: 'Win:Win Agreements'
  },
])
const selectedOptions = ref([...widgets.value]);
const isSelected = (item: any) => {
  const key = 'value';
  return selectedOptions.value.some(selectedItem => selectedItem[key] === item[key]);
};


const filteredWidgets = computed(() => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return widgets.value;

  return widgets.value.filter(widget => {
    return widget.name.toLowerCase().includes(query);
  });
});

function toggleSelection(widget: any) {
  emits('widgets', widget)


  const index = selectedOptions.value.findIndex(selectedItem => selectedItem['value'] === widget['value']);
  if (index !== -1) {
    selectedOptions.value.splice(index, 1);
  } else {
    // @ts-ignore
    selectedOptions.value.push(widget);
  }
}

function saveWidget() {
  emits('widgets', selectedOptions.value)
}

onMounted(() => {
  emits('widgets', selectedOptions.value)
});

</script>

<style lang="scss" scoped>
.layout-options {}
</style>