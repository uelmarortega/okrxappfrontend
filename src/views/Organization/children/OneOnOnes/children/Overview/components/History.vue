<template>
  <div class="flex justify-between mx-4">
    <div class="text-md font-semibold">1:1 Meeting Room History</div>

    <ButtonGroup v-model="initialSelection" :options="selections" size="sm" class="h-[30px]" />
  </div>

</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// atomic components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// relative components

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const busy = ref(false)
const currentDate = ref(new Date())
const initialSelection = ref('all')

const selections = [
  { label: 'All', value: 'all' },
  { label: 'Conducted', value: 'conducted' },
  { label: 'Missed', value: 'missed' },
]




</script>