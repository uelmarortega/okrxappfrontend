<template>
  <div>
    <label class="block mb-2 dark:text-black-400">
      {{ field.label }}
      <span v-if="field.is_required" class="text-danger">*</span>
    </label>

    <div class="flex bg-gray-100 p-2 rounded border px-3 dark:border-gray-600 dark:bg-black-600">
      <div class="mr-3 dark:text-black-400">
        {{ option1.label }}
      </div>
      <div class="flex-1" v-for="(option, index) in options" :key="index">
        <div class="flex">
          <Radio :readonly="readonly" :required="field.is_required" @change="handleChange" class="mx-auto"
            :name="'radio-' + field.form_field_id.toString()" v-model="model"
            :idProp="'radio-' + field.form_field_id + '-' + option.value" :value="option.value">
          </Radio>
        </div>
        <label :for="'radio-' + field.form_field_id + '-' + option.value" class="block text-center dark:text-black-400">
          {{ option.text }}
        </label>
      </div>
      <div class="dark:text-black-400">
        {{ option2.label }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch } from 'vue'
import { ref, type PropType } from 'vue'

// types
import type { FormField } from '@/types/Form/FormField'

// common components
import Radio from '@/components/atomic-design/atoms/Radio.vue'

const props = defineProps({
  field: {
    type: Object as PropType<FormField>,
    required: true
  },
  form: {
    type: Object as PropType<Form>,
    required: true
  },
  readonly: {
    type: Boolean
  }
})

// state
const model = ref()

// computed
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

// methods
function handleChange() {
  console.log('change')
  let is_match_found = false
  props.form.form_responses = props.form.form_responses.map((i: any) => {
    if (i.form_field_id === props.field.form_field_id) {
      is_match_found = true
      return {
        ...i,
        value: model.value
      }
    }
    return i
  })

  console.log(is_match_found)

  if (!is_match_found) {
    props.form.form_responses.push({
      form_field_id: props.field.form_field_id,
      value: model.value
    })
    console.log('added', props.form.form_responses)
  }
}

watch(
  () => props.form,
  () => {
    const form_response = props.form.form_responses.find(
      (i: any) => i.form_field_id === props.field.form_field_id
    )
    console.log(form_response)
    if (form_response && model.value !== form_response.value) {
      model.value = form_response.value
    }
  },
  { immediate: true }
)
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
