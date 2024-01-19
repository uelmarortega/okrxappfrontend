<template>
  <div class="border border-gray-300 bg-white rounded">
    <div class="relative xfactor">
      <div class="absolute top-[50%] translate-y-[-50%] left-2">
        <XFactorIcon v-tippy="'XFactor'" />
      </div>
      <input
        @change="submit"
        ref="input"
        v-model="form.xfactor_statement"
        type="text"
        :style="{ paddingRight: `${paddingRight}px` }"
        :class="okrx.status != Status.Draft ? 'rounded-t border-b border-gray-300' : 'rounded'"
        class="pl-8 border-0 text-gray-900 text-sm focus:ring-blue-500 focus:border-blue-500 block w-full p-1 px-3"
        placeholder="Type your XFactor here"
        required
      />

      <div class="options absolute right-[10px] top-[50%] translate-y-[-50%] z-10">
        <div class="flex space-x-3">
          <Converter :okrx="okrx" v-if="showConvertButton" />
          <Comments :okrx="okrx"/>
          <Options ref="options" @restored="$emit('restored')" :okrx="okrx" />
        </div>
      </div>
    </div>
    <CardDisplay v-if="okrx.status != Status.Draft" :okrx="okrx" @fullNameClicked="options?.editOkrx('status')" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch, type PropType } from 'vue'

// lib
import Form from '@/lib/Form'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
import CardDisplay from '@/components/atomic-design/molecules/Okrx/CardDisplay/index.vue'

// relative components
import Options from './components/Options.vue'
import Converter from './components/Converter/index.vue'
import Status from '@/enum/modules/okrx/Status'
import Comments from '../../../ObjectiveStatement/components/Comments/index.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const input: any = ref(null)
const form: any = ref(
  new Form({
    xfactor_statement: null,
    type: 'xfactor'
  })
)
const options = ref<InstanceType <typeof Options>>()

// computed
const showConvertButton = computed(() => props.okrx.status === 'draft')
const showOptions = computed(() => true)
const paddingRight = computed(() => {
  let padding = 30

  if (showConvertButton.value) {
    padding += 30
  }
  if (showOptions.value) {
    padding += 30
  }

  return padding
})

// methods
function submit() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
}

onMounted(() => {
  form.value.fill(props.okrx)
})

watch(
  () => props.okrx.xfactor_statement,
  () => {
    form.value.fill(props.okrx)
  }
)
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
