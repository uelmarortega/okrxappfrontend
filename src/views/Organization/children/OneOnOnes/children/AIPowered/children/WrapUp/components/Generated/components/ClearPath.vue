<template>
  <!-- Overview -->
  <div :class="{ 'border-b py-5': route.name === 'one_on_one.ai_powered.insights' }">
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Clear-A-Path Items
        </div>
      </div>


      <!-- Content Display or Edit Mode -->
      <div class="text-base">
        generated clear path here
      </div>

    </div>
  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { type PropType } from 'vue';
// import { Button, Spinner } from 'flowbite-vue';
import { useRoute } from 'vue-router'

// enums
// import AiInsightType from '@/enum/modules/ai/AiInsightType';
// import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// types
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';

// stores
// import { aiInsightStore } from '@/stores/ai/ai_insight';

// common components
// import Textarea from '@/components/atomic-design/atoms/Textarea.vue';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  aiInsights: {
    type: Array as PropType<AiInsight[]>,
    required: true
  },
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>
  }
});

const route = useRoute()
</script>
