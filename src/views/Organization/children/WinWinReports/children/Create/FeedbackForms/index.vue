<template>
  <div class="">
    <h6 class="font-normal text-gray-900">Feedback Forms</h6>
    <h6 class="font-normal text-gray-600 mb-4">
      Please assign the following forms, to be completed before the
      <span class="underline">Review Date</span>
    </h6>
    <div class="space-y-4">
      <div class="py-2 flex items-center justify-between border border-gray-300 rounded-md">
        <div
          class="text-gray-700 px-4 py-2 w-full text-[.875rem] leading-normal border-r border-gray-300"
        >
          Self Evaluation
        </div>
        <div class="px-4"><Fa :icon="['fal', 'eye']" size="lg" /></div>
      </div>
      <div class="py-2 flex items-center justify-between border border-gray-300 rounded-md">
        <div
          class="text-gray-700 px-4 py-1 w-full text-[.875rem] leading-normal border-r border-gray-300"
        >
          <div class="flex items-center justify-between">
            <div>Team Feedback</div>
            <div>
              <div
                class="flex items-center justify-center border border-dashed border-gray-300 bg-gray-200 text-gray-600 rounded-full h-7 w-7 hover:cursor-pointer hover:bg-gray-100 hover:text-primary"
              >
                <Fa :icon="['fal', 'plus']" />
              </div>
            </div>
          </div>
        </div>
        <div class="px-4"><Fa :icon="['fal', 'eye']" size="lg" /></div>
      </div>
      <div>
        <div class="flex items-center justify-between">
          <div class="text-gray-900">Client Feedback</div>
          <YesNoToggle v-model="form.add_client_poc" />
        </div>
        <div class="text-gray-700">
          The client will recieve a link of the feedback form once the team member completes his/her
          self evaluation form.
        </div>
      </div>
      <div class="space-y-5" v-if="form.add_client_poc">
        <div class="flex space-x-4">
          <RadioGroup
            v-model="form.client_poc_is_existing_user"
            :options="userOptions"
            name="user-options"
          />
        </div>
        <FormInput :form="form" />
      </div>
    </div>
  </div>
</template>

<script setup>
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import { computed } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const userOptions = computed(() => {
  return [
    { text: 'HBA User', value: true },
    { text: 'Guest User', value: false }
  ]
})
</script>
