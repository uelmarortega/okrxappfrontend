<template>
  <div>
    <Accordion title="Upcoming Activities">
      <div class="space-y-2 bg-white rounded">
        <div class="w-full">
          <!-- @vue-ignore -->
          <Activities :current_member="current_member" class="py-4" />
        </div>
      </div>
    </Accordion>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

//type
import type { User } from '@/types/User/User'

// common components
import Accordion from '../components/Accordion.vue'

// relative components
import Activities from './components/index.vue'


defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})
</script>