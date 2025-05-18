<template>
  <div>
    <div>
      <Fa v-if="area == 'growth'" :icon="['fas', 'seedling']" class="text-green-600" />
      <Fa v-else-if="area == 'communication'" :icon="['fad', 'comments']" class="text-green-600" />
      <Fa v-else-if="area == 'work'" :icon="['fas', 'briefcase']" class="text-green-600" />
      <Fa v-else-if="area == 'motivation'" :icon="['fas', 'fa-heart-circle-check']" class="text-green-600" />
      <span class="ml-2 capitalize font-bold dark:text-black-400">{{ focusArea.area }}</span>
    </div>

    <ol class="list-disc pl-10 mt-1 mb-5 dark:text-black-400">
      <li class="mb-3 dark:text-black-400">
        <span class="font-bold dark:text-black-400">Insight:</span>
        <div v-if="isEditing">
          <Textarea rows="1" debounce="500" @change="updateInsight" v-model="currentInsightInput" class="mt-1" />
        </div>
        <span v-else class="ml-1">
          {{ focusAreaInsight }}
        </span>
      </li>
      <li>
        <div class="font-bold dark:text-black-400">AI-Suggested Questions</div>
        <ol class="list-disc pl-10 dark:text-black-400" v-if="isEditing">
          <!-- @vue-ignore -->
          <li v-for="(discussion, index) in currentSuggestionsInput" :key="index">
            <Textarea rows="1" debounce="500" v-model="currentSuggestionsInput[index]" class="mt-1"
              @change="updateSuggestions" />
          </li>
        </ol>
        <ol class="list-disc pl-10 dark:text-black-400" v-else>
          <li v-for="(discussion, index) in focusAreaDiscussionSuggestions" :key="index">
            <div>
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
    type: Boolean,
    default: false
  },
  identifierArea: {
    type: String,
  },
  form: {
    type: Object,
    required: true
  }
});

interface FocusArea {
  area: string;
  advice: string;
  team_member_insight: string;
  leader_insight: string;
  team_member_discussion_suggestions: string[];
  leader_discussion_suggestions: string[];
}

const emit = defineEmits(['updateInsight', 'updateSuggestions']);

// Computed Properties
const area = computed(() => props.focusArea?.area.toLowerCase());

const focusAreaInsight = computed(() => {
  return props.oneOnOneUser?.role === OneOnOneUserRole.Member
    ? props.focusArea.team_member_insight
    : props.focusArea.leader_insight;
});

const focusAreaDiscussionSuggestions = computed(() => {
  if (props.oneOnOneUser?.role == OneOnOneUserRole.Member) {
    return props.focusArea.team_member_discussion_suggestions;
  } else {
    return props.focusArea.leader_discussion_suggestions;
  }
});

// Editing and Updating Logic
const currentInsight = computed(() => {
  return props.oneOnOneUser?.role === OneOnOneUserRole.Member
    ? props.form.content[`${props.identifierArea}`].team_member_insight
    : props.form.content[`${props.identifierArea}`].leader_insight;
});

const currentSuggestions = computed(() => {
  return props.oneOnOneUser?.role === OneOnOneUserRole.Member
    ? props.form.content[`${props.identifierArea}`].team_member_discussion_suggestions
    : props.form.content[`${props.identifierArea}`].leader_discussion_suggestions;
});

const currentInsightInput = ref(currentInsight.value); // Editable input
const currentSuggestionsInput = ref(currentSuggestions.value.slice()); // Editable input

// Emit methods
// Emit changes to the parent component
function updateInsight() {
  console.log("update insight:::", currentInsightInput.value)
  emit('updateInsight', props.identifierArea, currentInsightInput.value);
}

function updateSuggestions() {
  console.log("update suggestion:::", currentSuggestionsInput.value)
  emit('updateSuggestions', props.identifierArea, currentSuggestionsInput.value);
}

// Watch for updates from the parent
watch(currentInsight, (newVal) => {
  currentInsightInput.value = newVal;
});

watch(currentSuggestions, (newVal) => {
  currentSuggestionsInput.value = newVal.slice();
});

</script>
