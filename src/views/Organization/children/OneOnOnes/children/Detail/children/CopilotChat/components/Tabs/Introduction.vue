<template>
  <div class="flex items-center justify-between">
    <h2 class="text-xl font-bold text-primary">Introduction</h2>
    <div class="flex space-x-2">
      <button class="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors"
        v-if="oneOnOneUser && hasContent && selectedTemplateData && aiInsight" @click="switchView"
        v-tippy="'Switch to ' + (viewTemplate == 'insights' ? 'Predefined Template' : 'AI Generated')">
        <Fa class="w-4 h-4" :icon="['fal', 'rotate']" />
      </button>
      <button class="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors"
        v-if="oneOnOneUser && hasContent && viewTemplate === 'insights' && aiInsight" @click="startEditing"
        v-tippy="'Edit Introduction'">
        <Fa class="w-4 h-4" :icon="['fal', 'pen-to-square']" />
      </button>
      <button class="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors" v-if="isEditing" @click="cancelEdit"
        v-tippy="'Cancel Edit'">
        <Fa class="w-4 h-4" :icon="['fal', 'xmark']" />
      </button>
      <button class="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors" v-if="isEditing" @click="saveEdit"
        :disabled="!isChanged" v-tippy="'Save Changes'">
        <Fa class="w-4 h-4" :icon="['fal', 'check']" />
      </button>
    </div>
  </div>

  <!-- Content Display or Edit Mode -->
  <div v-if="isEditing" class="px-2 py-3 rounded-lg text-gray-700 leading-relaxed bg-white dark:bg-black-700 dark:text-white">
    <Textarea rows="6" debounce="500" v-model="form.content" autoResize class="w-full" />
  </div>
  <div v-else-if="hasContent" class="px-2 py-3 rounded-lg text-gray-700 leading-relaxed bg-white dark:bg-black-700 dark:text-white"
    v-html="templateHTMLData">
  </div>
  <div v-else class="px-2 py-3 rounded-lg text-gray-700 leading-relaxed bg-white dark:bg-black-700 dark:text-white">
    No pre-defined selection or AI-generated introduction available
  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { ref, computed, type PropType } from 'vue';
// import { useRoute } from 'vue-router' // Not used in this context

// types
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { Session } from '@/types/Session/Session';

// stores
import { sessionStore } from '@/stores/session/session';

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';

// lib
import Form from '@/lib/Form';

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
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
});

// const route = useRoute() // Not used in this context
const isEditing = ref(false);
const isSaving = ref(false);
const form = ref<Form>(
  new Form({
    content: null
  })
)
const formMeta = ref<Form>(
  new Form({
    meta: null
  })
)

const viewTemplate = ref('insights')

const originalContent = ref('');

const selectedTemplateData = computed(() => props.session.meta?.predefined_template)
const generatedTemplateData = computed(() => props.session.meta?.generated_template)
const aiInsight = computed(() => props.session.meta?.generated_template);
const hasContent = computed(() => generatedTemplateData.value || selectedTemplateData.value?.template_description);
const isChanged = computed(() => form.value.content !== originalContent.value);

function startEditing() {
  if (aiInsight.value) {
    // Make sure to load the data when editing starts
    form.value.content = aiInsight.value;
    originalContent.value = aiInsight.value;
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

    formMeta.value.meta = {
      ...props.session.meta,
      generated_template: form.value.content
    }

    sessionStore().patch(props.session.session_id, formMeta.value, null, true)
      .then(() => {
        originalContent.value = form.value.content;

        setTimeout(() => {
          isEditing.value = false;
          isSaving.value = false
        }, 500);
      });
  }
}

const templateHTMLData = computed(() => {
  if (aiInsight.value && selectedTemplateData.value) {
    // Both exist - respect the toggle view
    return viewTemplate.value === 'insights' ? aiInsight.value : selectedTemplateData.value?.template_description
  } else if (selectedTemplateData.value) {
    // Only selectedTemplateData exists
    return selectedTemplateData.value?.template_description
  } else {
    // Only aiInsight exists or neither exists
    return aiInsight.value
  }
})

function switchView() {
  viewTemplate.value = viewTemplate.value === 'predefined' ? 'insights' : 'predefined'
}

</script>