<template>
  <div>
    <label class="dark:text-black-400">
      {{ field.label }}
    </label>

    <div class="flex bg-gray-100 p-2 rounded border px-3 dark:bg-black-600 dark:border-gray-600">
      <div class="mr-3">
        {{ option1.label }}
      </div>
      <div class="flex-1" v-for="(option, index) in options" :key="index">
        <div class="flex">
          <Radio
            class="mx-auto"
            disabled
            name="radio"
            :value="option.value"
            @change="$emit('update:modelValue', option.value)"
          >
          </Radio>
        </div>
        <div class="text-center dark:text-black-400">
          {{ option.text }}
        </div>
      </div>
      <div class="dark:text-black-400">
        {{ option2.label }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// common components
import Radio from '@/components/atomic-design/atoms/Radio.vue'

const props = defineProps({
  field: {
    type: Object,
    required: true
  }
})

const option1 = computed(() => props.field.meta_data.options[0])
const option2 = computed(
  () => props.field.meta_data.options[props.field.meta_data.options.length - 1]
)
const options = computed(() => {
  var start_value = parseInt(option1.value?.value)
  var end_value = parseInt(option2.value?.value)

  var values = []

  for (var i = start_value; i <= end_value; i++) {
    values.push({
      value: i,
      text: i
    })
  }

  return values
})
</script>
<style lang="scss">
.custom-radio-group {
  display: flex;
  flex-wrap: wrap !important;

  .custom-control {
    padding-left: 5px;
    padding-top: 20px;
    display: block;
    text-align: center;
    flex: 1 1 auto !important;
    max-width: 150px;
    font-size: 0.6rem !important;
  }

  .custom-control-label {
    &::before {
      top: -20px;
      left: 50%;
      transform: translateX(-50%);
    }

    &::after {
      top: -20px;
      left: 50%;
      transform: translateX(-50%);
    }
  }
}
</style>
