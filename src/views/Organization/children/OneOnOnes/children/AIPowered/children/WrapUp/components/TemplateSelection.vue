<template>
  <div>
    <div class="p-4">
      <div class="pb-5">
        <div class="flex items-center text-md mb-2">
          <div class="flex items-center mr-auto">
            <Fa :icon="['fas', 'sparkles']" class="text-primary mr-3" />
            Choose Your Post-Meeting Report Template
          </div>
        </div>
        <div class="text-base">
          Select the type of report that best fits your needs: a <span class="font-semibold">Standard/Regular
            Report</span> for routine insights or
          an
          <span class="font-semibold">Urgent Report</span> for immediate action.
        </div>
      </div>

      <div class="flex flex-col items-center" v-for="(template, index) in templates" :key="template.type">
        <div class="relative w-full max-w-md p-4 mb-4 rounded-lg border cursor-pointer hover:bg-blue-50 hover:shadow-md"
          :class="{ 'bg-blue-50 shadow-md': selectedTemplate === template.type }" @click="selectTemplate(template)">
          <div v-if="selectedTemplate === template.type" class="absolute top-2 left-2">
            <Fa :icon="['fas', 'check-circle']" class="text-success checked-mark text-md" v-tippy="'Saved layout'" />
          </div>
          <div class="absolute top-2 right-3 border-none focus:outline-none" @click.stop="template.previewFunction">
            <Fa :icon="['fas', 'eye']" class="text-primary focus:outline-none" v-tippy="'Preview Template'" />
          </div>
          <div class="flex flex-col items-center text-center">
            <h3 class="text-lg font-semibold">{{ template.title }}</h3>
            <p class="text-base mt-2">{{ template.description }}</p>
          </div>
        </div>

        <!-- Show the "OR" divider only between the items, not after the last one -->
        <div v-if="index < templates.length - 1" class="flex items-center w-full max-w-md my-4 pb-3">
          <div class="flex-grow border-t border-gray-300"></div>
          <span class="mx-2 text-base">OR</span>
          <div class="flex-grow border-t border-gray-300"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const selectedTemplate = ref('standard')

interface TemplateType {
  type: string,
  title: string,
  description: string,
}


function selectTemplate(templateType: TemplateType) {
  selectedTemplate.value = templateType.type
}

function previewStandard() {
  console.log("Standard Template preview")
}

function previewUrgent() {
  console.log("Urgent Template preview")
}

// Array of template options
const templates = [
  {
    type: 'standard',
    title: 'Standard/Regular Report',
    description: 'Routine performance and morale summary, highlighting key meeting insights and action items.',
    previewFunction: previewStandard,
  },
  {
    type: 'urgent',
    title: 'Urgent Report',
    description: 'Addresses critical issues needing immediate attention, focusing on quick resolution.',
    previewFunction: previewUrgent,
  },
]
</script>
