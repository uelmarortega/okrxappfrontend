<template>
  <!-- Overview -->
  <div :class="{ 'border-b py-5 dark:border-b-gray-600': route.name === 'one_on_one.ai_powered.insights' }">

    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold dark:text-black-400">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" /> AI Insights Overview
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
    <div v-if="isEditing" class="text-base">
      <Textarea rows="2" debounce="500" v-model="form.content" autoResize />
    </div>
    <div v-else class="text-base dark:text-black-400">
      {{ aiInsight?.content }}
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

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight';

// common components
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
});

const route = useRoute()
const isEditing = ref(false);
const isSaving = ref(false);
const form = ref<Form>(
  new Form({
    content: null
  })
)
const originalContent = ref('');


const aiInsight = computed(() => {
  if (props.oneOnOneUser?.role === OneOnOneUserRole.Member) {
    return props.aiInsights.find(i => i.type === AiInsightType.MemberOverview);
  } else {
    return props.aiInsights.find(i => i.type === AiInsightType.LeaderOverView);
  }
});
const isChanged = computed(() => form.value.content !== originalContent.value);

function startEditing() {
  if (aiInsight.value) {
    // Make sure to load the data when editing starts
    form.value.content = aiInsight.value.content;
    originalContent.value = aiInsight.value.content;
  }
  isEditing.value = true;
}

function cancelEdit() {
  form.value.content = originalContent.value; // Revert to original content
  isEditing.value = false;
}

function saveEdit() {
  if (aiInsight.value) {
    isSaving.value = true
    aiInsightStore().patch(aiInsight.value.ai_insight_id, form.value)
      .then(() => {
        originalContent.value = form.value.content;

        setTimeout(() => {
          isEditing.value = false;
          isSaving.value = false
        }, 500);
      });
  }
}
</script>
