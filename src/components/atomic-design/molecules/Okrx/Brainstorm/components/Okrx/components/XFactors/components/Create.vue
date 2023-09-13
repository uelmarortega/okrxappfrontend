<template>
  <div class="relative create-xfactor">
    <div class="absolute left-[-22px] top-[50%] translate-y-[-50%] border rounded ">
      <XFactorIcon/>
    </div>
    <input ref="input" v-model="form.xfactor_statement" type="text"
      :id="`xfactor_statement_${props.okrxableType}_${props.okrxableId}`"
      :class="form.errors.any() ? '!border-danger focus:ring-red-500' : ''" @keydown.enter="submit"
      @keydown="form.errors.clear('xfactor_statement')"
      class="bg-gray-50 border border-dashed border-gray-300 hover:border-gray-500 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-1 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      placeholder="Type your XFactor here" required>

    <Tooltip v-if="form.errors.any()" ref="tooltip"
      :triggerElId="`xfactor_statement_${props.okrxableType}_${props.okrxableId}`" placement="left">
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

// lib
import Form from "@/lib/Form";

// store
import { okrxStore } from "@/stores/okrx/okrx";

// common components
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue';
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue';

const props = defineProps({
  parentId: {
    type: [String, Number],
    required: true
  },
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
const input: any = ref(null)
const form: any = ref(new Form({
  parent_id: null,
  okrxable_id: null,
  okrxable_type: null,
  xfactor_statement: null,
  type: 'xfactor',
  order: null,
}))
const tooltip: any = ref(null)

// function
function submit() {
  form.value.parent_id = props.parentId,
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

function focus() {
  var _input = input.value as HTMLElement
  _input.focus()
}

defineExpose({
  focus
})
</script>
<style scoped lang="scss">
.create-xfactor {
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: -12px;
    top: 50%;
    transform: translateY(-50%);
    --tw-border-opacity: 1;
    background: rgb(216 219 226 / var(--tw-border-opacity));
    height: 1px;
    width: 14px;
  }
}
</style>