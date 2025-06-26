<template>
  <div>
    <div class="mb-2 dark:text-black-400">Top WINs since your last 1:1</div>
    <div class="space-y-3">
        <Input :disabled="oneOnOne.deleted_at" @change="addTopWin($event.target.value, 1)" inputClass="text-sm" v-model="wins.first"/>
        <Input :disabled="oneOnOne.deleted_at" @change="addTopWin($event.target.value, 2)" inputClass="text-sm" v-model="wins.second"/>
        <Input :disabled="oneOnOne.deleted_at" @change="addTopWin($event.target.value, 3)" inputClass="text-sm" v-model="wins.third"/>
    </div>

    <TopWinsCoaching v-if="isAICoachingShown" :session="session" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, reactive, watch} from 'vue';

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'

// types
import type { Session } from '@/types/Session/Session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

//store
import { sessionStore } from '@/stores/session/session'

// relative components
import TopWinsCoaching from './Coaching/TopWinsCoaching.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  isAICoachingShown: {
    type: Boolean
  }
})

const form = ref<Form>(
  new Form({
    meta: null
  })
)

const wins = reactive({
  first: '',
  second: '',
  third: '',
})

let abortController: AbortController

function addTopWin(data: any, order: number) {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.meta = {
    ...props.session.meta,
    top_wins: mergeWins({ value: data, order: order })
  }
  
  sessionStore().patch(props.session.session_id, form.value, abortController, true)
}

function getTopWinValue(order: number) {
  const data = props.session.meta?.top_wins?.find((wins: any) => wins.order === order)

  return data ? data.value : ''
}

function mergeWins(data: {value: string, order: number}) {
  if (!props.session.meta?.top_wins || props.session.meta?.top_wins?.length == 0) {
    return [data]
  } 

  let win = props.session.meta?.top_wins?.find((wins: any) => wins.order === data.order)

  if (win) {
    Object.assign(win, data)
    return props.session.meta.top_wins
  } else {
    return [...props.session.meta.top_wins, data]
  }
}

watch(
  () => props.session.meta?.top_wins,
  () => {
    wins.first = getTopWinValue(1)
    wins.second = getTopWinValue(2)
    wins.third = getTopWinValue(3)
  },
  { immediate: true }
)
</script>