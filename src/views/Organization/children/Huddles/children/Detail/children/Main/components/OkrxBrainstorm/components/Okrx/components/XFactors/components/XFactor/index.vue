<template>
  <div class="relative xfactor">
    <div class="absolute top-[50%] translate-y-[-50%] left-2">
      <XFactorIcon />
    </div>
    <input @change="submit" ref="input" v-model="form.xfactor_statement" type="text"
      class="pl-8 border-gray-300 text-gray-900 text-sm rounded focus:ring-blue-500 focus:border-blue-500 block w-full p-1 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      placeholder="Type your XFactor here" required>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref, watch, getCurrentInstance } from 'vue';

// lib
import Form from "@/lib/Form";

// store
import { okrxStore } from '@/stores/okrx/okrx';

// common components
import XFactorIcon from '@/components/atomic-design/molecules/icons/okrx/XFactor.vue';

const props = defineProps({
  okrx: {
    type: Object,
    required: true
  },
})

// state
const input: any = ref(null)
const form: any = ref(new Form({
  xfactor_statement: null,
  type: 'xfactor',
}))

// functions
function submit() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
}

onMounted(() => {
  form.value.fill(props.okrx)
})

watch(() => props.okrx.xfactor_statement, () => {
  form.value.fill(props.okrx)
})
</script>
<style scoped lang="scss">
.xfactor {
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