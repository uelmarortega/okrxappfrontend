<template>
  <div>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold dark:text-black-400">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" /> Emotional Reflection
        </div>
      </div>

      <!-- Edit and Action Buttons -->
      <div v-if="oneOnOneUser">
        <Button v-if="!isEditing" @click="startEditing" size="xs" color="light" class="rounded-md dark:!bg-black-600 dark:focus:ring-0">
          <Fa :icon="['fal', 'pen']" class="mr-1"></Fa> Edit
        </Button>
        <div v-if="isEditing" class="flex space-x-2">
          <Button @click="cancelEdit" size="xs" color="light" class="rounded-md dark:!bg-black-600 dark:focus:ring-0">Cancel</Button>
          <Button @click="saveEdit" :disabled="!isChanged" size="xs" color="default" class="rounded-md dark:border dark:!border-gray-600"> <span
              class="inline-flex items-center">
              Save
              <Spinner color="purple" v-if="isSaving" class="ml-1" size="3" />
            </span></Button>
        </div>
      </div>
    </div>

    <div class="text-base">
      <div class="flex gap-4">
        <div class="dynamic-background bg-gradient-to-r from-yellow-300 to-orange-500 rounded-md p-4 w-1/2"
          @mousemove="handleMouseMove" @mouseleave="resetBackground">
          <span class="bg-[#f0f0f0] text-yellow-300 text-sm font-semibold rounded px-2 py-1 mb-3">
            Release Word
          </span>
          <h2 class="text-xl font-semibold my-3 text-white">{{ session.meta?.release_word }}</h2>
          <div class="flex text-base text-white space-x-2">
            <span class="text-white text-md">
              <Fa :icon="['fal', 'lightbulb-on']" class="animate-pulse" />
            </span>

            <div v-if="isEditing" class="text-base w-full">
              <Textarea rows="1" debounce="500" v-model="form.content.release_word" autoResize />
            </div>
            <p v-else class="text-base">
              {{ releaseWordReflection }}
            </p>
          </div>
        </div>

        <div class="dynamic-background bg-gradient-to-r from-blue-400 to-blue-700 rounded-md p-4 w-1/2"
          @mousemove="handleMouseMove" @mouseleave="resetBackground">
          <span class="bg-[#f0f0f0] text-indigo-400 text-sm font-semibold rounded px-2 py-1 mb-3">
            Power Word
          </span>
          <h2 class="text-xl font-semibold my-3 text-white">{{ session.meta?.power_word }}</h2>
          <div class="flex text-base text-white space-x-2">
            <span class="text-white text-md">
              <Fa :icon="['fal', 'lightbulb-on']" class="animate-pulse" />
            </span>

            <div v-if="isEditing" class="text-base w-full">
              <Textarea rows="1" debounce="500" v-model="form.content.power_word" autoResize />
            </div>
            <p v-else class="text-base">
              {{ powerWordReflection }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
// npm dependencies
import { ref, computed, type PropType, watch } from 'vue';
import { Button, Spinner } from 'flowbite-vue';

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType';
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// types
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { Session } from '@/types/Session/Session';

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight';
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';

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
      release_word: null,
      power_word: null,
    }
  })
)
const originalContent = ref({
  release_word: null,
  power_word: null
});

// computed
const aiInsight = computed(() => {
  if (props.oneOnOneUser?.role == OneOnOneUserRole.Member) {
    return props.aiInsights.find(i => i.type == AiInsightType.MemberEmotionalReflection)
  } else {
    return props.aiInsights.find(i => i.type == AiInsightType.LeaderEmotionalReflection)
  }
})

const releaseWordReflection = computed(() => {
  if (aiInsight.value?.content) {
    return JSON.parse(aiInsight.value.content).release_word;
  }
  return '';
});

const powerWordReflection = computed(() => {
  if (aiInsight.value?.content) {
    return JSON.parse(aiInsight.value.content).power_word;
  }
  return '';
});
const isChanged = computed(() => {
  return JSON.stringify(form.value.content) !== JSON.stringify(originalContent.value);
});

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

function startEditing() {
  if (aiInsight.value) {
    const parsedContent = JSON.parse(aiInsight.value.content);
    form.value.content.release_word = parsedContent.release_word;
    form.value.content.power_word = parsedContent.power_word;
    originalContent.value = { ...form.value.content };
  }
  isEditing.value = true;
}

function cancelEdit() {
  // Revert to original content
  form.value.content = { ...originalContent.value };
  isEditing.value = false;
}

function saveEdit() {
  if (aiInsight.value) {
    isSaving.value = true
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


watch(
  () => oneOnOneStore().isExportPdfDownloaded,
  (val) => {
    const elements = document.querySelectorAll<HTMLElement>('.dynamic-background');

    // Use forEach to iterate over the NodeList
    elements.forEach((element) => {
      if (val) {
        element.classList.add('customClassForExport'); // Add the class if val is true
      } else {
        element.classList.remove('customClassForExport'); // Remove the class if val is false
      }
    });
  }
);
</script>

<style lang="scss" scoped>
.dynamic-background {
  background-position: center;
  background-size: 100% 100%;
  transition: background-position 0.3s ease, background-size 0.3s ease;
}

.customClassForExport {
  span {
    padding-top: 0 !important;
    padding-bottom: 1rem !important;
  }
}
</style>
