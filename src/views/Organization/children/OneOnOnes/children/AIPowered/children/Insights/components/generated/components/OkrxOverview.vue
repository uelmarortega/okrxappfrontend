<template>
  <div>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" />
          Individual OKRx Scoreboard Overview
        </div>
      </div>

      <!-- Edit and Action Buttons -->
      <div>
        <Button v-if="!isEditingOverall" @click="startEditingOverall" size="xs" color="light" class="rounded-md">
          <Fa :icon="['fal', 'pen']" class="mr-1"></Fa> Edit
        </Button>
        <div v-if="isEditingOverall" class="flex space-x-2">
          <Button @click="cancelEditOverall" size="xs" color="light" class="rounded-md">Cancel</Button>
          <Button @click="saveEditOverall" :disabled="!hasChanges" size="xs" color="default" class="rounded-md">Save</Button>
        </div>
      </div>
    </div>

    <div class="text-base">
      <div class="mb-3" v-for="ai_insight in okrxAiInsights" :key="ai_insight.content?.okrx_id">
        <div class="mb-2 p-2 rounded bg-success/20 text-green-600 inline-block">
          <XFactor class="inline-block" /> {{ ai_insight.content?.name }}
        </div>

        <div v-if="isEditingOverall || isEditing[ai_insight.content?.okrx_id]" class="text-base w-full">
          <Textarea v-if="oneOnOneUser?.role == OneOnOneUserRole.Member"
            rows="1"
            debounce="500"
            v-model="form[ai_insight.content?.okrx_id].team_member_insight"
            autoResize
          />
          <Textarea v-else
            rows="1"
            debounce="500"
            v-model="form[ai_insight.content?.okrx_id].leader_insight"
            autoResize
          />
        </div>

        <div v-else>
          {{ oneOnOneUser?.role == OneOnOneUserRole.Member
            ? ai_insight.content?.team_member_insight
            : ai_insight.content?.leader_insight
          }}
        </div>
      </div>
    </div>
  </div>
</template>


<script lang="ts" setup>
// npm dependencies
import { ref, computed, type PropType } from 'vue';
import { Button } from 'flowbite-vue';

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType';
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// types
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { Session } from '@/types/Session/Session';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight';

// common components
import XFactor from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue';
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

const isEditingOverall = ref(false); // Overall editing mode
const isEditing = ref<Record<string, boolean>>({}); // Track individual insight editing states

// Form data for each ai_insight
const form = ref<Record<string, any>>({});

// Initialize form and isEditing for each ai_insight
const okrxAiInsights = computed(() => {
  return props.aiInsights
    .filter(i => i.type == AiInsightType.OkrxOverview)
    .map(i => {
      const content = i.content ? JSON.parse(i.content) : null;
      // Initialize form and isEditing for each insight
      if (content?.okrx_id) {
        form.value[content.okrx_id] = {
          team_member_insight: content.team_member_insight || '',
          leader_insight: content.leader_insight || ''
        };
        isEditing.value[content.okrx_id] = false;
      }
      return { ...i, content };
    });
});

// Track if form has changed for a specific insight
const isChanged = (okrxId: string) => {
  return JSON.stringify(form.value[okrxId]) !== JSON.stringify(okrxAiInsights.value.find(insight => insight.content?.okrx_id === okrxId)?.content);
};

// Computed property to determine if any insights have changed
const hasChanges = computed(() => {
  return okrxAiInsights.value.some(insight => isChanged(insight.content?.okrx_id));
});

// Start editing all insights
function startEditingOverall() {
  isEditingOverall.value = true;
}

// Cancel editing all insights
function cancelEditOverall() {
  // Revert form to original content for each insight
  okrxAiInsights.value.forEach(insight => {
    const okrxId = insight.content?.okrx_id;
    if (okrxId) {
      form.value[okrxId] = {
        team_member_insight: insight.content.team_member_insight,
        leader_insight: insight.content.leader_insight
      };
      isEditing.value[okrxId] = false;
    }
  });
  isEditingOverall.value = false;
}

// Save all edited insights
function saveEditOverall() {
  // Create an array to hold promises for the updates
  const updatePromises = [];

  okrxAiInsights.value.forEach(insight => {
    const okrxId = insight.content?.okrx_id;

    // Check if the insight has changed
    if (okrxId && isChanged(okrxId)) {
      const updatedContent = {
        okrx_id: okrxId,
        name: insight.content?.name,
        leader_insight: form.value[okrxId].leader_insight,
        team_member_insight: form.value[okrxId].team_member_insight,
        type: insight.content?.type
      };

      // Prepare the API request
      const contentString = JSON.stringify(updatedContent);
      const patchPromise = aiInsightStore().patch(insight.ai_insight_id, new Form({ content: contentString }))
        .then(() => {
          isEditing.value[okrxId] = false; // Mark as no longer editing
        })
        .catch(error => {
          console.error("Error saving insight:", error);
        });

      updatePromises.push(patchPromise); // Add the promise to the array
    }
  });

  // Execute all update promises if any exist
  Promise.all(updatePromises).then(() => {
    if (updatePromises.length > 0) {
      console.log('All changes saved successfully.');
    }
    isEditingOverall.value = false; // Reset overall editing state
  }).catch(error => {
    console.error("Error during batch update:", error);
  });

  // If no changes detected, reset overall editing state
  if (updatePromises.length === 0) {
    isEditingOverall.value = false;
  }
}
</script>
