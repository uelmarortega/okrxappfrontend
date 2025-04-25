<template>
  <div v-if="session" class="dark:text-black-400">
    {{ format(parseISO(session.session_date), 'dd MMM yyyy') }}
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';
import { sessionStore } from '@/stores/session/session';
import { format, parseISO } from 'date-fns';

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
})

// computed
const session = computed(() => sessionStore().entries.find(i => i.sessionable_id == props.retrospective.retrospective_id && i.sessionable_type == 'retrospective'))
</script>