<template>
  <DaysInput :value="frequencyDays" readOnly />
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// stores
import { scheduleStore } from '@/stores/schedule/schedule';

// enums
import Model from '@/enum/modules/Model';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// module components
import DaysInput from '@/views/Organization/children/Huddles/children/List/components/DaysInput/index.vue';

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// computed
const schedule = computed(() => scheduleStore().entries.find(entry => entry.scheduleable_id === props.huddle.huddle_id && entry.scheduleable_type === Model.Huddle))
const frequencyDays = computed(() => schedule.value?.frequency_days)
</script>