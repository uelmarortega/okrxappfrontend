<template>
  <div>
    <input v-model="form.objective_statement" type="text"
      :id="`objective_statement_${props.okrxableType}_${props.okrxableId}`"
      :class="form.errors.any() ? '!border-danger focus:ring-red-500' : ''" @keydown.enter="submit"
      @keydown="form.errors.clear('objective_statement')"
      class="bg-gray-50 border border-dashed border-gray-300 hover:border-gray-500 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-1 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      placeholder="Type your Objective here" required>

    <Tooltip v-if="form.errors.any()" ref="tooltip"
      :triggerElId="`objective_statement_${props.okrxableType}_${props.okrxableId}`" placement="left">
      <ul class="text-danger text-left">
        <li v-for="(error, index) in form.errors.all()" :key="index">
          {{ error[0] }}
        </li>
      </ul>
    </Tooltip>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from "vue";
import { Input } from "flowbite-vue";

// lib
import Form from "@/lib/Form";

// common components
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue';
import { okrxStore } from "@/stores/okrx/okrx";

const props = defineProps({
  okrxableId: {
    type: [String, Number],
    required: true
  },
  okrxableType: {
    type: String,
    required: true
  },
  order: {
    type: Number,
    default: 0
  },
})

// state
const form: any = ref(new Form({
  okrxable_id: null,
  okrxable_type: null,
  objective_statement: null,
  type: 'okr',
  order: null,
}))
const tooltip: any = ref(null)

// function
function submit() {
  form.value.okrxable_id = props.okrxableId
  form.value.okrxable_type = props.okrxableType
  form.value.order = props.order

  okrxStore().post(form.value)
    .then(() => {
      form.value.reset()
    })
    .catch(() => {
      tooltip.value.show()
    })
}
</script>