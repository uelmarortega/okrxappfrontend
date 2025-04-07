<template>
  <div>
    <div v-if="form.busy" class="flex">
      <div class="mx-auto">
        <Spinner color="purple" />
      </div>
    </div>
    <button v-else @click="createSession" class="text-primary dark:text-black-400 dark:hover:text-white">{{ label }}</button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'

// stores
import { sessionStore } from '@/stores/session/session'
import { format } from 'date-fns'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  label: {
    type: String,
    required: true
  }
})

// states
const form = ref(
  new Form({
    sessionable_id: null,
    sessionable_type: 'one_on_one',
    status: SessionStatus.Pending,
    session_date: null
  })
)

// methods
function createSession() {
  form.value.session_date = format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
  sessionStore().post(form.value)
}

onMounted(() => {
  form.value.sessionable_id = props.oneOnOne.one_on_one_id
})
</script>
