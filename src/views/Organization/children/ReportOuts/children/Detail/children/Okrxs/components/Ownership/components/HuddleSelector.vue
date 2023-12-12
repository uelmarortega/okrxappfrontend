<template>
  <div>
    <HuddleSearchSelect :query="{ user_id: authStore().user_id }" ref="huddleSelect" id="client" @selected-item="handleSelectHuddle"
      @keydown.enter.prevent="handleSelectHuddle" useSlot has-appended>
      <template v-slot:default="item">
        <div class="block space-y-1">
          <p class="text-sm">{{ item.name }}</p>
          <p class="text-sm text-gray-500">{{ item.huddle_users.length }} team members</p>
        </div>
      </template>
    </HuddleSearchSelect>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, ref, nextTick } from 'vue';

// types
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter';

// stores
import { authStore } from '@/stores/auth';

// common components
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import { huddleStore } from '@/stores/huddle/huddle';
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter';

const props = defineProps({
  reportOutReporter: {
    type: Object as PropType<ReportOutReporter>,
    required: true
  }
})

// state
const huddleSelect = ref<InstanceType<typeof HuddleSearchSelect>>()
const form = ref<Form>(new Form({
  huddle_id: null
}))

// computed
const huddle = computed(() => huddleStore().entries.find((i) => i.huddle_id === props.reportOutReporter.huddle_id))

// methods
function handleSelectHuddle(data: any) {
  form.value.huddle_id = data.huddle_id
  reportOutReporterStore().patch(props.reportOutReporter.report_out_reporter_id, form.value, null, true)
}

watch(() => huddle.value, () => {
  if (huddle.value) {
    nextTick(() => {
      huddleSelect.value?.select(huddle.value)
    })
  } else {
    huddleSelect.value?.clear()
  }
}, { immediate: true })
watch(() => props.reportOutReporter.huddle_id, () => {
  if (props.reportOutReporter.huddle_id && !huddle.value) {
    huddleStore().find(props.reportOutReporter.huddle_id)
  }
}, { immediate: true })
</script>