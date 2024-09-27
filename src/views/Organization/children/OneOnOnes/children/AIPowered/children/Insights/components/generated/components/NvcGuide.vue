<template>
  <div class="border-b py-5">
    <div class="flex items-center mb-3 font-semibold">
      <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Non-Violent Communication (NVC)
      Guide
    </div>

    <div class="mb-3">
      <div class="font-bold">
        Observation
      </div>
      <div class="text-gray-500 py-1">
        What is happening that you've noticed? Stick to facts, not opinions.
      </div>
      <ol class="list-disc pl-10">
        <li class="text-base"> {{ nvcGuid?.observation }} </li>
      </ol>
    </div>
    <div class="mb-3">
      <div class="font-bold">
        Feeling
      </div>
      <div class="text-gray-500 py-1">
        How do you feel about what's happening? Express your emotion.
      </div>
      <ol class="list-disc pl-10">
        <li class="text-base"> {{ nvcGuid?.feeling }} </li>
      </ol>
    </div>
    <div class="mb-3">
      <div class="font-bold">
        Need
      </div>
      <div class="text-gray-500 py-1">
        What do you need to improve the situation? Think about what's missing or what will help.
      </div>
      <ol class="list-disc pl-10">
        <li class="text-base"> {{ nvcGuid?.need }} </li>
      </ol>
    </div>
    <div class="mb-3">
      <div class="font-bold">
        Request
      </div>
      <div class="text-gray-500 py-1">
        What specific action or change are you asking for to meet your need? Be clear.
      </div>
      <ol class="list-disc pl-10">
        <li class="text-base"> {{ nvcGuid?.request }} </li>
      </ol>
    </div>
  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { computed, type PropType } from 'vue';

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType';
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// types
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { Session } from '@/types/Session/Session';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  aiInsights: {
    type: Array as PropType<AiInsight[]>,
    required: true
  },
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>
  },
})

// computed
const aiInsight = computed(() => {
  if (props.oneOnOneUser?.role == OneOnOneUserRole.Member) {
    return props.aiInsights.find(i => i.type == AiInsightType.MemberNVC)
  } else {
    return props.aiInsights.find(i => i.type == AiInsightType.LeaderNVC)
  }
})
const nvcGuid = computed(() => aiInsight.value?.content ? JSON.parse(aiInsight.value?.content) : null)
</script>