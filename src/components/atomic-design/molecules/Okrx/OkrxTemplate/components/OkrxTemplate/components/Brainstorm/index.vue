<template>
    <div class="relative px-2">
      <Draggable class="relative min-h-[20px]" :list="okrxs" identifier-field="okrx_id">
        <template v-slot:body="{ item }">
          <div class="bg-white border dark:border-gray-600 dark:bg-black-800/50">
            <Okrxs :okrx="item" />
            <div class="flex p-2">
              <div class="ml-auto">
                <Button class="flex dark:text-white dark:border-white" :disabled="busy && isSelectedOkrxId(item.okrx_id)" color="default" :outline="!selected || !isSelectedOkrxId(item.okrx_id)" size="xs" :class="{'bg-green-500 text-white' : selected && isSelectedOkrxId(item.okrx_id)}" @click="selectOKRx(item)">
                  
                  <div class="flex" v-if="busy && isSelectedOkrxId(item.okrx_id)">
                    <Spinner color="purple" class="mr-1"/>
                    <span class="text-sm">Select</span>
                  </div>
                  <span  v-else-if="selected && isSelectedOkrxId(item.okrx_id)" class="text-xs">
                    <Fa class="text-sm" :icon="['fal', 'circle-check']" />
                    Selected
                  </span>
                  <span v-else class="text-xs">Select</span>
                </Button>
              </div>
            </div>
          </div>
        </template>
      </Draggable>
    </div>
  </template>
  <script setup lang="ts">
  // npm dependencies
  import { ref, type PropType, computed } from 'vue'
  import { Button, Spinner } from 'flowbite-vue'
  
  // common components
  import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
  //types   
    import type { Okrx } from '@/types/Okrx/Okrx'
  // relative components
  import Okrxs from './components/Okrx/index.vue'
  //store
  import { okrxStore } from '@/stores/okrx/okrx'
  //enums
  import Status from '@/enum/modules/okrx/Status'

const props = defineProps({
    okrxs: {
      type: Object as PropType<Okrx[]>,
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
  })

const form: any = ref(
  new Form({
    okrxable_id: null,
    okrxable_type: null,
    objective_statement: null,
    type: '',
    order: null
  })
)

const formxFactor: any = ref(
  new Form({
    parent_id: null,
    okrxable_id: null,
    okrxable_type: null,
    xfactor_statement: null,
    type: 'xfactor',
    order: null
  })
)


const busy = ref(false)
const selected = ref(false)
const selectedOkrx = ref<any>([])

const ownOkrxs = computed(() =>
  okrxStore().entries.filter((okrx: any) => okrx.okrxable_id === props.okrxableId && okrx.okrxable_type === props.okrxableType && okrx.status !== Status.Retired && okrx.type === 'okr')
    .sort((a: any, b: any) => a.order - b.order)
)

function isSelectedOkrxId(item:any){
  return selectedOkrx.value.includes(item)
}


function selectOKRx(item:any){
    busy.value = true
    selected.value = true
    form.value.fill(item)
    form.value.okrxable_id = props.okrxableId
    form.value.okrxable_type = props.okrxableType
    form.value.order = ownOkrxs.value[ownOkrxs.value.length - 1] ? ownOkrxs.value[ownOkrxs.value.length - 1].order + 1 :  1
    okrxStore()
    .post(form.value)
    .then((data:any) => {
      form.value.reset()
      if(item.xfactors && item.xfactors.length > 0){
        item.xfactors.forEach((xfactor: any) => {
          formxFactor.value.fill(xfactor)
          formxFactor.value.parent_id = data.okrx_id
          formxFactor.value.okrxable_id = props.okrxableId
          formxFactor.value.okrxable_type = props.okrxableType
          okrxStore()
          .post(formxFactor.value)
          .then(() => {
            form.value.reset()
          })
        })
      }
      busy.value = false
    })
}

</script>