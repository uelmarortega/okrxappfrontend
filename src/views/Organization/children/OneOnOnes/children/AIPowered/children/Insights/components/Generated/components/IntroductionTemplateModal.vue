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
            class="text-base cursor-pointer px-3 py-2 rounded dark:text-black-400 dark:hover:text-white"
            :class="{ 'text-primary bg-blue-50 dark:text-white dark:bg-primary dark:border dark:border-white': view == 'templates' }"
            @click="view = 'templates'"
          >
            <Fa :icon="['fad', 'notes']" />
            Predefined Templates
          </div>
          <div
            class="text-base cursor-pointer px-3 py-2 rounded dark:text-black-400 dark:hover:text-white"
            :class="{ 'text-primary bg-blue-50 dark:text-white dark:bg-primary dark:border dark:border-white': view == 'insights' }"
            @click="view = 'insights'"
          >
            <Fa :icon="['fas', 'sparkles']" />
            Generate with AI
          </div>
        </div>
        
        <div class="pb-5">
          <div class="flex justify-between gap-3 items-stretch" v-if="view == 'templates'">
            <div
              v-for="template in templates"
              :key="template.template_name"
              :class="[
                'p-4 rounded-md w-full text-left transition',
                selectedTemplate?.template_name === template.template_name ? 'bg-primary text-white dark:bg-black-900' : 'bg-blue-100 text-black dark:bg-black-600 dark:text-white'
              ]"
            >
              <div class="font-medium mb-4">{{ template.template_label }}</div>
              <div class="text-base space-y-3 flex-1 text-gray-800 mb-5 h-[360px] dark:text-white" v-html="template.template_description" 
              :class="selectedTemplate?.template_name == template.template_name ? '!text-white' : ''"></div>

              <Button
                @click="selectTemplate(template)"
                :variant="selectedTemplate?.template_name === template.template_name ? 'light' : 'primary'"
                class="mt-3 rounded w-full mt-auto !ring-0"
                :class="{'!text-primary dark:!text-white dark:bg-black-900' : selectedTemplate?.template_name === template.template_name}"
                size="sm"
              >
                {{ selectedTemplate?.template_name === template.template_name ? 'Template Selected' : 'Use this template' }}
              </Button>
            </div>
          </div>

          <div v-else class="text-left">

            <div v-if="!aiInsight">
              <div class="font-medium text-base dark:text-black-400">Generate a custom Introduction with AI</div>

              <div class="flex items-center text-base mt-5 mb-2 gap-1 dark:text-white">
                <Fa :icon="['fal', 'smile']" />
                Tone
              </div>
  
              <div class="flex flex-wrap gap-2">
                <Button
                  v-for="tone in tones"
                  :key="tone.name"
                  :variant="form.tone === tone.name ? 'primary' : 'transparent'"
                  size="sm"
                  class="dark:text-white"
                  @click="form.tone = tone.name"
                >
                  {{ tone.label }}
                </Button>
              </div>
  
              <div class="mt-5">
                <label class="mb-2 block text-base" for="">
                  <Fa :icon="['fas', 'list-ul']" />
                  Key points (optional)
                </label>
                <Textarea
                  v-model="form.key_points"
                  class="mb-1"
                  rows="3"
                  :placeholder="`I want ${userMember?.profile?.first_name} to feel comfortable sharing openly. Highlight her recent wins. Encourage exploring new ideas`"
                />
              </div>
              
            </div>
            <div v-else>
              <div class="font-medium text-base">Generated Introduction Preview</div>

              <div class="flex rounded border border-[#6e3cfd] p-4 bg-[#6e3cfd17] mt-3">
                <div>
                  <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" />
                </div>
                <div>
                  <div class="font-semibold">Generated Template</div>
                  <div class="mb-4">
                    {{ aiGeneratedTemplate }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="flex justify-end pb-5">

          <div v-if="view == 'insights' && !aiInsight">
            <Button @click="generateTone" variant="primary" class="rounded-md" :class="{'opacity-60 cursor-not-allowed': !form.tone}" :disabled="!form.tone">
              <div class="flex items-center">
                Generate
              </div>
            </Button>
          </div>


          <!-- proceed to session -->
          <div class="relative inline-block" v-if="view == 'templates' || (form.tone && aiInsight)">
            <button
              @click="startSession"
              type="button"
              :disabled="!selectedTemplate"
              :class="[
                'px-3 py-2 text-base font-medium text-center inline-flex items-center rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300',
                selectedTemplate
                  ? 'text-white border border-[#4D11F6] bg-[linear-gradient(110deg,#4D11F6,45%,#0f4acb,55%,#4D11F6)] bg-[length:200%_100%] animate-shimmer'
                  : 'text-white border border-[#4D11F6] bg-[#4D11F6] cursor-not-allowed opacity-60'
              ]"
            >
              <span>Proceed to Session</span>
              <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
            </button>
    
            <SessionPopupInfo description="Click the button above to start the session!" v-if="isVisible && selectedTemplate">
              <template #icon>
                <Fa :icon="['fal', 'chevron-up']" class="text-white relative inline-flex h-3 w-3" @click="hidePopover"
                  v-tippy="'Close'" />
              </template>
            </SessionPopupInfo>
          </div>
        </div>




      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch, nextTick } from 'vue';

