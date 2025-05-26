<template>
  <Modal ref="modal">
    <div class="w-[65rem] bg-white rounded text-center dark:bg-black-700">
      <div class="w-full px-5">
        <div class="flex items-center pt-5">
          <div class="text-left">
            <h1 class="font-semibold text-md dark:text-white">Set the Tone for your 1:1</h1>
          </div>
          <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400 dark:hover:text-white" @click="hide" />
        </div>
        <div class="text-base dark:text-black-400 text-left pb-5">Choose how you'd like to start your 1:1 with {{ userMember?.profile?.first_name }}</div>
  
        <div class="flex border p-1 dark:border-gray-600 mb-5">
          <div
            class="text-base cursor-pointer px-3 py-2 rounded dark:text-black-400 dark:hover:text-white hover:text-primary"
            :class="{ 'text-primary bg-blue-50 dark:text-white dark:bg-primary dark:border dark:border-white': view == 'templates' }"
            @click="view = 'templates'"
          >
            <Fa :icon="['fad', 'notes']" />
            Predefined Templates
          </div>
          <div
            class="text-base cursor-pointer px-3 py-2 rounded dark:text-black-400 dark:hover:text-white hover:text-primary"
            :class="{ 'text-primary bg-blue-50 dark:text-white dark:bg-primary dark:border dark:border-white': view == 'insights' }"
            @click="view = 'insights'"
          >
            <Fa :icon="['fas', 'sparkles']" />
            Generate with AI
          </div>
        </div>
        
        <div class="pb-5">
          <PredefinedTemplates 
            v-if="view === 'templates'" 
            :userMember="userMember" 
            :selectedTemplate="selectedTemplate" 
            @select-template="selectTemplate" 
          />
          
          <GenerateWithAI 
            v-else 
            :userMember="userMember" 
            :aiInsight="aiInsight" 
            :form="form"
            @generate-tone="generateTone" 
          />
        </div>
        
        <div class="flex justify-end pb-5">
          <GenerateButton 
            v-if="view === 'insights' && !aiInsight" 
            :form="form" 
            @generate="generateTone" 
          />

          <ProceedButton 
            v-if="view === 'templates' || (form.tone && aiInsight)" 
            :selectedTemplate="selectedTemplate" 
            :isVisible="isVisible" 
            @start-session="startSession" 
            @hide-popover="hidePopover" 
          />
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch, nextTick } from 'vue';

// Define Template interface directly here
export interface Template {
  template_name: string;
  template_label: string;
  template_description: string;
}

// types
import type { User } from '@/types/User/User';
import type { Session } from '@/types/Session/Session';

// lib
import Form from '@/lib/Form'

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { sessionStore } from '@/stores/session/session'

// components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

// sub components
import PredefinedTemplates from './components/PredefinedTemplates.vue'
import GenerateWithAI from './components/GenerateWithAI.vue'
import ProceedButton from './components/ProceedButton.vue'
import GenerateButton from './components/GenerateButton.vue'
import { openAiStore } from '@/stores/open_ai/open_ai';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  userMember: {
    type: Object as PropType<User>,
    required: true
  },
})

// refs
const emits = defineEmits(['startSession'])
let abortController: AbortController
const view = ref('templates')
const modal = ref<typeof Modal | null>(null)
const isVisible = ref(true)

const formMeta = ref<Form>(
  new Form({
    meta: null,
  })
)

const form = ref<Form>(
  new Form({
    key_points: null,
    tone: ''
  })
)

const aiInsight = computed(() =>
  aiInsightStore().entries.find(
    (i) =>
      i.ai_insightable_id == props.session.session_id &&
      i.ai_insightable_type == 'session' &&
      i.type == AiInsightType.CustomIntroductionTemplateSuggestion 
  )
)

const selectedTemplate = ref<Template | null>(null)
const selectedTemplateData = computed(() => props.session.meta?.predefined_template)

//functions
function show() {
  isVisible.value = true;
  if (modal.value) {
    modal.value.show()
  }
}

function hide() {
  modal.value?.hide()
}

async function startSession() {
  if (view.value == 'templates' && selectedTemplate.value) {
    if (abortController) {
      abortController.abort()
    }

    abortController = new AbortController()

    formMeta.value.meta = {
      ...props.session.meta,
      predefined_template: selectedTemplate.value
    }

    await sessionStore().patch(props.session.session_id, formMeta.value, abortController, true)

    nextTick(() => {
      emits('startSession')
    })
    return true
  }
  return false
}

function selectTemplate(template: Template) {
  selectedTemplate.value = template
}

function hidePopover() {
  isVisible.value = false;
}

function generateTone() {
  let prompt = `using the non-violent communication principle, generate a intro warmer for a team member for a 1:1 session with a ${form.value.tone} tone. 
  the name of the team member is sally. You will only return MARKDOWN formatted responses and do not return in HTML formatted response. 
  direct the message into the hello ${props.userMember?.profile?.first_name} part.
  the message should be 100 words or less.
  the message should be in the following format:
  # Hello ${props.userMember?.profile?.first_name}
  {message}
  `

  openAiStore().generateCompletion(prompt)
    .then((response: any) => {
      console.log("log response", response)
    })
    .catch((error: any) => {
      console.error(error)
    })
}

watch(view, (newValue) => {
  if (newValue) {
    form.value.tone = ''
  }
});

watch(
  () => selectedTemplateData.value,
  () => {
    selectedTemplate.value = selectedTemplateData.value
  },
  { immediate: true }
)

defineExpose({
  show,
  hide
})
</script> 