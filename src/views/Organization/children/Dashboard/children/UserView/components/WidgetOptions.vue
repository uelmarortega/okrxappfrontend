<template>
  <div>
    <Dropdown dontCloseOnContentClick :align="colIndex == 0 ? 'left' : (isAddOption ? 'center' : 'right')"
      width="[400px]">
      <template #trigger>
        <!-- widget options -->
        <Button class="rounded-md py-[0.4rem] dark:!bg-black-600 dark:border dark:border-gray-600 dark:focus:ring-0" color="light" size="xs" v-if="!isAddOption">
          <span class="cursor-pointer text-[12px]">
            <Fa :icon="['fal', 'objects-align-top']" class="fa-lg cursor-pointer mr-1" /> <span
              class="text-[12px]">Widget
              Options</span>
          </span></Button>

        <!-- widget add in cols -->
        <Button class="!text-base !px-2 !py-1 !rounded mt-1 dark:bg-black-600" outlined variant="primary" v-else>
          <Fa :icon="['fa', 'plus']" class="fa-xs cursor-pointer" /> <span class=" text-[12px]">Add</span>
        </Button>

      </template>
      <template #content>
        <div class="w-[400px] layout-options mx-auto">
          <div class="border-b p-3 pb-5 dark:border-gray-600">
            <p class="mb-4 text-gray-800 text-center text-[16px] font-medium dark:text-white">Available Widgets</p>
            <div class="relative px-3 mb-4">

              <div class="flex items-center border border-gray-300 rounded mb-2 p-2 dark:border-gray-600" v-if="isAddOption">
                <Fa class="fa-sm text-gray-500 cursor-pointer mr-2" :icon="['fal', 'info-circle']" />
                <p class="text-gray-600 text-center text-[12px] font-medium dark:text-black-400">Widgets are disabled if they exist in other
                  columns</p>
              </div>

              <div class="relative flex">
                <Input v-model="searchInput" class="text-sm border border-gray-300 rounded-md py-2 px-3 truncate w-full dark:border-gray-600"
                  :placeholder="`Search Widgets`" :debounce="500" />
                <div class="absolute inset-y-0 right-2 flex items-center">
                  <Fa :icon="['fal', 'search']" class="text-gray-600" />
                </div>
              </div>
            </div>

            <div>
              <div class="px-3 mt-1" v-if="!isAddOption">
                <Checkbox v-for="option in filteredOptions" :key="option.key" v-model="form[option.key]" :value="true"
                  :label="option.label" class="mb-2" />
              </div>
              <div class="px-3 mt-1" v-else>

                <Checkbox v-for="option in filteredOptions" :key="option.key" :model-value="checkboxStates[option.key]"
                  @update:model-value="handleCheckboxChange(option.key, option.tag, $event)" :value="true" class="mb-2"
                  :disabled="form[option.key]">
                  <span class="block text-sm font-medium" :class="form[option.key] ? 'text-gray-500' : 'text-gray-900'">
                    {{ option.label }}
                  </span>
                </Checkbox>

              </div>

              <div v-if="filteredOptions.length === 0" class="text-left text-sm font-medium text-gray-500 px-3"><span
                  class="px-3">No Result</span></div>
            </div>
          </div>

          <div class="flex p-4 text-left">
            <p class="text-gray-600 text-base dark:text-black-400">Selecting widgets may alter current <br> dashboard.</p>
            <Button class="!text-base !px-2 !py-1 !rounded ml-auto w-[120px]" type="button" size="xs"
              :disabled="isSaveDisabled || savingWidgets" @click="saveWidget">
              <span v-if="savingWidgets">Saving...</span><span v-else>Apply and Save</span>
            </Button>
          </div>
        </div>
      </template>
    </Dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, watch, onMounted } from 'vue'
import { Button, Checkbox } from 'flowbite-vue'

// lib
import Form from '@/lib/Form'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import { dashboardSettingStore } from '@/stores/dashboard/dashboard_setting'

const props = defineProps({
  savingWidgets: {
    type: Boolean,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  isAddOption: {
    type: Boolean
  },
  colIndex: {
    type: Number,
  }
})


const addWidgetData = ref<Form>(
  new Form({
    winWins: false,
    attendances: false,
    scoreboards: false,
    activities: false,
    priorities: false,
  }
  ))


const checkboxStates = ref<Record<string, boolean>>({})

const selectedKeys = ref<string[]>([]);
const selectedTags = ref<string[]>([]);

const isSaveDisabled = ref(true)
const emits = defineEmits(['widgets', 'addWidget'])
const searchInput = ref('')
const currentUserWidget = computed(() => dashboardSettingStore().currentUserWidget)

const options = [
  { key: 'winWins', tag: 'WinWins', label: 'Win:Win Agreements', enabled: false },
  { key: 'attendances', tag: 'Attendances', label: 'Attendances', enabled: false },
  { key: 'scoreboards', tag: 'Scoreboards', label: 'OKRx Scoreboards', enabled: false },
  { key: 'activities', tag: 'Activities', label: 'Activities', enabled: false },
  { key: 'priorities', tag: 'Priorities', label: 'Task Priorities', enabled: false },
];

const filteredOptions = computed(() => {
  if (!searchInput.value) {
    return options;
  }
  return options.filter(option =>
    option.label.toLowerCase().includes(searchInput.value.toLowerCase())
  );
});

function initializeCheckboxStates() {
  options.forEach(option => {
    checkboxStates.value[option.key] = props.form[option.key] || false
  })
}

function handleCheckboxChange(key: string, tag: string, value: boolean) {
  if (value) {
    if (!selectedKeys.value.includes(key)) {
      selectedKeys.value.push(key);
      selectedTags.value.push(tag);
    }
  } else {
    const keyIndex = selectedKeys.value.indexOf(key);
    const tagIndex = selectedTags.value.indexOf(tag);
    if (keyIndex !== -1) {
      selectedKeys.value.splice(keyIndex, 1);
    }
    if (tagIndex !== -1) {
      selectedTags.value.splice(tagIndex, 1);
    }
  }
  checkboxStates.value[tag] = value;
  addWidgetData.value[key] = value;
}


function saveWidget() {
  if (!props.isAddOption) {
    emits('widgets')
  } else {
    if (selectedKeys.value.length > 0) {
      emits('addWidget', selectedTags.value, selectedKeys.value);
    }

    setTimeout(() => {
      selectedTags.value = []
      selectedKeys.value = []
    }, 100)
  }
}

onMounted(() => {
  initializeCheckboxStates()
  addWidgetData.value.fill(props.form)
})


watch(
  () => props.form,
  (val) => {
    if (JSON.stringify(currentUserWidget.value) !== JSON.stringify(val)) {
      isSaveDisabled.value = false
    } else {
      isSaveDisabled.value = true
    }
    initializeCheckboxStates()
    addWidgetData.value.fill(props.form)
  },
  { deep: true, immediate: true }
);


watch(
  () => addWidgetData.value,
  (val) => {
    if (JSON.stringify(props.form) !== JSON.stringify(val)) {
      isSaveDisabled.value = false
    } else {
      isSaveDisabled.value = true
    }
  },
  { deep: true, immediate: true }
);


watch(
  () => currentUserWidget.value,
  (val) => {
    if (val !== val) {
      isSaveDisabled.value = false
    } else {
      isSaveDisabled.value = true
    }
  },
  { deep: true, immediate: true }
);


</script>