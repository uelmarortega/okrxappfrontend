<template>
  <div>
    <pre>test:: {{ coachingLog }}</pre>
    <div class="flex mb-2">
      <div>
        <label for="exampleInputEmail1" class="text-[.875rem] leading-normal text-gray-600 font-normal">Coaching Log
          No.</label>
      </div>
      <div v-if="!coachingLog" class="ml-auto text-sm">
        <a v-if="!form.busy" @click="generateId" href="javascript:void(0)" class="text-primary">
          Generate ID
        </a>
        <span v-else class="text-muted">...</span>
      </div>
    </div>

    <div class="flex mb-1">
      <div class="flex items-center">
        <span class="inline-block px-3 py-2 bg-gray-200 border border-gray-300 text-gray-700 rounded-l"
          id="basic-addon1">Coaching-</span>
      </div>
      <input disabled :value="coachingLogNo" class="flex-1 p-2 bg-gray-200 border border-gray-300 rounded-r">
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, computed, watch, ref } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// lib
import Form from '@/lib/Form'

// stores
import { sessionStore } from '@/stores/session/session';
import { coachingLogStore } from '@/stores/macro/coaching_log';
import { authStore } from '@/stores/auth'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'



const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object
  },
  form: {
    type: Object,
    required: true
  },
  currentDate: {
    type: String,
    required: true
  },
})

const sessionForm: any = ref(
  new Form({
    sessionable_id: null,
    session_date: null,
    sessionable_type: 'one_on_one'
  })
)

const coachingLog = computed(() => {
  if (props.session) {
    return coachingLogStore().entries.find(i => i.session_id == props.session?.session_id || props.session?.coaching_log)
  }
})

const coachingLogNo = computed(() => {
  if (coachingLog) {
    if (coachingLog.value?.coaching_log_id < 1000) {
      return ('0000' + coachingLog.value?.coaching_log_id).slice(-4)
    } else {
      return coachingLog.value?.coaching_log_id
    }
  }
})

async function generateId() {
  if (!props.session) {
    await sessionStore().post(sessionForm.value)
  }

  props.form.session_id = props.session?.session_id
  props.form.organization_id = authStore().currentOrganization?.organization_id

  // console.log("form:::", props.form)
  // return
  coachingLogStore().post(props.form)
}

watch(
  () => props.session,
  () => {
    sessionForm.value.session_date = props.currentDate
    sessionForm.value.sessionable_id = props.oneOnOne.one_on_one_id
  },
  { immediate: true }
)

</script>