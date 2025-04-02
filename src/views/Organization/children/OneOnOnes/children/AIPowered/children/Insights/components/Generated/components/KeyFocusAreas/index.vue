<template>
  <div v-if="focusArea1 && focusArea2" class="exportClass">
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold dark:text-black-400">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" /> Key Focus Areas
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

    <div>
      <div class="gap-3 grid grid-cols-12">
        <div class="relative w-full col-span-8 h-64">
          <Radar :data="chartData" :options="chartOptions" class="h-full w-full" />
        </div>
        <div class="w-full col-span-4">
          <div class="p-6  rounded-lg shadow-md">
            <p class="text-gray-700 mb-4 dark:text-black-400">
              Based on your Key Focus Areas you should discuss
              <Fa :icon="['fa', 'comment-dots']" class="text-primary dark:text-white" />
            </p>

            <div class="mb-6">
              <div class="focus-name inline-block capitalize bg-primary text-white py-2 px-4 rounded-full">
                {{ focusArea1?.area }}
              </div>
              <div v-if="isEditing" class="text-base w-full mt-2">
                <Textarea rows="1" debounce="500" v-model="form.content.focus_area_1.advice" autoResize />
              </div>
              <p class="text-gray-700 text-base italic mt-2 dark:text-black-400" v-else>
                {{ focusArea1?.advice }}
              </p>
            </div>

            <div>
              <div class="focus-name inline-block capitalize bg-primary text-white py-2 px-4 rounded-full">
                {{ focusArea2?.area }}
              </div>
              <div v-if="isEditing" class="text-base w-full mt-2">
                <Textarea rows="1" debounce="500" v-model="form.content.focus_area_2.advice" autoResize />
              </div>
              <p class="text-gray-700 text-base italic mt-2 dark:text-black-400" v-else>
                {{ focusArea2?.advice }}
              </p>

            </div>
          </div>
        </div>
      </div>

      <div class="text-base mt-5 p-3 dark:text-black-400">
        This radar chart highlights your key performance areas from your check in, showing where you're excelling and
        where there's room for improvement.
      </div>
    </div>
  </div>
  <div v-else>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Key Focus Areas
        </div>
      </div>
    </div>
    <Spinner color="purple" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, watch } from 'vue';
import { Button, Spinner } from 'flowbite-vue';
import { Radar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { Session } from '@/types/Session/Session';
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import AiInsightType from '@/enum/modules/ai/AiInsightType';

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight';
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';
import { useThemeStore } from '@/stores/theme/theme';

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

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
  },
})


const isEditing = ref(false);
const isSaving = ref(false);
const form = ref<Form>(
  new Form({
    content: {
      focus_area_1: {
        advice: null,
      },
      focus_area_2: {
        advice: null,
      },
    }
  })
)
const originalContent = ref({
  focus_area_1: {
    advice: null,
  },
  focus_area_2: {
    advice: null,
  }
});


// computed
const focusAreaAiInsight = computed(() => {
  return props.aiInsights.find(i => i.type == AiInsightType.FocusArea)
})
const content = computed(() => focusAreaAiInsight.value?.content ? JSON.parse(focusAreaAiInsight.value?.content) : null)
const focusArea1 = computed(() => {
  return content.value?.focus_area_1
})
const focusArea2 = computed(() => {
  return content.value?.focus_area_2
})

const isChanged = computed(() => {
  return JSON.stringify(form.value.content) !== JSON.stringify(originalContent.value);
});
const isDark = computed(() => useThemeStore().theme === "dark")

const chartData = computed<any>(() => {
  var cData = {
    labels: [
      'Communication',
      'Growth',
      'Motivation',
      'Work'
    ],
    datasets: [
      {
        label: 'Current',
        backgroundColor: 'rgba(45,143,255,0.6)',  // #4D11F6 with 20% opacity
        borderColor: '#4D11F6',                   // #4D11F6 as the border
        pointBackgroundColor: '#4D11F6',          // Same color for point background
        pointBorderColor: '#fff',                 // White for point border
        pointHoverBackgroundColor: '#fff',        // White for hover background
        pointHoverBorderColor: '#4D11F6',         // Base color for hover border
        data: [content.value?.communication, content.value?.growth, content.value?.motivation, content.value?.work]
      },
      // add the previous meeting here and supply the data
    ]
  }

  return cData
})
const chartOptions = computed<any>(() => ({
  maintainAspectRatio: false,
  animation: true,
  responsive: true,
  chartArea: {
    backgroundColor: '#f3f7fa',
  },
  layout: {
    padding: {
      top: 0,
    },
  },
  plugins: {
    legend: {
      position: 'top',
      align: 'end',
      labels: {
        usePointStyle: true,
        color: isDark.value ? '#ffffff' : '#666666',
        font: {
          size: 12,
        },
        padding: 20,
        boxWidth: 12,
      },
    },
    tooltip: {
      callbacks: {
        label: function (tooltipItem: any) {
          const dataIndex = tooltipItem.dataIndex;
          const value = tooltipItem.raw;
          const labels = ['Communication', 'Growth', 'Motivation', 'Work'];
          return ` ${labels[dataIndex]}: ${value}`;
        },
      },
    },
  },

  scales: {
    r: {
      suggestedMax: 100,
      ticks: {
        font: {
          size: 13, // Adjust font size for radar chart ticks
        },
        beginAtZero: true,
        min: 0,
        stepSize: 50,
      },
      pointLabels: {
        font: {
          size: 14,
          weight: 'semibold',
        },
        color: isDark.value ? '#ffffff' : '#666666',
      },
    },
  },
}));


function startEditing() {

  if (focusAreaAiInsight.value) {
    const parsedContent = JSON.parse(focusAreaAiInsight.value.content);

    form.value.content.focus_area_1.advice = parsedContent.focus_area_1.advice;
    form.value.content.focus_area_2.advice = parsedContent.focus_area_2.advice;

    // deep copy to ensure it reflects the original state - FOR REF. only for nested contents
    originalContent.value = JSON.parse(JSON.stringify(form.value.content));
  }
  isEditing.value = true;
}

function cancelEdit() {
  // Revert changes
  form.value.content = { ...originalContent.value };
  isEditing.value = false;
}

function saveEdit() {

  if (focusAreaAiInsight.value) {
    isSaving.value = true

    const updatedData = {
      ...content.value, //getting the original data
      focus_area_1: {
        ...focusArea1?.value,
        advice: form.value.content.focus_area_1.advice
      },
      focus_area_2: {
        ...focusArea2?.value,
        advice: form.value.content.focus_area_2.advice
      }
    };

    const contentString = JSON.stringify(updatedData)
    //re-init form due to stringify
    const concatenation = ref<Form>(
      new Form({
        content: contentString
      })
    )

    aiInsightStore().patch(focusAreaAiInsight.value.ai_insight_id, concatenation.value)
      .then(() => {
        originalContent.value = { ...form.value.content };

        setTimeout(() => {
          isEditing.value = false;
          isSaving.value = false
        }, 500);
      });
  }
}
function regenerate() {
  if (!focusArea1.value || !focusArea2.value) {
    aiInsightStore().regenerateFocusAreaAiInsights(focusAreaAiInsight.value?.ai_insight_id || 0)
      .then(() => {
        // retry if failed
        regenerate()
      })
  }
}

onMounted(() => {
  regenerate()
})

watch(
  () => oneOnOneStore().isExportPdfDownloaded,
  (val) => {
    const elements = document.querySelectorAll<HTMLElement>('.exportClass');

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
.customClassForExport {
  .focus-name {
    padding-top: 0 !important;
    padding-bottom: 1rem !important;
  }
}
</style>
