<template>
  <div>
    <div v-if="form.busy" class="flex">
      <div class="mx-auto">
        <Spinner />
      </div>
    </div>
    <button v-else @click="createSession" type="button" class="px-5 py-3 text-md font-medium text-center inline-flex items-center text-white 
    bg-primary rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300">
      {{ label }}
      <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'
import { useRoute, useRouter } from 'vue-router'
import Form from '@/lib/Form'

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
