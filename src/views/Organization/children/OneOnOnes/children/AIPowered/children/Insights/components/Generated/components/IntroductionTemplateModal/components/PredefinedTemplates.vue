<template>
  <div class="flex justify-between gap-3 items-stretch">
    <div
      v-for="template in templates"
      :key="template.template_name"
      :class="[
        'p-4 rounded-md w-full text-left transition',
        selectedTemplate?.template_name === template.template_name ? 'bg-primary text-white dark:bg-black-900' : 'bg-blue-100 text-black dark:bg-black-600 dark:text-white'
      ]"
    >
      <div class="font-medium mb-4">{{ template.template_label }}</div>
      <div 
        class="text-base space-y-3 flex-1 text-gray-800 mb-5 h-[360px] dark:text-white" 
        v-html="template.template_description" 
        :class="selectedTemplate?.template_name === template.template_name ? '!text-white' : ''"
      ></div>

      <Button
        @click="$emit('select-template', template)"
        :variant="selectedTemplate?.template_name === template.template_name ? 'light' : 'primary'"
        class="mt-3 rounded w-full mt-auto !ring-0"
        :class="{'!text-primary dark:!text-white dark:bg-black-900': selectedTemplate?.template_name === template.template_name}"
        size="sm"
      >
        {{ selectedTemplate?.template_name === template.template_name ? 'Template Selected' : 'Use this template' }}
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue';
import type { User } from '@/types/User/User';
import type { Template } from '../index.vue';
import Button from '@/components/atomic-design/atoms/Button.vue';

const props = defineProps({
  userMember: {
    type: Object as PropType<User>,
    required: true
  },
  selectedTemplate: {
    type: Object as PropType<Template>,
    required: false,
    default: null
  }
});

defineEmits(['select-template']);

const templates = computed((): Template[] => [
  {
    template_name: 'template_a',
    template_label: 'Template A',
    template_description: `
      <p>Hello ${props.userMember?.profile?.first_name},</p>
      <p>I'm glad to have this time together today. As we start our conversation, I want to emphasize that this is a safe space for you to share your thoughts and feelings. Whether you have successes, concerns, or even ideas that you'd like to explore—this time is all about you.</p>
      <p>I value your perspective and want you to feel comfortable expressing yourself openly. Just know that there are no wrong answers here, and whatever we discuss remains confidential. My goal is to support you and help you navigate any challenges you may be facing.</p>
      <p>So, ${props.userMember?.profile?.first_name}, let's dive in! How have things been for you lately? What's on your mind?</p>
    `
  },
  {
    template_name: 'template_b',
    template_label: 'Template B',
    template_description: `
      <p>Hi ${props.userMember?.profile?.first_name},</p>
      <p>I'm really looking forward to our conversation today. I want to start by acknowledging that this is a dedicated space just for you—a place where you can share anything that's been on your mind. It's important to me that you feel comfortable and know that your thoughts and feelings are valued.</p>
      <p>Whether you want to highlight recent achievements, discuss any challenges, or explore new opportunities, I'm here to listen and support you. Remember, this is not just about checking boxes; it's about understanding your journey and how we can move forward together.</p>
      <p>So, ${props.userMember?.profile?.first_name}, what's been happening in your world? What would you like to focus on today?</p>
    `
  },
  {
    template_name: 'template_c',
    template_label: 'Template C',
    template_description: `
      <p>Hello ${props.userMember?.profile?.first_name},</p>
      <p>It's wonderful to see you today! I want to take a moment to emphasize that this meeting is a space just for you to share whatever is on your mind. It's important to me that you feel safe and respected while we talk about both your successes and any challenges you might be facing.</p>
      <p>I appreciate the unique perspective you bring to our team, and I want to make sure you know that your voice matters. This is not just a routine check-in—it's an opportunity for us to connect, collaborate, and problem-solve together.</p>
      <p>So, ${props.userMember?.profile?.first_name}, how are things going for you? What would you like to dive into today?</p>
    `
  }
]);
</script> 