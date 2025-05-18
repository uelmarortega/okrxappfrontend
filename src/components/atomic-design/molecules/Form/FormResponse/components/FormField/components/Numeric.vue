<template>
  <div class="relative">
    <div class="p-2 bg-gray-100 rounded border flex dark:bg-black-600 dark:border-gray-600 dark:text-white">
      <div class="flex-1" v-for="(option, index) in options" :key="index">
        <div class="flex">
          <Radio
            :required="field.is_required"
            @change="handleChange"
            v-model="model"
            class="mx-auto"
            :name="'radio-' + field.form_field_id.toString()"
            :idProp="'radio-' + field.form_field_id + '-' + option.value"
            :value="option.value"
          >
          </Radio>
        </div>
        <label :for="'radio-' + field.form_field_id + '-' + option.value" class="block text-center">
          {{ option.text }}
        </label>
      </div>
    </div>
    <div v-if="readonly" class="absolute top-0 left-0 h-full w-full z-10"></div>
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

const options = computed(() => {
  var values = []

  for (
    var i = parseInt(props.field.meta_data.min);
    i <= parseInt(props.field.meta_data.max);
    i += parseInt(props.field.meta_data.step)
  ) {
    values.push({
      value: i,
      text: i
    })
  }

  return values
})

// methods
function handleChange() {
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

  if (!is_match_found) {
    props.form.form_responses.push({
      form_field_id: props.field.form_field_id,
      value: model.value
    })
  }
}

watch(
  () => props.form,
  () => {
    model.value = props.form.value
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
    max-width: 100px;
    font-size: 0.78rem !important;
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
