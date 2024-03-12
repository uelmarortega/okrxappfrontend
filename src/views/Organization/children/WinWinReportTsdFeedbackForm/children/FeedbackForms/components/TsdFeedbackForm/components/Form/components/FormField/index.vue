<template>
  <div>
    <div>
      <SingleInput
        :readonly="readonly"
        :form="form"
        v-if="formField.type == 'single-input'"
        :field="formField"
      />
      <Textarea
        :readonly="readonly"
        :form="form"
        v-else-if="formField.type == 'textarea'"
        :field="formField"
      />
      <YesNo
        :readonly="readonly"
        :form="form"
        v-else-if="formField.type == 'yes-no'"
        :field="formField"
      />
      <Numeric
        :readonly="readonly"
        :form="form"
        v-else-if="formField.type == 'numeric'"
        :field="formField"
      />
      <Likert
        :readonly="readonly"
        :form="form"
        v-else-if="formField.type == 'likert'"
        :field="formField"
      />
      <Semantic
        :readonly="readonly"
        :form="form"
        v-else-if="formField.type == 'semantic'"
        :field="formField"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { FormField } from '@/types/Form/FormField'

// relative components
import SingleInput from './components/SingleInput.vue'
import Textarea from './components/Textarea.vue'
import YesNo from './components/YesNo.vue'
import Numeric from './components/Numeric.vue'
import Likert from './components/Likert.vue'
import Semantic from './components/Semantic.vue'

defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  },
  formField: {
    type: Object as PropType<FormField>,
    required: true
  },
  readonly: {
    type: Boolean
  }
})
</script>