// types
import type { User } from '@/types/User/User';
import type { Session } from '@/types/Session/Session';

// Define Template interface
interface Template {
  template_name: string;
  template_label: string;
  template_description: string;
}

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { sessionStore } from '@/stores/session/session'

// components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

// relative components
import SessionPopupInfo from '../../SessionPopupInfo.vue';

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

const aiGeneratedTemplate = computed(() => {
  if (aiInsight.value?.content) {
    return JSON.parse(aiInsight.value.content)?.ai_coaching
  }

  return
})

const templates: Template[] = [
  {
    template_name: 'template_a',
    template_label: 'Template A',
    template_description: `
      <p>Hello ${props.userMember?.profile?.first_name},</p>
      <p>I'm glad to have this time together today. As we start our conversation, I want to emphasize that this is a safe space for you to share your thoughts and feelings. Whether you have successes, concerns, or even ideas that you'd like to explore—this time is all about you.</p>
      <p>I value your perspective and want you to feel comfortable expressing yourself openly. Just know that there are no wrong answers here, and whatever we discuss remains confidential. My goal is to support you and help you navigate any challenges you may be facing.</p>
      <p>So, ${props.userMember?.profile?.first_name}, let's dive in! How have things been for you lately? What's on your mind?</p>
    `
  },
  {
    template_name: 'template_b',
    template_label: 'Template B',
    template_description: `
      <p>Hi ${props.userMember?.profile?.first_name},</p>
      <p>I'm really looking forward to our conversation today. I want to start by acknowledging that this is a dedicated space just for you—a place where you can share anything that's been on your mind. It's important to me that you feel comfortable and know that your thoughts and feelings are valued.</p>
      <p>Whether you want to highlight recent achievements, discuss any challenges, or explore new opportunities, I'm here to listen and support you. Remember, this is not just about checking boxes; it's about understanding your journey and how we can move forward together.</p>
      <p>So, ${props.userMember?.profile?.first_name}, what's been happening in your world? What would you like to focus on today?</p>
    `
  },
  {
    template_name: 'template_c',
    template_label: 'Template C',
    template_description: `
      <p>Hello ${props.userMember?.profile?.first_name},</p>
      <p>It's wonderful to see you today! I want to take a moment to emphasize that this meeting is a space just for you to share whatever is on your mind. It's important to me that you feel safe and respected while we talk about both your successes and any challenges you might be facing.</p>
      <p>I appreciate the unique perspective you bring to our team, and I want to make sure you know that your voice matters. This is not just a routine check-in—it's an opportunity for us to connect, collaborate, and problem-solve together.</p>
      <p>So, ${props.userMember?.profile?.first_name}, how are things going for you? What would you like to dive into today?</p>
    `
  }
]
const selectTemplate = (template: Template) => {
  selectedTemplate.value = template
}
const selectedTemplate = ref<Template | {}>({})
const selectedTemplateData = computed(() => props.session.meta?.predefined_template)


const tones = [
  { name: 'friendly', label: 'Friendly' },
  { name: 'supportive', label: 'Supportive' },
  { name: 'professional', label: 'Professional' },
  { name: 'motivational', label: 'Motivational' },
  { name: 'collaborative', label: 'Collaborative' },
  { name: 'reflective', label: 'Reflective' },
  { name: 'appreciative', label: 'Appreciative' },
]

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

function hidePopover() {
  isVisible.value = false;
}

function generateTone() {

}


watch(view, (newValue) => {
  if (newValue) {
    // selectedTemplate.value = {}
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