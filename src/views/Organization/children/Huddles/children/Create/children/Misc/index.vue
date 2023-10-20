<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal mb-4">Facilitators</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <div>
            <label
              for="auto_rotate_members"
              class="text-[.875rem] leading-normal text-gray-600 font-normal"
            >
              Auto-Rote Members
            </label>
          </div>
          <div class="flex gap-x-6">
            <p class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Presenters Auto Rotation
            </p>
            <YesNoToggle v-model="form.presenters_rotation_enabled" />
          </div>
        </div>
        <div class="flex gap-x-4">
          <RadioGroup
            v-model="form.presenters_rotation_frequency"
            :options="presentersRotationFrequencyoptions"
            name="presenters_rotation_frequency"
          />
        </div>
      </div>
      <div class="space-y-2">
        <div>
          <p
            for="auto_rotate_members"
            class="text-[.875rem] leading-normal text-gray-600 font-normal"
          >
            Rotation
          </p>
        </div>
        <div class="flex gap-x-6">
          <div class="flex items-center">
            <input
              v-model="form.presenters_rotation"
              type="radio"
              value="loop"
              name="presenters_rotation"
              class="w-4 h-4 text-blue-600 bg-white border-gray-500 focus:ring-blue-300 focus:ring-[3px] focus:ring-offset-0"
              :checked="form.presenters_rotation === 'loop'"
            />
            <Fa :icon="['fal', 'retweet']" class="ml-2 mr-1 text-gray-700" />
            <label
              for="presenters_rotation"
              class="text-[.875rem] font-normal leading-normal text-gray-700"
            >
              Loop
            </label>
          </div>
          <div class="flex items-center">
            <input
              v-model="form.presenters_rotation"
              type="radio"
              value="shuffle"
              name="presenters_rotation"
              class="w-4 h-4 text-blue-600 bg-white border-gray-500 focus:ring-blue-300 focus:ring-[3px] focus:ring-offset-0"
              :checked="form.presenters_rotation === 'shuffle'"
            />
            <Fa :icon="['fal', 'random']" class="ml-2 mr-1 text-gray-700" />
            <label
              for="presenters_rotation"
              class="text-[.875rem] font-normal leading-normal text-gray-700"
            >
              Shuffle
            </label>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const presentersRotationFrequencyoptions = [
  { text: 'Adhoc', value: 'adhoc' },
  { text: 'Daily', value: 'daily' },
  { text: 'Weekly', value: 'weekly' },
  { text: 'Monthly', value: 'monthly' }
]

// const presentersRotation = [
// { text: 'Loop', value: 'loop', icon: { name: retweetIcon, class: ''} },
// { text: 'Shuffle', value: 'shuffle' },
// ]
</script>
