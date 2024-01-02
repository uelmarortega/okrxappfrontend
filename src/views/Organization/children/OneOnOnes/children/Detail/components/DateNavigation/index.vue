<template>
  <div class="text-lg flex items-center">
    <div>
      <button @click="previous" class="px-2 py-1 active:ring-2 focus:ring-2 rounded mr-3">
        <Fa :icon="['fal', 'arrow-left']" />
      </button>
    </div>
    <div class="min-w-[250px] flex">
      <DatePicker
        class="mx-auto"
        :one-on-one="oneOnOne"
        @loadingSession="$emit('loadingSession')"
        @loaded-session="$emit('loadedSession')"
      />
    </div>
    <div>
      <button @click="next" class="px-2 py-1 active:ring-2 focus:ring-2 rounded ml-3">
        <Fa :icon="['fal', 'arrow-right']" />
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'
import { addDays, subDays } from 'date-fns'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// relative components
import DatePicker from './components/DatePicker.vue'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// methods
function next() {
  oneOnOneStore().setCurrentDate(addDays(oneOnOneStore().currentDate, 1))
}
function previous() {
  oneOnOneStore().setCurrentDate(subDays(oneOnOneStore().currentDate, 1))
}
</script>
