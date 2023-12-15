<template>
  <div class="pl-7 pt-3 pb-3 xfactors" :class="{ 'readonly': readOnly }">
    <Draggable
      class="relative"
      :list="xFactors"
      @sorted="handleSorted"
      :group="sortGroup"
      handleButtonTop="5px"
      identifier-field="okrx_id"
    >
      <template v-slot:body="{ item }">
        <xFactorVue :okrx="item" />
      </template>
    </Draggable>
    <Create
      v-if="!readOnly"
      ref="createVue"
      :parent-id="parentId"
      :okrxable-id="okrxableId"
      :okrxable-type="okrxableType"
      :order="xFactors.length + 1"
    />
  </div>
</template>
<script setup lang="ts">
// store
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import Create from './components/Create.vue'
import xFactorVue from './components/XFactor/index.vue'
import { ref, type PropType, computed } from 'vue'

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
  xFactors: {
    type: Array<object>,
    required: true
  },
  readOnly: {
    type: Boolean
  },
  mode: {
    type: String as PropType<'okrx' | 'okrx-display-team' | 'okrx-display-user'>,
    default: 'okrx'
  },
})

// state
const createVue: any = ref(null)

// computed
const sortGroup = computed(() => {
  switch(props.mode) {
    case 'okrx':
      return 'xfactors'
    case 'okrx-display-team':
      return { name: 'okrx-display-team', pull: 'clone', put: false }
    case 'okrx-display-user':
      return { name: 'okrx-display-user', pull: 'clone', put: false }
    default:
      return
  }
})

// function
function handleSorted(data: Array<any>) {
  okrxStore().sort({
    sort_data: data.map((i: any, index: number) => ({ okrx_id: i.okrx_id, order: index + 1 }))
  })
}

function create() {
  createVue.value.focus()
}

defineExpose({
  create
})
</script>
<style scoped lang="scss">
.xfactors {
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 15px;
    top: 0px;
    --tw-border-opacity: 1;
    background: rgb(216 219 226 / var(--tw-border-opacity));
    height: calc(100% - 30px);
    width: 1px;
  }

  &.readonly {
    &::before {
      height: calc(100% - 143px);
    }
  }
}
</style>
