<template>
  <Modal ref="modal">
    <div class="w-[500px] bg-white rounded dark:bg-black-700">
      <div class="flex px-4 py-4 dark:text-black-400 dark:hover:text-white">
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <div class="p-4" v-if="!isLoading">
        <div class="text-center">
          <div>
            <Fa class="sd text-[100px] dark:text-black-400" :icon="['fal', 'arrow-rotate-left']" />
          </div>
          <div class="text-lg mb-3 dark:text-white">Restore OKRx Scoreboard</div>
          <div v-if="okrx.type == OkrxType.Okr" class="mb-5 text-gray-600 dark:text-black-400">
            Restoring this OKR will make all related data visible as well.
          </div>
          <div v-else-if="okrx.type == OkrxType.Xfactor" class="mb-5 text-gray-600 dark:text-black-400">
            The Objective and Key Result related to this Xfactor will be restored as well if it is
            not currently active.
          </div>
        </div>
        <div class="bg-gray-100 p-3 border items-center flex dark:border-gray-600" :class="okrx.type == 'okr' ? 'dark:bg-black-800' : 'dark:bg-black-600'">
          <div class="mr-3">
            <KeyResult v-if="okrx.type == 'okr'" />
            <XFactorIcon v-else-if="okrx.type == 'xfactor'" />
          </div>
          <div v-html="fullNamePreview" class="grow text-primary font-semibold dark:text-black-400" />
        </div>
        {{ okrx.retired_xfactors_count }}
        <div class="p-3" v-if="retiredXfactorsCount > 0">
          <div class="flex dark:text-white">
            <XFactorIcon class="mr-3" />
            This OKR has
            <span class="text-primary font-bold mx-1">{{ retiredXfactorsCount }}</span> Xfactors.
          </div>
          <div class="mt-3">
            <Checkbox
              v-model="form.is_restore_xfactors"
              :value="true"
              label="Restore Xfactors as well."
            />
          </div>
        </div>
        <div class="flex mt-5">
          <div class="ml-auto">
            <button class="mr-5" @click="hide">Cancel</button>
            <Button :disabled="form.busy" @click="restore" outlined variant="primary">
              <Spinner color="purple" v-if="form.busy" class="inline mr-2" />
              Restore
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

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
import KeyResult from '../../atoms/icons/okrx/KeyResult.vue'
import { okrxStore } from '@/stores/okrx/okrx'
import Status from '@/enum/modules/okrx/Status'
import OkrxType from '@/enum/modules/okrx/OkrxType'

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
    status: Status.Active,
    is_restoring: true,
    is_restore_xfactors: false
  })
)

const emits = defineEmits(['restored'])

// computed
const fullNamePreview = computed(() => useFullNamePreview().getFullNamePreview(props.okrx))
const retiredXfactorsCount = computed(() => okrxStore().entries.find((i) => i.okrx_id == props.okrx.okrx_id)?.retired_xfactors_count || 0)

// methods
function restore() {
  okrxStore()
    .patch(props.okrx.okrx_id, form.value)
    .then(async () => {
      isLoading.value = true
      if (props.okrx.type === OkrxType.Xfactor) {
        await okrxStore().find(props.okrx.parent_id, {
          eager_loads: [
            'okrxWaypoints',
            'okrxEntries',
            'xfactors.okrxWaypoints',
            'xfactors.okrxEntries'
          ]
        })
      } else if (props.okrx.type === OkrxType.Okr) {
        await okrxStore().find(props.okrx.okrx_id, {
          eager_loads: [
            'okrxWaypoints',
            'okrxEntries',
            'xfactors.okrxWaypoints',
            'xfactors.okrxEntries'
          ]
        })
      }

      isLoading.value = false
      hide()
      emits('restored')
    })
}
function fetch() {
  isLoading.value = true
  okrxStore()
    .find(props.okrx.okrx_id, {
      eager_load_counts: ['retiredXfactors']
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
