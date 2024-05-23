<template>
  <!-- <pre>selected:: {{ selectedOptions }}</pre>
  <pre>saved::{{ savedWidget }} </pre> -->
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

            <div>
              <div class="px-3 mt-1">
                <Checkbox v-for="option in filteredOptions" :key="option.key" v-model="form[option.key]" :value="true"
                  :label="option.label" class="mb-2" />
              </div>
            </div>
          </div>

          <div class="flex p-4">
            <p class="text-gray-600 text-base">Selecting widgets may alter current <br> dashboard.</p>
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
import { ref, computed, onMounted, watch } from 'vue'
import { Button, Checkbox } from 'flowbite-vue'
import Cookies from 'js-cookie'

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
})
const isSaveDisabled = ref(true)
const emits = defineEmits(['widgets'])
const searchInput = ref('')
const currentUserWidget = computed(() => dashboardSettingStore().currentUserWidget)

const options = [
  { key: 'winWins', label: 'Win:Win Agreements' },
  { key: 'attendances', label: 'Attendances' },
  { key: 'scoreboards', label: 'OKRx Scoreboards' },
  { key: 'activities', label: 'Upcoming Activities' },
  { key: 'priorities', label: 'Task Priorities' },
];

const filteredOptions = computed(() => {
  if (!searchInput.value) {
    return options;
  }
  return options.filter(option =>
    option.label.toLowerCase().includes(searchInput.value.toLowerCase())
  );
});

function saveWidget() {
  emits('widgets')
}

watch(
  () => props.form,
  (val) => {
    if (JSON.stringify(currentUserWidget.value) !== JSON.stringify(val)) {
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

<style lang="scss" scoped>
.layout-options {}
</style>