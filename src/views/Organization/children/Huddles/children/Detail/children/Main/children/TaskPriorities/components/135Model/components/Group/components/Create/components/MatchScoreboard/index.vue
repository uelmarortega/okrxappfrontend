<template>
  <div v-if="!selectedOkrx">
    <div v-if="isLoading" class="flex px-2 py-1">
      <AiHelpIcon class="mr-2 primary" />
      <div class="grow">
        <LoaderPlaceholder />
      </div>
    </div>
    <div v-else>
      <div class="flex px-2 py-1">
        <AiHelpIcon class="mr-2 primary" />
        <div v-if="okrxs.length > 0" class="flex grow">
          Scoreboard match found:
          <div v-tippy="'Click to select scoreboard'" class="ml-auto">
            <Fa :icon="['fal', 'circle-info']" />
          </div>
          <div @click="$emit('close')" class="ml-3 text-danger cursor-pointer" v-if="closeable">
            <Fa :icon="['fal', 'close']" />
          </div>
        </div>
        <div v-else class="dark:text-black-400">
          No scoreboard match found
        </div>
      </div>
      <div v-if="okrxs.length > 0" class="p-3">
        <OkrxPreview @click="select(okrx)" class="mb-1" v-for="okrx in okrxs" :key="okrx.okrx_id"
          :okrx="okrx" />
      </div>
    </div>
  </div>
  <div v-else class="p-3">
    <OkrxPreview :okrx="selectedOkrx" removeable @remove="form.okrx_ids = []" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch, type PropType } from 'vue';

// custom types
import type { Okrx } from '@/types/Okrx/Okrx';
import { taskPriorityStore } from '@/stores/task/task_priority';

// common components
import AiHelpIcon from '@/components/atomic-design/atoms/icons/AI/AiHelp.vue'

// relative components
import OkrxPreview from './components/OkrxPreview.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';
import { okrxStore } from '@/stores/okrx/okrx';

const props = defineProps({
  taskTitle: {
    type: String,
  },
  huddleId: {
    type: Number,
    required: true
  },
  userId: {
    type: Number,
    required: true
  },
  form: {
    type: Object as PropType<Form>,
    required: true
  },
  closeable: {
    type: Boolean
  }
})

const emits = defineEmits(['selected', 'close'])

// refs
const okrxs = ref<Okrx[]>([])
const isLoading = ref(true)
const localTaskTitle = ref()

let abortController: AbortController | null = null
let fetchTimeout: any = null

// computed
const selectedOkrx = computed(() => okrxStore().entries.find((okrx: Okrx) => props.form.okrx_ids?.includes(okrx.okrx_id)))

function fetchSuggestion() {
  isLoading.value = true
  if (localTaskTitle.value) {
    abortController = new AbortController()
    taskPriorityStore().getScoreboardSuggestions(localTaskTitle.value, props.huddleId, props.userId, abortController || undefined)
      .then((response: any) => {
        okrxs.value = response
      })
      .finally(() => {
        isLoading.value = false
      })
  } else {
    isLoading.value = false
  }
}
function select(okrx: Okrx) {
  props.form.okrx_ids = [okrx.okrx_id]
  emits('selected', okrx)
}
function abort() {
  if (abortController) {
    abortController.abort()
  }
}

onMounted(() => {
  localTaskTitle.value = props.taskTitle
})

watch(() => props.taskTitle, () => {
  isLoading.value = props.taskTitle != null

  if (props.taskTitle == null) {
    okrxs.value = []
  }

  clearTimeout(fetchTimeout)

  if (abortController) {
    abortController.abort()
  }

  fetchTimeout = setTimeout(() => {
    localTaskTitle.value = props.taskTitle
  }, 1000)
})
watch(() => localTaskTitle.value, () => {
  fetchSuggestion()
})

defineExpose({
  abort
})
</script>