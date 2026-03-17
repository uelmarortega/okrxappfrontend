<template>
  <Modal ref="modal">
    <div data-okrx-edit-modal-shell class="rounded">
      <div v-if="isLoading" class="p-4 w-[500px] bg-white dark:bg-black-700 rounded" data-okrx-edit-modal>
        <Spinner color="purple" class="mx-auto" size="10" />
      </div>
      <div v-else class="w-[1100px] bg-white dark:bg-black-700 rounded" data-okrx-edit-modal data-okrx-edit-modal-ready>
        <div class="flex items-center border-b dark:border-gray-600 px-4 py-4">
          <p class="font-bold dark:text-white">
            {{ objectiveState }}
          </p>
          <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" data-okrx-edit-modal-close @click="hide" />
        </div>
        <div v-html="fullNamePreview" class="bg-gray-100 dark:bg-black-800 dark:text-white p-6 text-center text-primary text-xl font-semibold" />
        <div v-if="!isReadOnly">
          <div class="border-b dark:border-gray-600">
            <!-- navigation -->
            <div class="flex">
              <div @click="view = 'status'" class="p-3 cursor-pointer"
                :class="view == 'status' ? 'border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'">
                <Fa :icon="['fas', 'signal-bars']" class="mr-2 dark:text-black-400" />
                Status
              </div>
              <div @click="view = 'waypoints'" class="p-3 cursor-pointer"
                :class="view == 'waypoints' ? 'border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'">
                <Fa :icon="['fas', 'chart-line']" class="mr-2 dark:text-black-400" />
                Waypoints
              </div>
              <div @click="view = 'description'" class="p-3 cursor-pointer"
                :class="view == 'description' ? 'border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'">
                <Fa :icon="['fas', 'file-lines']" class="mr-2 dark:text-black-400" />
                Description
              </div>
              <div @click="view = 'settings'" class="p-3 cursor-pointer"
                :class="view == 'settings' ? 'border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'">
                <Fa :icon="['fal', 'gear']" class="mr-2 dark:text-black-400" />
                Settings
              </div>
              <div @click="view = 'connections'" class="p-3 cursor-pointer"
                :class="view == 'connections' ? 'border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'">
                <Fa :icon="['fas', 'chart-network']" class="mr-2 dark:text-black-400" />
                Connections
              </div>
              <div v-if="okrx.type === OkrxType.Xfactor" @click="view = 'sourcewiki_sop'"
                class="p-3 cursor-pointer flex items-center"
                :class="view == 'sourcewiki_sop' ? 'border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'">
                <SourceWikiLogo class="mr-2 dark:text-black-400" />
                SourceWiki SOP
              </div>
              <div @click="view = 'activities'" class="p-3 cursor-pointer"
                :class="view == 'activities' ? 'border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'">
                <Fa :icon="['fas', 'list']" class="mr-2 dark:text-black-400" />
                Activities
              </div>
            </div>
          </div>
          <div class="min-h-[500px] relative bg-gray-100 dark:bg-black-800">
            <Status :okrx="okrx" v-if="view == 'status'" />
            <Waypoints :okrx="okrx" v-else-if="view == 'waypoints'" />
            <Description :okrx="okrx" v-else-if="view == 'description'" />
            <Settings @restored="handleRestored" :okrx="okrx" v-else-if="view == 'settings'" />
            <Connections :okrx="okrx" v-else-if="view == 'connections'" />
            <SourceWiki :okrx="okrx" v-else-if="view == 'sourcewiki_sop'" />
            <Activities :okrx="okrx" v-else-if="view == 'activities'" class="mx-auto max-w-[800px] p-4 py-6" />
          </div>
        </div>
        <div v-else>
          <GraphicalDisplay class="bg-white p-3 h-[300px] dark:bg-black-900 dark:text-white dark:border-gray-600" :okrx="okrx" />
        </div>
        <Footer :okrx="okrx" />
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

// composables
import useFullNamePreviewLag from '@/composables/utils/Okrx/Lag/useFullNamePreview'
import useFullNamePreviewLead from '@/composables/utils/Okrx/Lead/useFullNamePreview'

// stores
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enum
import OkrxType from '@/enum/modules/okrx/OkrxType'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import GraphicalDisplay from '@/components/atomic-design/molecules/Okrx/GraphicalDisplay/index.vue'

// relative components
import Status from './components/Status/index.vue'
import Waypoints from './components/Waypoints/index.vue'
import Description from './components/Description/index.vue'
import Settings from './components/Settings/index.vue'
import Connections from './components/Connections/index.vue'
import SourceWiki from './components/SourceWiki/index.vue'
import Footer from './components/Footer.vue'
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType'
import SourceWikiLogo from '@/components/atomic-design/atoms/icons/okrx/SourceWiki.vue'
import Activities from './components/Activities/index.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const emit = defineEmits(['restored'])

// state
const modal = ref<typeof Modal>()
const view = ref<'status' | 'waypoints' | 'description' | 'settings' | 'connections' | 'sourcewiki_sop' | 'activities'>('status')
const isLoading = ref(false)
const isReadOnly = ref(false)

// computed
const objectiveState = computed(() => props.okrx.type === OkrxType.Okr ? props.okrx.objective_statement : props.okrx.xfactor_statement)
const fullNamePreview = computed(() => {
  if (props.okrx.scoreboard_type === ScoreboardType.Lag) {
    return useFullNamePreviewLag().getFullNamePreview(props.okrx)
  } else if (props.okrx.scoreboard_type === ScoreboardType.Lead) {
    return useFullNamePreviewLead().getFullNamePreview(props.okrx)
  }
  return
})

// methods
function show(_view: typeof view.value = 'status') {
  if (modal.value) {
    modal.value.show()
    view.value = _view
  }

  isLoading.value = true
  okrxStore().validateAccess(props.okrx.okrx_id)
    .then((data) => {
      if (data) {
        isReadOnly.value = false
      } else {
        isReadOnly.value = true
      }
      isLoading.value = false
    })
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}
function handleRestored() {
  emit('restored')
  hide()
}

defineExpose({
  show,
  hide
})
</script>
