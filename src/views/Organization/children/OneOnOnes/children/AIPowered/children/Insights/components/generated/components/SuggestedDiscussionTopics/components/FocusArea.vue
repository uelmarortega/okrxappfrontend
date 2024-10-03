<template>
  <div>
    <div>
      <Fa v-if="area == 'growth'" :icon="['fas', 'seedling']" class="text-green-600" />
      <Fa v-else-if="area == 'communication'" :icon="['fad', 'comments']" class="text-green-600" />
      <Fa v-else-if="area == 'work'" :icon="['fas', 'briefcase']" class="text-green-600" />
      <Fa v-else-if="area == 'motivation'" :icon="['fas', 'fa-heart-circle-check']" class="text-green-600" />
      <span class="ml-2 capitalize font-bold">{{ focusArea.area }}</span>
    </div>

    <ol class="list-disc pl-10 mt-1 mb-5">
      <li class="mb-3">
        <span class="font-bold">Insight:</span>
        <div v-if="isEditing">
          <Textarea rows="1" debounce="500" v-model="currentInsight" class="mt-1" @input="handleInsightChange" />
        </div>
        <span v-else class="ml-1">
          {{ focusAreaInsight }}
        </span>
      </li>
      <li>
        <div class="font-bold">AI-Suggested Questions</div>
        <ol class="list-disc pl-10">
          <li v-for="(discussion, index) in focusAreaDiscussionSuggestions" :key="index">
            <div v-if="isEditing">
              <Textarea rows="1" debounce="500" v-model="currentSuggestions[index]" class="mt-1"
                @input="handleSuggestionsChange(index)" />
            </div>
            <div v-else>
              {{ discussion }}
            </div>
          </li>
        </ol>
      </li>
    </ol>
  </div>
</template>

<script lang="ts" setup>
// npm dependencies
import { computed, ref, type PropType, watch } from 'vue';

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// types
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';

const props = defineProps({
  focusArea: {
    type: Object as PropType<FocusArea>,
    required: true
  },
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>,
  },
  isEditing: {
    type: Boolean
  },
  identifierArea: {
    type: String
  }
})

interface FocusArea {
  area: string
  advice: string
  team_member_insight: string
  leader_insight: string
  team_member_discussion_suggestions: string[]
  leader_discussion_suggestions: string[]
}

// computed
// lowercase prop
const area = computed(() => props.focusArea?.area.toLowerCase())

const focusAreaInsight = computed(() => {
  return props.oneOnOneUser?.role == OneOnOneUserRole.Member ? props.focusArea.team_member_insight : props.focusArea.leader_insight;
});

const focusAreaDiscussionSuggestions = computed(() => {
  return props.oneOnOneUser?.role === OneOnOneUserRole.Member ? props.focusArea.team_member_discussion_suggestions : props.focusArea.leader_discussion_suggestions;
});

// Create a reactive reference for the current insight and suggestions
const currentInsight = ref(focusAreaInsight.value)
const currentSuggestions = ref([...props.focusArea.team_member_discussion_suggestions]);


// Emit changes when the insights or suggestions are updated
const emit = defineEmits(['updateInsight', 'updateSuggestions']);

// Watch for changes in current insight and emit them
watch(currentInsight, (newVal) => {
  emit('updateInsight', {
    idArea: props.identifierArea,
    insight: newVal,
    role: props.oneOnOneUser?.role
  });
});

watch(currentSuggestions, (newVal) => {
  emit('updateSuggestions', {
    idArea: props.identifierArea,
    suggestions: newVal,
    role: props.oneOnOneUser?.role
  });
});

// Handle input changes for insight
function handleInsightChange() {
  currentInsight.value = currentInsight.value; // Trigger the watcher
}

// Handle input changes for suggestions
function handleSuggestionsChange(index: number) {
  currentSuggestions.value[index] = currentSuggestions.value[index]; // Trigger the watcher
}
</script>
