<template>
  <!-- Overview -->
  <div :class="{ 'py-5': route.name === 'one_on_one.ai_powered.insights' }">

    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold dark:text-black-400">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" /> Coaching Log Overview
        </div>
      </div>

      <!-- Edit and Action Buttons -->
      <div v-if="oneOnOneUser && hasData">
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


    <!-- Render Key Insights based on User Role -->
    <ol class="list-disc mt-1 mb-5 text-base dark:text-black-400" v-if="hasData">
      <!-- Display 'Strengths' and 'Opportunities' for Members -->
      <div class="mb-3 dark:text-black-400" v-for="sectionKey in ['challenges', 'coach_feedback_and_strategies', 'recommended_next_steps']"
        :key="sectionKey">
        <div class="font-bold dark:text-black-400">{{ capitalize(sectionKey) }}:</div>
        <ol class="list-disc pl-10 dark:text-black-400" v-if="!isEditing">
          <li v-for="(item, index) in coachingLogInsight[sectionKey]" :key="index" class="text-base">
            {{ item }}
          </li>
        </ol>
        <ol class="list-disc pl-10 dark:text-black-400" v-else>
          <li v-for="(topic, index) in form.content[sectionKey]" :key="index" class="text-base">
            <Textarea :key="index" v-model="form.content[sectionKey][index]" rows="1" class="mt-1" />
          </li>
        </ol>
      </div>
    </ol>

    <div v-else class="bg-gray-200 p-3 rounded text-center text-gray-500 dark:bg-black-800 dark:text-black-400">
      No Coaching Log Overview Available
    </div>

  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { ref, computed, type PropType, onMounted, type Ref, onActivated } from 'vue'
import { Button, Spinner } from 'flowbite-vue';
import { useRoute } from 'vue-router'
import { format } from 'date-fns'

// enums
import Model from '@/enum/modules/Model'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { Session } from '@/types/Session/Session'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight';
import { sessionStore } from '@/stores/session/session'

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
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>
  }
});

const route = useRoute()

// specific selection for coaching log based from prevSession eagerload
const aiInsight = computed(() => prevSession.value?.coaching_log?.ai_insights[0])

const form = ref<Form>(
  new Form({
    content: {
      challenges: [],
      coach_feedback_and_strategies: [],
      recommended_next_steps: [],
    }
  })
)

const originalContent = ref({
  challenges: [],
  coach_feedback_and_strategies: [],
  recommended_next_steps: [],
});


const isEditing = ref(false);
const isSaving = ref(false);

const isChanged = computed(() => {
  return JSON.stringify(form.value.content) !== JSON.stringify(originalContent.value);
});

const coachingLogInsight = computed(() => {
  // Check if aiInsight.value and its content exist, else return an empty object
  const content = aiInsight.value?.content;
  if (!content) {
    return {}; // Return an empty object if no record exists
  }
  try {
    return JSON.parse(content); // Parse content if it exists
  } catch (e) {
    console.error('Error parsing content:', e);
    return {}; // Return an empty object if parsing fails
  }
});

const hasData = computed(() => {
  const data = coachingLogInsight.value;
  return data && (Array.isArray(data) ? data.length > 0 : typeof data === 'object' ? Object.keys(data).length > 0 : false);
});


function capitalize(str: string) {
  return str
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function startEditing() {
  if (aiInsight.value) {
    const content = JSON.parse(aiInsight.value?.content || '') || {};
    form.value.content = { ...content };  // Deep copy to form for editing
    originalContent.value = JSON.parse(JSON.stringify(content)); // Store original for cancel/revert
  }
  isEditing.value = true;
}

function cancelEdit() {
  form.value.content = JSON.parse(aiInsight.value?.content || '{}');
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
        fetchSession() // refetch after update as insight is based from eagerload

        setTimeout(() => {
          isEditing.value = false;
          isSaving.value = false
        }, 500);
      });
  }
}


const currentDate = ref(format(new Date(), 'y-LL-dd'))
const prevSession: Ref<Session> = ref({} as Session)
const isFetchingSession = ref(true)
let abortController: AbortController

function fetchSession() {
  isFetchingSession.value = true
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()
  sessionStore()
    .get({
      params: {
        sessionable_id: props.oneOnOne?.one_on_one_id,
        sessionable_type: Model.OneOnOne,
        previous: 'completed',
        not_paginated: true,
        eager_loads: ["coachingLog.aiInsights", "attendances"]
      },
      abort_controller: abortController
    }).then((data) => {
      prevSession.value = data.data[0]

      if (prevSession.value.session_date) {
        currentDate.value = format(new Date(prevSession.value.session_date), 'y-LL-dd')
      }
    })
    .finally(() => {
      isFetchingSession.value = false
    })
}

onMounted(async () => {
  await fetchSession()
})

onActivated(() => {
  fetchSession()
})


</script>
