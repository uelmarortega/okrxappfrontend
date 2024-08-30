<template>
  <Modal ref="modal">
    <div v-if="isLoading" class="p-4 w-[500px] bg-white rounded">
      <Spinner class="mx-auto" size="10" />
    </div>
    <div v-else-if="!isAccessible" class="w-[500px] h-[300px] relative bg-white rounded">
      <UnableToAccessPage title="Access denied" description="You need permission to update this scoreboard." />
    </div>
    <div v-else class="w-[1100px] bg-white rounded">
      <div class="flex items-center border-b px-4 py-4">
        <p class="font-bold">
          {{ objectiveState }}
        </p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <div
        v-html="fullNamePreview"
        class="bg-gray-100 p-6 text-center text-primary text-xl font-semibold"
      />
      <div class="border-b">
        <!-- navigation -->
        <div class="flex">
          <div
            @click="view = 'status'"
            class="p-3 cursor-pointer"
            :class="view == 'status' ? 'border-b-2 border-primary' : 'text-gray-500'"
          >
            <Fa :icon="['fas', 'signal-bars']" class="mr-2" />
            Status
          </div>
          <div
            @click="view = 'waypoints'"
            class="p-3 cursor-pointer"
            :class="view == 'waypoints' ? 'border-b-2 border-primary' : 'text-gray-500'"
          >
            <Fa :icon="['fas', 'chart-line']" class="mr-2" />
            Waypoints
          </div>
          <div
            @click="view = 'description'"
            class="p-3 cursor-pointer"
            :class="view == 'description' ? 'border-b-2 border-primary' : 'text-gray-500'"
          >
            <Fa :icon="['fas', 'file-lines']" class="mr-2" />
            Description
          </div>
          <div
            @click="view = 'settings'"
            class="p-3 cursor-pointer"
            :class="view == 'settings' ? 'border-b-2 border-primary' : 'text-gray-500'"
          >
            <Fa :icon="['fal', 'gear']" class="mr-2" />
            Settings
          </div>
          <div
            @click="view = 'connections'"
            class="p-3 cursor-pointer"
            :class="view == 'connections' ? 'border-b-2 border-primary' : 'text-gray-500'"
          >
            <Fa :icon="['fas', 'chart-network']" class="mr-2" />
            Connections
          </div>
        </div>
      </div>
      <div class="min-h-[500px] relative">
        <Status :okrx="okrx" v-if="view == 'status'" />
        <Waypoints :okrx="okrx" v-else-if="view == 'waypoints'" />
        <Description :okrx="okrx" v-else-if="view == 'description'" />
        <Settings @restored="handleRestored" :okrx="okrx" v-else-if="view == 'settings'" />
        <Connections :okrx="okrx" v-else-if="view == 'connections'" />
      </div>
      <Footer :okrx="okrx" />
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

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'

// relative components
import Status from './components/Status/index.vue'
import Waypoints from './components/Waypoints/index.vue'
import Description from './components/Description/index.vue'
import Settings from './components/Settings/index.vue'
import Connections from './components/Connections/index.vue'
import Footer from './components/Footer.vue'
import OkrxType from '@/enum/modules/okrx/OkrxType'
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const emit = defineEmits(['restored'])

// state
const modal = ref<typeof Modal>()
const view = ref<'status' | 'waypoints' | 'description' | 'settings' | 'connections'>('status')
const isLoading = ref(false)
const isAccessible = ref(false)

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
      isAccessible.value = true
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
