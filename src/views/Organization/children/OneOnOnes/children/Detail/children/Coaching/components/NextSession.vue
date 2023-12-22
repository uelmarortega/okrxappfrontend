<template>
  <div>
    <div class="mb-2">
      <div class="text-lg font-semibold">Next Coaching Session</div>
    </div>
    <Switch v-model="form.set_next_schedule">Set Schedule</Switch>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted } from 'vue'
import { Checkbox } from 'flowbite-vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import Switch from '@/components/atomic-design/atoms/Switch.vue';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
})


</script>