<template>
  <div v-if="focusArea1 && focusArea2">
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold dark:text-black-400">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" /> Suggested Discussion Topics &
          Questions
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

    <!-- FocusArea Components for focus_area_1 and focus_area_2 -->
    <FocusArea v-if="focusArea1" :form="form" :focus-area="focusArea1" :identifier-area="'focus_area_1'"
      :oneOnOneUser="oneOnOneUser" :is-editing="isEditing" @updateInsight="updateFocusAreaInsight"
      @updateSuggestions="updateFocusAreaSuggestions" />

    <FocusArea v-if="focusArea2" :form="form" :focus-area="focusArea2" :identifier-area="'focus_area_2'"
      :oneOnOneUser="oneOnOneUser" :is-editing="isEditing" @updateInsight="updateFocusAreaInsight"
      @updateSuggestions="updateFocusAreaSuggestions" />
  </div>
  <div v-else>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" /> Suggested Discussion Topics &
          Questions
        </div>
      </div>
    </div>
    <Spinner color="purple" />
  </div>
</template>


<script lang="ts" setup>
// npm dependencies
import { ref, computed, type PropType } from 'vue';
import { Button, Spinner } from 'flowbite-vue';

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType';
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// types
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { Session } from '@/types/Session/Session';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';

// store
import { aiInsightStore } from '@/stores/ai/ai_insight';

// relative components
import FocusArea from './components/FocusArea.vue'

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

const isEditing = ref(false);
const isSaving = ref(false);
const form = ref<Form>(
  new Form({
    content: {
      focus_area_1: {
        team_member_insight: null,
        leader_insight: null,
        team_member_discussion_suggestions: [],
        leader_discussion_suggestions: [],
      },
      focus_area_2: {
        team_member_insight: null,
        leader_insight: null,
        team_member_discussion_suggestions: [],
        leader_discussion_suggestions: [],
      },
    }
  })
)
const originalContent = ref({
  focus_area_1: {
    team_member_insight: null,
    leader_insight: null,
    team_member_discussion_suggestions: [],
    leader_discussion_suggestions: [],
  },
  focus_area_2: {
    team_member_insight: null,
    leader_insight: null,
    team_member_discussion_suggestions: [],
    leader_discussion_suggestions: [],
  },
});

// computed properties to check if form has changed
const isChanged = computed(() => {
  return JSON.stringify(form.value.content) !== JSON.stringify(originalContent.value);
});

// computed properties to fetch AI insights and content
const aiInsight = computed(() => {
  return props.aiInsights.find(i => i.type == AiInsightType.FocusArea);
});
const insightContent = computed(() => {
  return aiInsight.value?.content ? JSON.parse(aiInsight.value.content) : null;
});
const focusArea1 = computed(() => {
  return insightContent.value?.focus_area_1;
});
const focusArea2 = computed(() => {
  return insightContent.value?.focus_area_2;
});


function startEditing() {
  // Check if there's any insight content to copy
  if (insightContent.value) {
    // Deep copy the content from insightContent to form
    form.value.content.focus_area_1.team_member_insight = focusArea1.value.team_member_insight;
    form.value.content.focus_area_1.leader_insight = focusArea1.value.leader_insight;
    form.value.content.focus_area_1.team_member_discussion_suggestions = focusArea1.value.team_member_discussion_suggestions;
    form.value.content.focus_area_1.leader_discussion_suggestions = focusArea1.value.leader_discussion_suggestions;

    form.value.content.focus_area_2.team_member_insight = focusArea2.value.team_member_insight;
    form.value.content.focus_area_2.leader_insight = focusArea2.value.leader_insight;
    form.value.content.focus_area_2.team_member_discussion_suggestions = focusArea2.value.team_member_discussion_suggestions;
    form.value.content.focus_area_2.leader_discussion_suggestions = focusArea2.value.leader_discussion_suggestions;

    // Deep copy to originalContent for reference
    originalContent.value = JSON.parse(JSON.stringify(form.value.content));
  }

  isEditing.value = true;
}

function updateFocusAreaInsight(identifierArea: string, insight: string) {
  if (props.oneOnOneUser?.role === OneOnOneUserRole.Member) {
    form.value.content[identifierArea].team_member_insight = insight;
  } else {
    form.value.content[identifierArea].leader_insight = insight;
  }
}

function updateFocusAreaSuggestions(identifierArea: string, suggestion: string) {
  if (props.oneOnOneUser?.role === OneOnOneUserRole.Member) {
    form.value.content[identifierArea].team_member_discussion_suggestions = suggestion;
  } else {
    form.value.content[identifierArea].leader_discussion_suggestions = suggestion;
  }
}

function cancelEdit() {
  // Revert changes
  form.value.content = JSON.parse(JSON.stringify(originalContent.value));
  isEditing.value = false;
}

function saveEdit() {

  if (aiInsight.value) {
    isSaving.value = true

    const updatedData = {
      ...insightContent.value, //getting the original data
      focus_area_1: {
        ...focusArea1?.value,
        team_member_insight: form.value.content.focus_area_1.team_member_insight,
        leader_insight: form.value.content.focus_area_1.leader_insight,
        team_member_discussion_suggestions: form.value.content.focus_area_1.team_member_discussion_suggestions,
        leader_discussion_suggestions: form.value.content.focus_area_1.leader_discussion_suggestions,
      },
      focus_area_2: {
        ...focusArea2?.value,
        team_member_insight: form.value.content.focus_area_2.team_member_insight,
        leader_insight: form.value.content.focus_area_2.leader_insight,
        team_member_discussion_suggestions: form.value.content.focus_area_2.team_member_discussion_suggestions,
        leader_discussion_suggestions: form.value.content.focus_area_2.leader_discussion_suggestions,
      }
    };

    const contentString = JSON.stringify(updatedData)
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
