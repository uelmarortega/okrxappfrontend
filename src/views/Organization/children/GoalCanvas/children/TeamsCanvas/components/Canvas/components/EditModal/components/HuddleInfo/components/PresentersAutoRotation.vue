<template>
    <div>
      <div class="space-y-4">
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <div>
              <label
                for="auto_rotate_members"
                class="text-sm leading-normal text-gray-700 font-bold dark:text-black-400"
              >
               Presenters Auto Rotation
              </label>
            </div>
            <div class="flex gap-x-6">
              <YesNoToggle v-model="form.rotation_enabled" />
            </div>
          </div>
          <div class="gap-x-4">
            <label
                for="auto_rotate_members"
                class="text-sm leading-normal text-gray-600 dark:text-black-400"
              >
               Rotation Frequency
              </label>
            <RadioGroup
              v-model="form.rotation_frequency"
              :options="presentersRotationFrequencyOptions"
              name="rotation_frequency"
              class="mt-1"
            />
          </div>
        </div>
        <div class="space-y-2">
          <div>
            <p
              for="auto_rotate_members"
              class="text-sm leading-normal text-gray-600 dark:text-black-400"
            >
              Rotation
            </p>
          </div>
          <div class="flex gap-x-6">
            <div class="flex items-center">
              <input
                id="rotation_type_loop"
                v-model="form.rotation_type"
                type="radio"
                value="loop"
                name="rotation_type"
                class="w-4 h-4 text-indigo-600 bg-white border-gray-500 focus:ring-blue-300 focus:ring-[3px] focus:ring-offset-0 dark:bg-black-600"
                :checked="form.rotation_type === 'loop'"
              />
              <Fa :icon="['fal', 'retweet']" class="ml-2 mr-1 text-gray-700" />
              <label
                for="rotation_type_loop"
                class="text-[.875rem] font-normal leading-normal text-gray-700 dark:text-black-400"
              >
                Loop
              </label>
            </div>
            <div class="flex items-center">
              <input
                id="rotation_type_shuffle"
                v-model="form.rotation_type"
                type="radio"
                value="shuffle"
                name="rotation_type"
                class="w-4 h-4 text-indigo-600 bg-white border-gray-500 focus:ring-blue-300 focus:ring-[3px] focus:ring-offset-0 dark:bg-black-600"
                :checked="form.rotation_type === 'shuffle'"
              />
              <Fa :icon="['fal', 'random']" class="ml-2 mr-1 text-gray-700" />
              <label
                for="rotation_type_shuffle"
                class="text-[.875rem] font-normal leading-normal text-gray-700 dark:text-black-400"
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
  
  defineProps({
    form: {
      type: Object,
      required: true
    }
  })
  
  const presentersRotationFrequencyOptions = [
    { text: 'Adhoc', value: 'adhoc' },
    { text: 'Daily', value: 'daily' },
    { text: 'Weekly', value: 'weekly' },
    { text: 'Monthly', value: 'monthly' }
  ]
  </script>
  