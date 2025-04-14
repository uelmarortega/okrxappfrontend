<template>
  <div v-if="!isLoading" class="bg-white flex items-center rounded border dark:border-gray-600 dark:bg-black-600 dark:text-white">
    <div class="px-3">Brainstorm</div>
    <StartBtn v-if="!timer || timer.status !== TimerStatus.InProgress" :timer="timer" :timerableId="timerableId" :timerableType="timerableType" />
    <PauseBtn v-if="timer && timer.status === TimerStatus.InProgress" :timer="timer" />
    <StopBtn v-if="timer && timer.status === TimerStatus.InProgress || timer?.status === TimerStatus.Paused" :timer="timer" />
    <Settings v-if="timer?.status === TimerStatus.Pending || !timer?.status" :timerableId="timerableId" :timerableType="timerableType" />
    <ExtendBtn v-else :timer="timer" />
  </div>
  <div v-else>
    <Spinner color="purple" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from 'vue';
import { Spinner } from 'flowbite-vue';

// stores
import { timerStore } from '@/stores/timer';

// enums
import TimerType from '@/enum/modules/timer/TimerType';
import TimerPurpose from '@/enum/modules/timer/TimerPurpose';

// relative components
import Settings from './components/Settings.vue';
import StartBtn from './components/StartBtn.vue';
import PauseBtn from './components/PauseBtn.vue';
import StopBtn from './components/StopBtn.vue';
import TimerStatus from '@/enum/modules/timer/TimerStatus';
import ExtendBtn from './components/ExtendBtn.vue';


const props = defineProps({
  timerableId: {
    type: Number,
    required: true
  },
  timerableType: {
    type: String,
    required: true
  },
})

// state
const isLoading = ref(true)

// computed
const timer = computed(() => timerStore().entries.find(timer => timer.timerable_id === props.timerableId && timer.type === TimerType.Countdown && timer.purpose === TimerPurpose.OkrxBrainstormTimer))

// functions
function fetch() {
  isLoading.value = true
  timerStore().get({
    params: {
      timerable_id: props.timerableId,
      timerable_type: props.timerableType,
      type: TimerType.Countdown,
      purpose: TimerPurpose.OkrxBrainstormTimer,
      eager_loads: ['facilitator.profile']
    },
    use_fetch_history: true
  })
  .then(() => {
    isLoading.value = false
  })
}

onMounted(async () => {
  await timerStore().listen(props.timerableId, props.timerableType)
  fetch()
})
</script>