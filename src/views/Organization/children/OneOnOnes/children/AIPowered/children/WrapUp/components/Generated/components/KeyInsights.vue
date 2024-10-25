<template>
  <!-- Overview -->
  <div>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Topics Discussed
        </div>
      </div>

      <div class="text-base" v-if="oneOnOneUser?.role == OneOnOneUserRole.Member">
        <div class="mb-3">
          Strengths:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.strengths" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
        <div>
          Opportunities:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.opportunities" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
      <div v-else class="text-base">
        <div class="mb-3">
          Performance:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.performance" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
        <div class="mb-3">
          Morale:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.morale" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
        <div class="mb-3">
          OKRx Scoreboard Insights:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.okrx_scoreboard_insights" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
        <div class="mb-3">
          Additional Information:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.morale" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>


    <!-- Render Key Insights based on User Role -->
    <ol v-if="oneOnOneUser?.role == OneOnOneUserRole.Member" class="list-disc mt-1 mb-5">
      <!-- Display 'Strengths' and 'Opportunities' for Members -->
      <div class="mb-3" v-for="sectionKey in ['strengths', 'opportunities']" :key="sectionKey">
        <div class="font-bold">{{ capitalize(sectionKey) }}:</div>
        <ol class="list-disc pl-10" v-if="!isEditing">
          <li v-for="(item, index) in keyInsight[sectionKey]" :key="index">
            {{ item }}
          </li>
        </ol>
        <ol class="list-disc pl-10" v-else>
          <li v-for="(topic, index) in form.content[sectionKey]" :key="index">
            <Textarea :key="index" v-model="form.content[sectionKey][index]" rows="1" class="mt-1" />
          </li>
        </ol>
      </div>
    </ol>

    <ol v-else class="list-disc mt-1 mb-5">
      <!-- Display 'Performance', 'Morale', and 'Additional Information' for non-members -->
      <div class="mb-3" v-for="sectionKey in ['performance', 'morale', 'additional_information']" :key="sectionKey">
        <div class="font-bold">{{ capitalize(sectionKey) }}:</div>
        <ol class="list-disc pl-10" v-if="!isEditing">
          <li v-for="(item, index) in keyInsight[sectionKey]" :key="index">
            {{ item }}
          </li>
        </ol>
        <ol class="list-disc pl-10" v-else>
          <li v-for="(topic, index) in form.content[sectionKey]" :key="index">
            <Textarea :key="index" v-model="form.content[sectionKey][index]" rows="1" class="mt-1" />
          </li>
        </ol>
      </div>
    </ol>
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
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// store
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
})


// editable form with initial data
const aiInsight = computed(() => props.aiInsights.find((i) => i.type == AiInsightType.KeyInsights))

const form = ref<Form>(
  new Form({
    content: {
      strengths: [],
      opportunities: [],
      performance: [],
      morale: [],
      okrx_scoreboards_insights: [],
      additional_information: []
    }
  })
)

const originalContent = ref({
  strengths: [],
  opportunities: [],
  performance: [],
  morale: [],
  okrx_scoreboards_insights: [],
  additional_information: []
});


const isEditing = ref(false);
const isSaving = ref(false);

const isChanged = computed(() => {
  return JSON.stringify(form.value.content) !== JSON.stringify(originalContent.value);
});

const keyInsight = computed(() => {
  return JSON.parse(aiInsight.value?.content || '')
})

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

        setTimeout(() => {
          isEditing.value = false;
          isSaving.value = false
        }, 500);
      });
  }
}
</script>