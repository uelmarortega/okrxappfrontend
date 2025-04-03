<template>
  <div>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold dark:text-black-400">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" /> Topics Discussed
        </div>
      </div>

      <!-- Edit and Action Buttons -->
      <div v-if="oneOnOneUser">
        <Button v-if="!isEditing" @click="startEditing" size="xs" color="light" class="rounded-md dark:!bg-black-600 dark:focus:ring-0">
          <Fa :icon="['fal', 'pen']" class="mr-1"></Fa> Edit
        </Button>
        <div v-if="isEditing" class="flex space-x-2">
          <Button @click="cancelEdit" size="xs" color="light" class="rounded-md dark:!bg-black-600 dark:focus:ring-0">Cancel</Button>
          <Button @click="saveEdit" :disabled="!isChanged" size="xs" color="default" class="rounded-md dark:border dark:!border-gray-600">
            <span class="inline-flex items-center">
              Save
              <Spinner color="purple" v-if="isSaving" class="ml-1" size="3" />
            </span>
          </Button>
        </div>
      </div>
    </div>

    <!-- Content Display or Edit Mode -->
    <ol class="list-disc mt-1 dark:text-black-400">
      <ol class="list-disc pl-10 dark:text-black-400" v-if="isEditing">
        <li v-for="(topic, index) in discussedTopics" :key="index" class="text-base">
          <Textarea rows="1" debounce="500" v-model="form.content[role][index]" class="mt-1" />
        </li>
      </ol>
      <ol class="list-disc pl-10 dark:text-black-400" v-else>
        <li v-for="(topic, index) in discussedTopics" :key="index" class="text-base">
          <div>
            {{ topic }}
          </div>
        </li>
      </ol>
    </ol>
    <div v-if="aiCoachingForLeader && role == OneOnOneUserRole.Leader"
      class="rounded border border-[#6e3cfd] flex p-4 bg-[#6e3cfd17] mt-3 dark:border-b-gray-600">
      <div>
        <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" />
      </div>
      <div>
        <div class="font-semibold dark:text-black-400">AI Coaching</div>
        <div class="dark:text-black-400">
          {{ aiCoachingForLeader }}
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { Button, Spinner } from 'flowbite-vue';

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// types
import type { AiInsight } from '@/types/AI/AiInsight'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// store
import { aiInsightStore } from '@/stores/ai/ai_insight';

// components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';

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
})

const isEditing = ref(false);
const isSaving = ref(false);
const form = ref<Form>(
  new Form({
    content: {
      leader: [],
      member: []
    }
  })
)

const originalContent = ref({
  leader: [],
  member: []
});

// Role-based display
const role = computed(() => props.oneOnOneUser?.role === OneOnOneUserRole.Member ? 'member' : 'leader');

// Computed properties
const aiInsight = computed(() =>
  props.aiInsights.find((i) => i.type == AiInsightType.TopicsDiscussed)
)
const aiCoachingForLeader = computed(() => {
  const content = JSON.parse(aiInsight.value?.content || '') || {}
  return content.ai_coaching_for_leader
})
const discussedTopics = computed(() => {
  const content = JSON.parse(aiInsight.value?.content || '') || {};
  return content[role.value] || [];
})

const isChanged = computed(() => {
  return JSON.stringify(form.value.content) !== JSON.stringify(originalContent.value);
});

function startEditing() {
  if (aiInsight.value) {
    const content = JSON.parse(aiInsight.value?.content || '') || {};
    form.value.content = { ...content };  // Deep copy to form for editing
    originalContent.value = JSON.parse(JSON.stringify(content)); // Store original for cancel/revert
  }
  isEditing.value = true;
}

function cancelEdit() {
  form.value.content = JSON.parse(JSON.stringify(originalContent.value)); // Revert to original
  isEditing.value = false;
}

function saveEdit() {
  if (isChanged.value && aiInsight.value) {
    isSaving.value = true;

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
