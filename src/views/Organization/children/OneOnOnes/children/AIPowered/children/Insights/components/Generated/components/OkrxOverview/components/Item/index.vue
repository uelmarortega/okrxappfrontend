<template>
  <div>
    <div class="flex">
      <div class="mb-2 p-2 rounded bg-success/20 text-green-600 inline-block">
        <XFactor class="inline-block" /> {{ content?.name }}
      </div>
      <div class="ml-auto">
        <EditModal v-if="oneOnOneUser?.role" :aiInsight="aiInsight" :role="oneOnOneUser?.role" />
      </div>
    </div>

    <div class="whitespace-pre-line dark:text-black-400">
      {{
        oneOnOneUser?.role == OneOnOneUserRole.Member
          ? content?.team_member_insight
          : content?.leader_insight
      }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// custom types
import type { AiInsight } from '@/types/AI/AiInsight'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';

// common components
import XFactor from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue';

// relative components
import EditModal from './components/EditModal.vue'

const props = defineProps({
  aiInsight: {
    type: Object as PropType<AiInsight>,
    required: true
  },
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>,
  },
})

// computed
const content = computed(() => JSON.parse(props.aiInsight.content));
</script>
