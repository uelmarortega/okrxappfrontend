<template>
  <div>
    <div class="calendar-item flex flex-col" @click="show"
      :style="{ top: top + 'px', height: height + 'px', width: width + 'px', left: left + 'px' }">
      <Popover :referenceProps="{ class: 'grow flex-col flex' }" :schedule="schedule" :date="date">
        <button ref="calendar-item" class="flex flex-col grow p-1">
          <div class="item-details rounded px-1 grow w-full flex"
            :style="{ border: colors.border, background: colors.background, color: colors.color }">
            <div class="text-ellipsis overflow-hidden whitespace-nowrap">
              {{ schedule.title }}

            </div>
          </div>
        </button>
      </Popover>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, type PropType } from 'vue';

// types
import type { Schedule } from '@/types/Schedule/Schedule';
import useSchedule from '@/composables/utils/Schedule/useSchedule';

// relative components
import Popover from './components/Popover/index.vue';
import { format } from 'date-fns';
import { sessionStore } from '@/stores/session/session';

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
})

// computed
const top = computed(() => (props.schedule as any).top)
const height = computed(() => (props.schedule as any).height)
const left = computed(() => (props.schedule as any).left)
const width = computed(() => (props.schedule as any).width)
const colors = computed(() => useSchedule().getColors(props.schedule, format(props.date, 'yyyy-MM-dd')))

// methods
function show() {
  // 
}

onMounted(() => {
  sessionStore().listen(props.schedule.scheduleable_id, props.schedule.scheduleable_type)
})
</script>
<style lang="scss" scoped>
.calendar-item {
  position: absolute;
  top: 0px;
  min-height: 20px;
  width: 100%;
  padding: 1px;
  padding-right: 0px;
  z-index: 2;

  button {
    text-align: left;
    font: inherit;
    user-select: initial;
  }

  .item-details {
    color: var(--primary);
    background: #4d11f62e;
  }
}
</style>