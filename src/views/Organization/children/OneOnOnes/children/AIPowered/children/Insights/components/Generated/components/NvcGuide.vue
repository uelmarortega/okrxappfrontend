<template>
  <div :class="{ 'border-b py-5': route.name === 'one_on_one.ai_powered.insights' }">

    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Non-Violent Communication
          (NVC)
        </div>
      </div>

      <!-- Edit and Action Buttons -->
      <div v-if="oneOnOneUser">
        <Button v-if="!isEditing" @click="startEditing" size="xs" color="light" class="rounded-md">
          <Fa :icon="['fal', 'pen']" class="mr-1"></Fa> Edit
        </Button>
        <div v-if="isEditing" class="flex space-x-2">
          <Button @click="cancelEdit" size="xs" color="light" class="rounded-md">Cancel</Button>
          <Button @click="saveEdit" :disabled="!isChanged" size="xs" color="default" class="rounded-md"> <span
              class="inline-flex items-center">
              Save
              <Spinner color="purple" v-if="isSaving" class="ml-1" size="3" />
            </span></Button>
        </div>
      </div>
    </div>

    <div class="mb-3">
      <div class="font-bold">
        Observation
      </div>
      <div class="text-gray-500 py-1">
        What is happening that you've noticed? Stick to facts, not opinions.
      </div>

      <div v-if="isEditing" class="text-base w-full">
        <Textarea rows="1" debounce="500" v-model="form.content.observation" autoResize />
      </div>
      <ol class="list-disc pl-10" v-else>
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

      <div v-if="isEditing" class="text-base w-full">
        <Textarea rows="1" debounce="500" v-model="form.content.feeling" autoResize />
      </div>
      <ol class="list-disc pl-10" v-else>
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

      <div v-if="isEditing" class="text-base w-full">
        <Textarea rows="1" debounce="500" v-model="form.content.need" autoResize />
      </div>
      <ol class="list-disc pl-10" v-else>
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

      <div v-if="isEditing" class="text-base w-full">
        <Textarea rows="1" debounce="500" v-model="form.content.request" autoResize />
      </div>
      <ol class="list-disc pl-10" v-else>
        <li class="text-base"> {{ nvcGuid?.request }} </li>
      </ol>

    </div>
  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { ref, computed, type PropType } from 'vue';
import { Button, Spinner } from 'flowbite-vue';
import { useRoute } from 'vue-router'

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType';
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// types
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { Session } from '@/types/Session/Session';

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight';

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';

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

const route = useRoute()
const isEditing = ref(false);
const isSaving = ref(false);
const form = ref<Form>(
  new Form({
    content: {
      observation: null,
      feeling: null,
      need: null,
      request: null,
    }
  })
)
const originalContent = ref({
  observation: null,
  feeling: null,
  need: null,
  request: null,
});

// computed
const aiInsight = computed(() => {
  if (props.oneOnOneUser?.role == OneOnOneUserRole.Member) {
    return props.aiInsights.find(i => i.type == AiInsightType.MemberNVC)
  } else {
    return props.aiInsights.find(i => i.type == AiInsightType.LeaderNVC)
  }
})
const nvcGuid = computed(() => aiInsight.value?.content ? JSON.parse(aiInsight.value?.content) : null)
const isChanged = computed(() => {
  return JSON.stringify(form.value.content) !== JSON.stringify(originalContent.value);
});

function startEditing() {
  if (aiInsight.value) {
    const parsedContent = JSON.parse(aiInsight.value.content);
    form.value.content.observation = parsedContent.observation;
    form.value.content.feeling = parsedContent.feeling;
    form.value.content.need = parsedContent.need;
    form.value.content.request = parsedContent.request;
    originalContent.value = { ...form.value.content };
  }
  isEditing.value = true;
}

function cancelEdit() {
  // Revert to original content
  form.value.content = { ...originalContent.value };
  isEditing.value = false;
}

function saveEdit() {
  if (aiInsight.value) {
    isSaving.value = true
    const contentString = JSON.stringify(form.value.content)
    //re-init form due to stringify
    const concatenation = ref<Form>(
      new Form({
        content: contentString
      })
    )

    aiInsightStore().patch(aiInsight.value.ai_insight_id, concatenation.value)
      .then(() => {
        originalContent.value = { ...form.value.content };

        setTimeout(() => {
          isEditing.value = false;
          isSaving.value = false
        }, 500);
      });
  }
}
</script>