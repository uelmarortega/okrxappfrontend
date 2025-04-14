<template>
  <Modal ref="modal">
    <div class="w-[500px] bg-white rounded dark:bg-black-700">
      <div class="flex px-4 py-4 dark:text-black-400 dark:hover:text-white">
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <div class="p-4" v-if="!isLoading">
        <div class="text-center">
          <div>
            <Fa class="sd text-[100px] dark:text-black-400" :icon="['fad', 'box-archive']" />
          </div>
          <div class="text-lg mb-3 dark:text-white">Retire OKRx Scoreboard</div>
          <div class="mb-5 text-gray-600 dark:text-black-400">
            Retired scoreboards cannot be displayed in any of your huddle. It does not delete the
            records, and is still accessible in the list of retired scoreboards.
          </div>
        </div>
        <div class="bg-gray-100 p-3 border items-center flex dark:border-gray-600" :class="okrx.type == 'okr' ? 'dark:bg-black-800' : 'dark:bg-black-600'">
          <div class="mr-3">
            <KeyResult v-if="okrx.type == 'okr'" />
            <XFactorIcon v-else-if="okrx.type == 'xfactor'" />
          </div>
          <div v-html="fullNamePreview" class="grow text-primary font-semibold dark:text-black-400" />
        </div>
        <div class="p-3" v-if="activeXfactorsCount > 0">
          <div class="flex dark:text-white">
            <XFactorIcon class="mr-3" />
            This OKR has
            <span class="text-danger font-bold mx-1">{{ activeXfactorsCount }}</span> active
            Xfactors that will be retired as well.
          </div>
        </div>
        <div class="mt-3">
          <Checkbox v-model="isDeleting" :value="true" label="Delete permanently" />
          <div v-if="isDeleting" class="bg-gray-100 border rounded p-3 mt-3 flex dark:border-gray-600 items-center dark:text-white dark:bg-black-800/50">
            <Fa class="text-warning text-[40px]" :icon="['fal', 'triangle-exclamation']" />
            <div class="ml-3">You are about to delete this OKRx. This cannot be undone.</div>
          </div>
        </div>
        <div class="flex mt-5">
          <div class="ml-auto">
            <button class="mr-5" @click="hide">Cancel</button>
            <Button :disabled="form.busy" @click="retire" outlined variant="warning">
              <Spinner color="purple" v-if="form.busy" class="inline mr-2" />
              <Fa v-else class="mr-2" :icon="['fal', 'circle-exclamation']" />
              <span v-if="!isDeleting"> Retire </span>
              <span v-else> Delete </span>
            </Button>
          </div>
        </div>
      </div>
      <div v-else class="p-10">
        <Spinner color="purple" class="mx-auto" size="11" />
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'
import { Spinner, Checkbox } from 'flowbite-vue'

// composables
import useFullNamePreview from '@/composables/utils/Okrx/Lag/useFullNamePreview'

// stores
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
import KeyResult from '../../atoms/icons/okrx/KeyResult.vue'
import Status from '@/enum/modules/okrx/Status'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const modal = ref<typeof Modal>()
const isLoading = ref(true)
const form = ref<Form>(
  new Form({
    status: Status.Retired
  })
)
const isDeleting = ref(false)

// computed
const fullNamePreview = computed(() => useFullNamePreview().getFullNamePreview(props.okrx))
const activeXfactorsCount = computed(() => props.okrx.active_xfactors_count)

// methods
function retire() {
  if (!isDeleting.value) {
    okrxStore()
      .patch(props.okrx.okrx_id, form.value)
      .then(() => {
        hide()
      })
  } else {
    okrxStore()
      .delete(props.okrx.okrx_id)
      .then(() => {
        hide()
      })
  }
}
function fetch() {
  isLoading.value = true
  okrxStore()
    .find(props.okrx.okrx_id, {
      eager_load_counts: ['activeXfactors']
    })
    .then(() => {
      isLoading.value = false
    })
}
function show() {
  if (modal.value) {
    modal.value.show()
    fetch()
  }
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

defineExpose({
  show,
  hide
})
</script>
