<template>
  <div>
    <div class="text-lg !text-left mb-4 dark:text-white">Top WINs since your last 1:1 Meeting</div>

    <div class="space-y-3 !w-[800px]">
      <Input @input="addTopWin($event.target.value, 1)" size="lg" v-model="wins.first" class="h-[45px] !text-md" />
      <Input @input="addTopWin($event.target.value, 2)" size="lg" v-model="wins.second" class="h-[45px] !text-md" />
      <Input @input="addTopWin($event.target.value, 3)" size="lg" v-model="wins.third" class="h-[45px] !text-md" />
    </div>
    <div v-if="!isValid" class="text-danger mt-3 text-left">
      Please fill in at least one WIN.
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, reactive, watch } from 'vue'
import Form from '@/lib/Form'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// stores
import { sessionStore } from '@/stores/session/session'

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

const wins = reactive({
  first: '',
  second: '',
  third: '',
})

const form = ref<Form>(
  new Form({
    meta: null
  })
)
const isValid = ref(true)

let abortController: AbortController

// methods
async function save() {
  if (wins.first || wins.second || wins.third) {
    await sessionStore().patch(props.session.session_id, form.value, abortController, true)
    return true
  } else {
    isValid.value = false
  }
  return false
}

function addTopWin(data: any, order: number) {
  isValid.value = true
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.meta = {
    ...props.session.meta,
    top_wins: mergeWins({ value: data, order: order })
  }
}

function getTopWinValue(order: number) {
  const data = props.session.meta?.top_wins?.find((wins: any) => wins.order === order)

  return data ? data.value : ''
}

function mergeWins(data: { value: string, order: number }) {
  if (!form.value.meta?.top_wins || form.value.meta?.top_wins?.length == 0) {
    return [data]
  }

  let win = form.value.meta?.top_wins?.find((wins: any) => wins.order === data.order)

    if (win) {
    return form.value.meta.top_wins.map((_win: any) => {
      if (_win.order === data.order) {
        return data
      }
      return _win
    })
  } else {
    return [...form.value.meta.top_wins, data]
  }
}

watch(
  () => props.session.meta?.top_wins,
  () => {
    wins.first = getTopWinValue(1)
    wins.second = getTopWinValue(2)
    wins.third = getTopWinValue(3)
    form.value.meta = props.session.meta
  },
  { immediate: true }
)

defineExpose({
  save
})
</script>
