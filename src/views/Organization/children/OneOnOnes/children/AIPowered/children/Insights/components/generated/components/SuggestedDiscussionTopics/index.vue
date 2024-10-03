<template>
  <div>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Suggested Discussion Topics &
          Questions
        </div>
      </div>

      <!-- Edit and Action Buttons -->
      <div>
        <Button v-if="!isEditing" @click="startEditing" size="xs" color="light" class="rounded-md">
          <Fa :icon="['fal', 'pen']" class="mr-1"></Fa> Edit
        </Button>
        <div v-if="isEditing" class="flex space-x-2">
          <Button @click="cancelEdit" size="xs" color="light" class="rounded-md">Cancel</Button>
          <Button @click="saveEdit" :disabled="!isChanged" size="xs" color="default" class="rounded-md"> <span
              class="inline-flex items-center">
              Save
              <Spinner v-if="isSaving" class="ml-1" size="3" />
            </span></Button>
        </div>
      </div>
    </div>


    <FocusArea v-if="focusArea1" :focus-area="focusArea1" :identifier-area="'focus_area_1'" :oneOnOneUser="oneOnOneUser"
      :is-editing="isEditing" @updateInsight="updateInsight" @updateSuggestions="updateSuggestions" />

    <FocusArea v-if="focusArea2" :focus-area="focusArea2" :identifier-area="'focus_area_2'" :oneOnOneUser="oneOnOneUser"
      :is-editing="isEditing" @updateInsight="updateInsight" @updateSuggestions="updateSuggestions" />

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
        team_member_discussion_suggestions: null,
        leader_discussion_suggestions: null,
      },
      focus_area_2: {
        team_member_insight: null,
        leader_insight: null,
        team_member_discussion_suggestions: null,
        leader_discussion_suggestions: null,
      },
    }
  })
)
const originalContent = ref({
  focus_area_1: {
    team_member_insight: null,
    leader_insight: null,
    team_member_discussion_suggestions: null,
    leader_discussion_suggestions: null,
  },
  focus_area_2: {
    team_member_insight: null,
    leader_insight: null,
    team_member_discussion_suggestions: null,
    leader_discussion_suggestions: null,
  },
});


// computed
const isChanged = computed(() => {
  return JSON.stringify(form.value.content) !== JSON.stringify(originalContent.value);
});


const aiInsight = computed(() => {
  return props.aiInsights.find(i => i.type == AiInsightType.FocusArea)
})
const insightContent = computed(() => {
  return aiInsight.value?.content ? JSON.parse(aiInsight.value.content) : null
})
const focusArea1 = computed(() => {
  return insightContent.value?.focus_area_1
})
const focusArea2 = computed(() => {
  return insightContent.value?.focus_area_2
})


// functions
function startEditing() {
  isEditing.value = true;
}

function cancelEdit() {
  // Revert changes
  form.value.content = { ...originalContent.value };
  isEditing.value = false;
}
function saveEdit() { }



// Function to update insight in the form
function updateInsight({ idArea, insight, role }) {

  console.log("insight::", { idArea, insight, role })

  if (role === OneOnOneUserRole.Member) {
    form.value.content[idArea].team_member_insight = insight;
  } else {
    form.value.content[idArea].leader_insight = insight;
  }
}

// Function to update suggestions in the form
function updateSuggestions({ idArea, suggestions, role }) {


  console.log("suggestion::", { idArea, insight, role })

  if (role === OneOnOneUserRole.Member) {
    form.value.content[idArea].team_member_discussion_suggestions = suggestions;
  } else {
    form.value.content[idArea].leader_discussion_suggestions = suggestions;
  }
}
</script>