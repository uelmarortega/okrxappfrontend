<template>
  <Create :form="form" v-if="form.is_using_custom_format" />

  <div v-else>
    <h6 v-if="!hideHeader" class="font-normal text-gray-900 leading-normal dark:text-white">Retro Format</h6>
    <h6 v-if="!hideHeader" class="font-normal text-gray-600 leading-normal mb-4 dark:text-black-400">
      Enjoy our ready-to-use retrospective formats.
    </h6>
    <div class="space-y-4">
      <div
        v-if="!disableCustomFormat"
        class="flex items-center rounded-md border border-gray-300 cursor-pointer dark:border-gray-600"
        @click="form.is_using_custom_format = true"
      >
        <div>
          <img
            alt="Select Custom Retro Format icon"
            src="/images/retrospective/custom.svg"
            class="w-[152px] h-[128px] rounded-l-md"
          />
        </div>
        <div class="pl-4">
          <h6 class="font-semibold text-md text-gray-700 leading-normal dark:text-black-400">Custom Format</h6>
          <h6 class="text-gray-700 leading-normal mb-4 dark:text-black-400/80">
            You can build your own retrospective format to fit your team needs.
          </h6>
        </div>
      </div>
      <div class="space-y-4" v-if="form.templates.length">
        <div
          :class="[isRetroFormatSelected(retroFormat.name) ? 'border-primary dark:border-blue-300 shadow-md' : '']"
          class="flex rounded-md border border-gray-300 cursor-pointer transition duration-150 dark:border-gray-600"
          v-for="(retroFormat, index) in form.templates"
          :key="index"
          @click="selectRetroFormat(retroFormat.name)"
        >
          <div class="">
            <img
              :alt="retroFormat.description"
              :src="`${retroFormat.img}`"
              class="w-[128px] h-[128px] rounded-l-md"
            />
          </div>
          <div class="pl-4 pr-3 py-2 flex grow">
            <div class="flex flex-col justify-center grow">
              <div>
                <h6 class="font-semibold text-md text-gray-700 leading-normal dark:text-black-400">
                  {{ retroFormat.name }}
                </h6>
              </div>
              <div class="break-words w-[38rem]">
                <h6 class="text-gray-700 leading-normal mb-4 dark:text-black-400/80">
                  {{ retroFormat.description }}
                </h6>
              </div>
            </div>
            <div>
              <input
                class="rounded-md focus:ring-offset-0 dark:bg-black-600"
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
  </div>
</template>

<script setup lang="ts">
//components
import Create from './components/Create/index.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  hideHeader: {
    type: Boolean,
  },
  disableCustomFormat: {
    type: Boolean
  },
})

function selectRetroFormat(name: string) {
  props.form.retrospective_format = name
}

function isRetroFormatSelected(name: string) {
  return props.form.retrospective_format == name
}
</script>
