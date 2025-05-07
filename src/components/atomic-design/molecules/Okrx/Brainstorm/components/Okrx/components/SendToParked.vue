<template>
  <Modal ref="modal">
      <div class="w-[520px] p-4 bg-white rounded dark:bg-black-700 ">
        <div class="w-full flex justify-end">
          <Fa :icon="['fal', 'times']" class="p-2 cursor-pointer" @click="hide" />
        </div>
          <div class="w-full flex justify-center">
            <img src="@/assets/images/icons/parking-lot-dark.svg" class="w-[160px] h-[200px]"/>
          </div>
          <div class="w-full flex justify-center py-4">
            <p class="text-2xl font-semibold text-gray-700 dark:text-white">Send to Parking Lot </p>
          </div>
          <div class="w-full flex justify-center">
            <p class="text-gray-700 dark:text-black-400">Do you want to send this to Parking Lot?</p>
          </div>
          <div class="w-full flex justify-between px-2 pt-5">
            <div class="cursor pointer"> <Button color="light" @click="hide">Cancel</Button></div>
            <div class="cursor pointer"> <Button color="blue" @click="sendToParked">Confirm</Button></div>
          </div>
      </div>
  </Modal>
</template>
<script setup lang="ts">
//npm
import {ref, type PropType, computed} from 'vue';
import { Button } from 'flowbite-vue'
//atomic component
import Modal from '@/components/atomic-design/molecules/Modal.vue'
//type
import type { Okrx } from '@/types/Okrx/Okrx';
//store
import { okrxStore } from '@/stores/okrx/okrx'
//enum
import Status from '@/enum/modules/okrx/Status'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const form = ref<Form>(
  new Form({
    okrxable_type: null,
  })
)

const modal = ref<typeof Modal>()

const xfactors = computed(() => {
  return okrxStore().entries.filter((entry: Okrx) => entry.parent_id === props.okrx.okrx_id)
})

function show(){
modal.value!.show()
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function sendToParked(){
  if(props.okrx.status === Status.Draft){
    form.value.okrxable_type = props.okrx.okrxable_type+'-parked'
    okrxStore().patch(props.okrx.okrx_id,form.value).then(() => {
      hide()
    })
    xfactors.value.forEach((xfactor: Okrx) => {
      form.value.okrxable_type = xfactor.okrxable_type+'-parked'
      okrxStore().patch(xfactor.okrx_id,form.value)
    })
  }
}


defineExpose({
  show
})

</script>