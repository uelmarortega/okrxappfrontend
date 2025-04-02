<template>
  <div class="border-b p-3 text-lg dark:border-b-gray-600 dark:text-white">
    <span> Select Rating Scales </span>
  </div>
  <div class="relative grow">
    <PerfectScrollbar class="!absolute w-full h-full">
      <div class="p-4">
        <div class="mb-3">
          <div class="mb-3">
            <div class="text-gray-800 dark:text-white">Nominal</div>
            <div class="text-sm text-gray-500 dark:text-black-400">
              You are asking a question that will generate nominal data.
            </div>
          </div>

          <Draggable
            hideHandle
            orientation="horizontal"
            handle=".cursor-grab"
            class="relative min-h-[50px]"
            :list="nominalScales"
            :group="{ name: 'form_fields', pull: 'clone', put: false }"
            :sort="false"
            handleButtonTop="5px"
            identifier-field="type"
          >
            <template v-slot:body="{ item }">
              <FormField :formField="item" class="mr-2 cursor-grab active:cursor-grabbing dark:!bg-black-600 dark:!border dark:!border-gray-600" />
            </template>
          </Draggable>
        </div>

        <div class="mb-3">
          <div class="mb-3">
            <div class="text-gray-800 dark:text-white">Binary</div>
            <div class="text-sm text-gray-500 dark:text-black-400">
              Binary data is always an either or answer, with the most common example being yes or
              no.
            </div>
          </div>

          <Draggable
            hideHandle
            orientation="horizontal"
            handle=".cursor-grab"
            class="relative min-h-[50px]"
            :list="binaryWidgets"
            :group="{ name: 'form_fields', pull: 'clone', put: false }"
            :sort="false"
            handleButtonTop="5px"
            identifier-field="type"
          >
            <template v-slot:body="{ item }">
              <FormField :formField="item" class="mr-2 cursor-grab active:cursor-grabbing dark:!bg-black-600 dark:!border dark:!border-gray-600" />
            </template>
          </Draggable>
        </div>

        <div class="mb-3">
          <div class="mb-3">
            <div class="text-gray-800 dark:text-white">Ordinal</div>
            <div class="text-sm text-gray-500 dark:text-black-400">
              Ordinal data is collected when we ask rating scale questions.
            </div>
          </div>

          <Draggable
            hideHandle
            orientation="horizontal"
            handle=".cursor-grab"
            class="relative min-h-[50px]"
            :list="ordinalWidgets"
            :group="{ name: 'form_fields', pull: 'clone', put: false }"
            :sort="false"
            handleButtonTop="5px"
            identifier-field="type"
          >
            <template v-slot:body="{ item }">
              <FormField :formField="item" class="mr-2 cursor-grab active:cursor-grabbing dark:!bg-black-600 dark:!border dark:!border-gray-600" />
            </template>
          </Draggable>
        </div>
      </div>
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import FormField from './components/FormField.vue'

const nominalScales = [
  {
    label: 'Single Input Label',
    placeholder: 'Type here',
    is_required: true,
    type: 'single-input',
    name: 'Single Input',
    icon: '/images/rating-scales/single-input.svg'
  },
  {
    label:
      '(1) What are the Top 3 things you are most proud of achieving, delivering at work in the last 6 months (or since your last review)?',
    placeholder: 'Type here',
    is_required: true,
    type: 'textarea',
    name: 'Text Area',
    icon: '/images/rating-scales/textarea.svg'
  }
]
const binaryWidgets = [
  {
    label: 'Is this employee ready for promotion?',
    is_required: true,
    type: 'yes-no',
    name: 'Yes or No',
    icon: '/images/rating-scales/yes-no.svg'
  }
]
const ordinalWidgets = [
  {
    label: 'Score the employee’s leadership ability between 1 and 5.',
    is_required: true,
    type: 'numeric',
    name: 'Numeric',
    icon: '/images/rating-scales/numeric.svg',
    meta_data: {
      min: 0,
      max: 5,
      step: 1
    }
  },
  {
    label: 'This employee is aligned with the company goal.',
    is_required: true,
    type: 'likert',
    name: 'Likert',
    icon: '/images/rating-scales/likert.svg',
    meta_data: {
      options: [
        { id: new Date().getTime() + '-1', label: 'Strongly Disagree', value: -2 },
        { id: new Date().getTime() + '-2', label: 'Disagree', value: -1 },
        { id: new Date().getTime() + '-3', label: 'Neutral', value: 0 },
        { id: new Date().getTime() + '-4', label: 'Agree', value: 1 },
        { id: new Date().getTime() + '-5', label: 'Strongly Agree', value: 2 }
      ]
    }
  },
  {
    label: 'Rate the recent project between success and failure.',
    is_required: true,
    type: 'semantic',
    name: 'Semantic',
    icon: '/images/rating-scales/semantic.svg',
    meta_data: {
      options: [
        { id: new Date().getTime() + '-1', label: 'Failure', value: 1 },
        { id: new Date().getTime() + '-2', label: 'Succcess', value: 7 }
      ]
    }
  }
]
</script>
