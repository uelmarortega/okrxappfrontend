<template>
  <div>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Motivation & Encouragement
        </div>
      </div>

      <!-- Edit and Action Buttons -->
      <div v-if="oneOnOneUser">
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
    <div class="mt-1">
      <div v-if="isEditing" class="text-base">
        <Textarea rows="2" debounce="500" v-model="form.content[singleData]" autoResize />
      </div>

      <div v-else
        class="text-base whitespace-pre-wrap text-white dynamic-background bg-gradient-to-r from-blue-400 to-blue-700 rounded-md p-4"
        @mousemove="handleMouseMove" @mouseleave="resetBackground">

        <div class="flex justify-center mx-auto lottie-animation-center">
          <LottieAnimation class="mb-10 !w-[300px]" path="/json/ai_powered/recognition.json" :loop="true"
            :autoplay="true" />
        </div>

        <div class="flex">
          <LottieAnimation class="!w-[300px] lottie-animation-left hidden" path="/json/ai_powered/recognition.json"
            :loop="true" :autoplay="true" />
          <div class="px-4 pb-2">{{ motivationAndEncouragement }}</div>
        </div>
      </div>
    </div>
  </div>


</template>

<script lang="ts" setup>
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { Button, Spinner } from 'flowbite-vue';

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType'

// types
import type { AiInsight } from '@/types/AI/AiInsight'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// store
import { aiInsightStore } from '@/stores/ai/ai_insight';

// components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';
import LottieAnimation from '@/components/atomic-design/atoms/LottieAnimation.vue'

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

const isEditing = ref(false);
const isSaving = ref(false);
const form = ref<Form>(
  new Form({
    content: {
      encouragement_and_motivation: {},
    }
  })
)

const originalContent = ref({
  encouragement_and_motivation: {},
});

// Role-based display
const singleData = computed(() => 'encouragement_and_motivation');

// Computed properties
const aiInsight = computed(() =>
  props.aiInsights.find((i) => i.type == AiInsightType.MotivationAndEncouragement)
)
const motivationAndEncouragement = computed(() => {
  const content = JSON.parse(aiInsight.value?.content || '') || {};
  return content[singleData.value] || {};
})

const isChanged = computed(() => {
  return JSON.stringify(form.value.content) !== JSON.stringify(originalContent.value);
});

function startEditing() {
  if (aiInsight.value) {
    const content = JSON.parse(aiInsight.value?.content || '') || {};
    form.value.content = { ...content };  // Deep copy to form for editing
    originalContent.value = JSON.parse(JSON.stringify(content)); // Store original for cancel/revert
  }
  isEditing.value = true;
}

function cancelEdit() {
  form.value.content = JSON.parse(JSON.stringify(originalContent.value)); // Revert to original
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

// Mouse hover functions for dynamic background
function handleMouseMove(event: MouseEvent) {
  const { offsetX, offsetY, target } = event;
  const targetElement = target as HTMLElement;
  const width = targetElement.offsetWidth;
  const height = targetElement.offsetHeight;

  const xPercent = (offsetX / width) * 100;
  const yPercent = (offsetY / height) * 100;

  targetElement.style.backgroundPosition = `${xPercent}% ${yPercent}%`;
  targetElement.style.backgroundSize = '200% 200%'; // Enlarges the background for the hover effect
}

function resetBackground(event: MouseEvent) {
  const targetElement = event.target as HTMLElement;
  targetElement.style.backgroundPosition = 'center';
  targetElement.style.backgroundSize = '100% 100%'; // Resets the background size
}
</script>


<style lang="scss" scoped>
.dynamic-background {
  background-position: center;
  background-size: 100% 100%;
  transition: background-position 0.3s ease, background-size 0.3s ease;
}
</style>
