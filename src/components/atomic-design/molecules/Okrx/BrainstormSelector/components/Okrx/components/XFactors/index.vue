<template>
  <div class="pt-3 pb-3 xfactors" :class="{ 'readonly': readOnly }">
    <Draggable class="relative" :list="xFactors" @sorted="handleSorted" :group="'xfactors'" handleButtonTop="5px"
      identifier-field="okrx_id" hideHandle>
      <template v-slot:body="{ item }">
        <CheckBox :modelValue="getCheckboxModel(item.okrx_id)"
          @update:model-value="updateCheckboxModel(item.okrx_id, $event)">
          <xFactorVue :okrx="item" class="ml-7" />
        </CheckBox>
      </template>
    </Draggable>
  </div>
</template>
<script setup lang="ts">
// store
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'

// relative components
import xFactorVue from './components/XFactor/index.vue'
import { ref } from 'vue'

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
  form: {
    type: Object,
    required: true
  }
})

// state
const createVue: any = ref(null)

const emits = defineEmits(['updateFormOkrxIds'])
const checkboxModels = ref<number[]>([])
const getCheckboxModel = (itemId: number) => checkboxModels.value[itemId] ?? false;
const updateCheckboxModel = (itemId: number, isChecked: boolean) => {
  if (isChecked) {
    checkboxModels.value.push(itemId);
    props.form.okrx_ids = checkboxModels.value
  } else {
    checkboxModels.value = checkboxModels.value.filter(
      (i: any) => i != itemId
    )
    props.form.okrx_ids = checkboxModels.value
  }

  emits('updateFormOkrxIds', checkboxModels.value)
};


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
    left: 40px;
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
