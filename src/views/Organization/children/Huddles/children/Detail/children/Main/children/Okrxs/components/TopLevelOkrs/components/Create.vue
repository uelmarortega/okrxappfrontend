<template>
  <div>
    <Button size="sm" variant="primary" @click="add"> + Add New </Button>
    <Modal ref="modal">
      <div class="w-[1100px] bg-white rounded dark:bg-black-700">
        <div class="flex items-center border-b px-4 py-4 dark:border-b-gray-600">
          <p class="font-bold dark:text-white">
            Select Top OKR
          </p>
          <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400 dark:hover:text-white" @click="hide" />
        </div>
        <div class="relative min-h-[300px] mt-4">
          <div class="p-4">
            <HuddleSearchSelect ref="huddleSelect" id="client" @selectedItem="handleHuddleSelected"
              @clearItem="currentHuddle = null" useSlot>
              <template v-slot:default="item">
                <div class="block space-y-1">
                  <p class="dark:text-white">{{ item.name }}</p>
                  <p class="text-sm text-gray-500 dark:text-black-400">{{ item.huddle_users.length }} team members</p>
                </div>
              </template>
            </HuddleSearchSelect>
          </div>

          <div v-if="currentHuddle">
            <div class="px-4">
              <label class="text-gray-600 dark:text-black-400">Select from {{ currentHuddle.name }}'s Scoreboard</label>
              <PerfectScrollbar class="max-h-[60vh] relative px-5">
                <OkrxSelector ref="okrxSelector" :query="{ status: Status.Active }" :okrxable-id="currentHuddle.huddle_id" okrxable-type="huddle"
                  class="mt-4" :form="form" />
              </PerfectScrollbar>
            </div>

            <div class="flex p-4 border-t dark:border-t-gray-600">
              <div class="ml-auto">
                <button class="mr-5" @click="hide">Cancel</button>
                <Button :disabled="form.busy || !form.okrx_id" @click="submit" variant="primary">
                  <Spinner color="purple" v-if="form.busy" class="inline mr-2" />
                  Submit
                </Button>
              </div>
            </div>
          </div>
          <div v-else class="text-gray-500 px-4 dark:text-black-400" @click="focusHuddleSelect">
            Please <span class="text-primary dark:text-white">select</span> a team first.
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// enums
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import OkrxSelector from '@/components/atomic-design/molecules/Okrx/OkrxSelector/index.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import Model from '@/enum/modules/Model';
import { okrxDisplayStore } from '@/stores/okrx/okrx_display';
import { Spinner } from 'flowbite-vue';
import Status from '@/enum/modules/okrx/Status';


// state
const modal = ref<InstanceType<typeof Modal>>()
const currentHuddle = ref<Huddle | null>(null)

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  order: {
    type: Number,
    default: 0
  }
})

// state
const huddleSelect = ref<InstanceType<typeof HuddleSearchSelect>>()
const form = ref(new Form({
  okrx_id: null,
  okrx_displayable_id: null,
  okrx_displayable_type: null,
  type: OkrxDisplayType.TopLevelOkr,
  order: null,
  eager_loads: ['okrx.okrxEntries', 'okrx.okrxWaypoints'],
}))

// functions
function add() {
  show()
}
function handleHuddleSelected(data: Huddle) {
  currentHuddle.value = data
}
function show() {
  currentHuddle.value = null
  form.value.okrx_displayable_id = props.huddle.huddle_id
  form.value.okrx_displayable_type = Model.Huddle
  form.value.order = props.order

  modal.value?.show()

  setTimeout(() => {
    focusHuddleSelect()
  }, 200)
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}
function focusHuddleSelect() {
  huddleSelect.value?.focus()
}
function submit() {
  okrxDisplayStore().post(form.value)
  .then(() => {
    hide()
  })
}

defineExpose({
  show,
  hide
})
</script>