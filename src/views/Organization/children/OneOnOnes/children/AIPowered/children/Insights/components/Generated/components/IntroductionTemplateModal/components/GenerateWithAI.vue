<template>
  <div class="text-left">
    <div v-if="!aiInsight">
      <div class="font-medium text-base dark:text-black-400">Generate a custom Introduction with AI</div>

      <div class="flex items-center text-base mt-5 mb-2 gap-1 dark:text-white">
        <Fa :icon="['fal', 'smile']" />
        Tone
      </div>

      <div class="flex flex-wrap gap-2">
        <Button
          v-for="tone in tones"
          :key="tone.name"
          :variant="form.tone === tone.name ? 'primary' : 'transparent'"
          size="sm"
          class="dark:text-white"
          @click="form.tone = tone.name"
        >
          {{ tone.label }}
        </Button>
      </div>

      <div class="mt-5">
        <label class="mb-2 block text-base" for="">
          <Fa :icon="['fas', 'list-ul']" />
          Key points (optional)
        </label>
        <Textarea
          v-model="form.key_points"
          class="mb-1"
          rows="3"
          :placeholder="`I want ${userMember?.profile?.first_name} to feel comfortable sharing openly. Highlight her recent wins. Encourage exploring new ideas`"
        />
      </div>
    </div>
    
    <div v-else>
      <div class="font-medium text-base">Generated Introduction Preview</div>

      <div class="flex rounded border border-[#6e3cfd] p-4 bg-[#6e3cfd17] mt-3">
        <div>
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" />
        </div>
        <div>
          <div class="font-semibold">Generated Template</div>
          <div class="mb-4">
            {{ aiGeneratedTemplate }}
          </div>
        </div>
      </div>
    </div>

    <pre>{{ form }}</pre>
  </div>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue';
import type { User } from '@/types/User/User';
import Button from '@/components/atomic-design/atoms/Button.vue';
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';

const props = defineProps({
  userMember: {
    type: Object as PropType<User>,
    required: true
  },
  aiInsight: {
    type: Object,
    default: null
  },
  form: {
    type: Object,
    required: true
  }
});

defineEmits(['generate-tone']);

const tones = [
  { name: 'friendly', label: 'Friendly' },
  { name: 'supportive', label: 'Supportive' },
  { name: 'professional', label: 'Professional' },
  { name: 'motivational', label: 'Motivational' },
  { name: 'collaborative', label: 'Collaborative' },
  { name: 'reflective', label: 'Reflective' },
  { name: 'appreciative', label: 'Appreciative' },
];

const aiGeneratedTemplate = computed(() => {
  if (props.aiInsight?.content) {
    return JSON.parse(props.aiInsight.content)?.ai_coaching
  }
  return
});
</script> 