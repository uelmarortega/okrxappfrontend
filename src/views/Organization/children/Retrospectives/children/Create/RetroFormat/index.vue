<template>
  <Create :form="form" v-if="form.is_using_custom_format" />

  <div v-else>
    <h6 class="font-normal text-gray-900 leading-normal">Retro Format</h6>
    <h6 class="font-normal text-gray-600 leading-normal mb-4">
      Enjoy our ready-to-use retrospective formats.
    </h6>
    <div class="space-y-4">
      <div
        class="flex items-center rounded-md border border-gray-300 cursor-pointer"
        @click="form.is_using_custom_format = true"
      >
        <div>
          <component :is="CustomFormatIcon" class="w-[152px] h-[128px] rounded-l-md"></component>
        </div>
        <div class="pl-4">
          <h6 class="font-semibold text-md text-gray-700 leading-normal">Custom Format</h6>
          <h6 class="text-gray-700 leading-normal mb-4">
            You can build your own retrospective format to fit your team needs.
          </h6>
        </div>
      </div>
      <div
        :class="[isRetroFormatSelected(retroFormat.name) ? 'border-primary shadow-md' : '']"
        class="flex rounded-md border border-gray-300 cursor-pointer transition duration-150"
        v-for="(retroFormat, index) in retroFormats"
        :key="index"
        @click="selectRetroFormat(retroFormat.name)"
      >
        <div class="">
          <component :is="retroFormat.icon" class="w-[128px] h-[128px] rounded-l-md"></component>
        </div>
        <div class="pl-4 pr-3 py-2 flex grow">
          <div class="flex flex-col justify-center grow">
            <div>
              <h6 class="font-semibold text-md text-gray-700 leading-normal">
                {{ retroFormat.name }}
              </h6>
            </div>
            <div class="break-words w-[38rem]">
              <h6 class="text-gray-700 leading-normal mb-4">
                {{ retroFormat.description }}
              </h6>
            </div>
          </div>
          <div>
            <input
              class="rounded-md focus:ring-offset-0"
              type="checkbox"
              :checked="retroFormat.name === props.form.retrospective_format"
              :value="retroFormat.name"
              @change="selectRetroFormat(retroFormat.name)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Create from './components/Create/index.vue'
import CustomFormatIcon from '@/components/atomic-design/atoms/icons/retrospective/CustomFormat.vue'

import { retroFormats } from '@/composables/utils/Retrospective/useRetroFormats'
import { provide } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

function selectRetroFormat(name: string) {
  props.form.retrospective_format = name
}

function isRetroFormatSelected(name: string) {
  return props.form.retrospective_format == name
}

provide('retroFormats', retroFormats)
</script>
