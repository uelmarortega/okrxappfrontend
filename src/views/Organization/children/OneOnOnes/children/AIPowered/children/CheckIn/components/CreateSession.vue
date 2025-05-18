<template>
  <div>
    <div v-if="form.busy" class="flex">
      <div class="mx-auto">
        <Spinner color="purple" />
      </div>
    </div>
    <button v-else @click="createSession" :disabled="form.busy" type="button"
      class="px-5 py-3 text-md font-medium text-center inline-flex items-center rounded-lg bg-primary text-white hover:bg-blue-800">
      {{ label }}
      <Spinner color="purple" v-if="form.busy" class="ml-2" />
      <Fa v-else class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
    </button>

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue'
import { format } from "date-fns";
import { Spinner } from 'flowbite-vue'
import { useRouter } from 'vue-router'


// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'

// stores
import { sessionStore } from '@/stores/session/session'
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
const router = useRouter();

// methods
function createSession() {
  form.value.session_date = format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
  sessionStore().post(form.value)

  //redirect to step-1 after creating session
  router.push({ query: { step: '1' } })
}

onMounted(() => {
  form.value.sessionable_id = props.oneOnOne.one_on_one_id
})
</script>
