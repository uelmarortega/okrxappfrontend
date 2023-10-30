<template>
  <Dropdown dontCloseOnContentClick align="center" width="[350px]">
    <template #trigger>
      <Button class="py-[0.5rem]" color="light">123</Button>
    </template>

    <template #content="{ close }">
      <div class="w-[350px]">
        <div class="flex items-center">
          <div class="font-regular p-3">Timer Set-up</div>
          <div class="ml-auto">
            <button class="p-3" @click.stop="close">
              <Fa :icon="['fal', 'close']" />
            </button>
          </div>
        </div>


        <div>
          {{ allocatedTimeOptions }}
          <Select class="col-span-1" v-model="form.measurement_type" :options="allocatedTimeOptions" size="sm" />
        </div>
      </div>
    </template>
  </Dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';
import { Button, Select } from 'flowbite-vue'

// enums
import TimerPurpose from '@/enum/modules/timer/TimerPurpose';

// stores
import { timerStore } from '@/stores/timer';

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

const props = defineProps({
  timerableId: {
    type: Number,
    required: true
  },
  timerableType: {
    type: String,
    required: true
  },
})

// computed
const allocatedTimeOptions = computed(() => ([
  { value: 60000, text: '1 minute' },
  { value: 120000, text: '2 minutes' },
  { value: 180000, text: '3 minutes' },
  { value: 240000, text: '4 minutes' },
  { value: 300000, text: '5 minutes' },
  { value: 360000, text: '6 minutes' },
  { value: 420000, text: '7 minutes' },
  { value: 480000, text: '8 minutes' },
  { value: 540000, text: '9 minutes' },
  { value: 600000, text: '10 minutes' },
]))
const timer = computed(() => timerStore().entries.find((i) => i.timerable_id == props.timerableId && i.timerable_type == props.timerableType && i.purpose == TimerPurpose.Default))
</script>