<template>
  <!-- Overview -->
  <div :class="{ 'border-b py-5': route.name === 'one_on_one.ai_powered.insights' }">

    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Introduction
        </div>
      </div>

      <!-- Edit and Action Buttons -->
      <div v-if="oneOnOneUser && hasContent">
        <Button v-if="!isEditing" @click="startEditing" size="xs" color="light" class="rounded-md">
          <Fa :icon="['fal', 'pen']" class="mr-1"></Fa> Edit
        </Button>
        <div v-if="isEditing" class="flex space-x-2">
          <Button @click="cancelEdit" size="xs" color="light" class="rounded-md">Cancel</Button>
          <Button @click="saveEdit" :disabled="!isChanged" size="xs" color="default" class="rounded-md">
            <span class="inline-flex items-center">
              Save
              <Spinner v-if="isSaving" class="ml-1" size="3" />
            </span>
          </Button>
        </div>
      </div>
    </div>

    <!-- Content Display or Edit Mode -->
    <div v-if="isEditing" class="text-base">
      <Textarea rows="2" debounce="500" v-model="form.content" autoResize />
    </div>
    <div v-else-if="hasContent" class="text-base" v-html="generatedTemplateData || selectedTemplateData?.template_description">
    </div>
    <div v-else class="bg-gray-200 p-3 rounded text-center text-gray-500">
      No pre-defined selection or AI-generated introduction available
    </div>

  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { ref, computed, type PropType } from 'vue';
import { Button, Spinner } from 'flowbite-vue';
import { useRoute } from 'vue-router'

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType';
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// types
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { Session } from '@/types/Session/Session';

// stores
import { sessionStore } from '@/stores/session/session';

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
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
});

const route = useRoute()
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
</script>
