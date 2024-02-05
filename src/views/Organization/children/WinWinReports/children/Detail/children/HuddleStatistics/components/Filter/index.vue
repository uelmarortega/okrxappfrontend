<template>
  <div>
    <Popper ref="popper" trigger="click-to-toggle">
      <template #trigger>
        <button size="xs" class="py-1 px-2">
          <Fa :icon="['fal', 'cog']" />
        </button>
      </template>
      <template #default="{ close }">
        <div class="w-[450px]">
          <div class="p-3 border-b">
            {{ winWinReport.huddle_setting.scope }}
            Filter Huddle
          </div>
          <div class="p-3">
            <div class="text-gray-500">
              Select Huddle
            </div>
            <div class="flex">
              <Radio class="w-[200px] mr-3" v-model="form.huddle_setting.is_all_huddles_selected" value="0"
                label="Specific Huddle" />
              <!-- @vue-ignore -->
              <Radio v-model="form.huddle_setting.is_all_huddles_selected" value="1" label="All Huddles" />
            </div>
            <HuddleSelector v-if="form.huddle_setting.is_all_huddles_selected == 0" :win-win-report="winWinReport"
              :form="form" />
          </div>
          <div class="px-3 pb-3">
            <div class="text-gray-500">
              Date Range
            </div>
            <div class="flex">
              <Radio class=" w-auto mr-3" v-model="form.huddle_setting.scope" :value="'all-time'" label="All Time" />
              <Radio class=" w-auto mr-3" v-model="form.huddle_setting.scope" :value="'within-quarter'"
                label="Within the Quarter" />
              <Radio class=" w-auto mr-3" v-model="form.huddle_setting.scope" :value="'specific-range'"
                label="Specific Range" />
            </div>
            <div class="flex gap-x-2" v-if="form.huddle_setting.scope == 'specific-range'">
              <Input ref="input" v-model="form.huddle_setting.start_date" type="date" />
              <Fa :icon="['fal', 'arrow-right']" class="self-center" />
              <Input ref="input" v-model="form.huddle_setting.end_date" type="date" />
            </div>
          </div>
          <div class="p-3 flex">
            <div class="ml-auto">
              <Button @click="submit(); close()" :disabled="form.busy">
                Save
              </Button>
            </div>
          </div>
        </div>
      </template>
    </Popper>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, watch, type PropType } from 'vue';
import { Radio, Button } from 'flowbite-vue'

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'

// relative components
import HuddleSelector from './components/HuddleSelector.vue';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})

// state
const form = ref(new Form({
  huddle_setting: {
    is_all_huddles_selected: null,
    huddle_id: null,
    scope: null,
    start_date: null,
    end_date: null,
  }
}))

// functions
function submit() {
  winWinReportStore().patch(props.winWinReport.win_win_report_id, form.value, null, true)
}

watch(() => props.winWinReport.huddle_setting, () => {
  form.value.huddle_setting.is_all_huddles_selected = props.winWinReport.huddle_setting.is_all_huddles_selected
  form.value.huddle_setting.huddle_id = props.winWinReport.huddle_setting.huddle_id
  form.value.huddle_setting.scope = props.winWinReport.huddle_setting.scope
  form.value.huddle_setting.start_date = props.winWinReport.huddle_setting.start_date
  form.value.huddle_setting.end_date = props.winWinReport.huddle_setting.end_date
}, { immediate: true, deep: true })
</script>