<template>
  <div class="p-4">
    <pre>dsdsd{{ coachingLog }}</pre>
    <div class="container" v-if="oneOnOne">
      <div class="text-lg font-semibold mb-5">Coaching</div>
      <div class="mb-3">
        <div class="content">
          <div class="flex flex-wrap">
            <div class="mb-3 w-full md:w-1/2 pr-2">
              <LogNo :oneOnOne="oneOnOne" :session="session" :form="form" :currentDate="currentDate" />
            </div>
            <div class="mb-3 w-full md:w-1/2 pl-2">
              <Period :oneOnOne="oneOnOne" :form="form" />
            </div>
          </div>
        </div>
      </div>

      <div class="mb-3">
        <div class="content">
          <div class="flex flex-wrap">
            <div class="mb-3 w-full md:w-1/2 pr-2">
              <Purpose :form="form" :oneOnOne="oneOnOne" />
            </div>
            <div class="mb-3 w-full md:w-1/2 pl-2">
              <ActionItem :form="form" :oneOnOne="oneOnOne" />
            </div>
          </div>
        </div>
      </div>

      <div class="mb-3" v-if="form.purpose == 'performance_improvement_plan'">
        <div class="content">
          <div class="flex flex-wrap">
            <div class="mb-3 w-full md:w-1/2 pr-2">
              <div class="space-y-2">

                <label for="employee_movement_form_number"
                  class="text-[.875rem] leading-normal text-gray-600 font-normal">
                  Employee Movement Form Number
                </label>

                <FormInput class="grow" inputClass="text-sm" :form="form" field="employee_movement_form_number" />
              </div>
            </div>
          </div>
        </div>
      </div>


      <div class="mb-3">
        <div class="space-y-2">

          <label for="topics_discussed" class="text-[.875rem] leading-normal text-gray-600 font-normal">
            Topics Discussed
          </label>

          <FormTextarea :form="form" id="desired_results" field="topics_discussed"
            placeholder="What is our agenda/concern/issue/challenges" />
        </div>
      </div>

      <div class="mb-3">
        <div class="space-y-2">

          <label for="desired_results" class="text-[.875rem] leading-normal text-gray-600 font-normal">
            Desired Results
          </label>

          <FormTextarea :form="form" id="desired_results" field="desired_results"
            placeholder="What do we expect from this session?" />
        </div>
      </div>

      <div class="mb-3">
        <div class="space-y-2">

          <label for="team_member_response" class="text-[.875rem] leading-normal text-gray-600 font-normal">
            Team Member's Response
          </label>

          <FormTextarea :form="form" id="team_member_response" field="team_member_response"
            placeholder="What are the expectations set by the team member? What is his/her perspective?" />
        </div>
      </div>

      <div class="mb-7">
        <div class="space-y-2">

          <label for="coach_feedback" class="text-[.875rem] leading-normal text-gray-600 font-normal">
            Coach's Feedback
          </label>

          <FormTextarea :form="form" id="coach_feedback" field="coach_feedback"
            placeholder="Comments or feedback from the coach" />
        </div>
      </div>

      <!-- NEXT SESSION -->
      <NextSession :form="form" :oneOnOne="oneOnOne" />

      <!-- ACKNOWLEDGEMENT -->


    </div>
    <div v-else class="absolute-center text-center">
      <LoaderPlaceholder />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted } from 'vue'
import { format, parseISO } from 'date-fns'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// stores
import { sessionStore } from '@/stores/session/session'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { coachingLogStore } from '@/stores/macro/coaching_log'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { authStore } from '@/stores/auth'

// lib
import Form from '@/lib/Form'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

// relative components
import LogNo from './components/LogNo.vue'
import Period from './components/Period.vue'
import Purpose from './components/Purpose.vue'
import ActionItem from './components/ActionItem.vue'
import NextSession from './components/NextSession.vue'
import { useDebounce } from '@vueuse/core'




const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  currentDate: {
    type: String,
    required: true
  },
})

const view = ref('overview')
const isLoading = ref(false)

// computed
const session = computed(() =>
  sessionStore().entries.find((i: any) =>
    i.sessionable_id == props.oneOnOne.one_on_one_id && format(parseISO(i.session_date), 'y-LL-dd') == props.currentDate
  )
)

const coachingLog = computed(() => {
  // if (session) {
  return coachingLogStore().entries.find(i => i.session_id == session.value?.session_id || session.value?.coaching_log)
  // }
})


// const handleEditedTopics = useDebounce((name: string) => {
//   handleChange({ name })
// }, 700)


const oneOnOneUsers = computed<OneOnOneUser[]>(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)

const form = ref(new Form({
  session_id: null,
  topics_discussed: null,
  desired_results: null,
  team_member_response: null,
  coach_feedback: null,

  coaching_period_start_date: null,
  coaching_period_end_date: null,
  action_item: null,
  employee_movement_form_number: null,
  set_next_schedule: null,

  leader_id: null,
  member_id: null
}))


// function fetchLog() {
//   isLoading.value = true
//   coachingLogStore().get({
//     params: {
//       session_id: session.value?.session_id,
//       organization_id: authStore().currentOrganization?.organization_id,
//     }
//   }).then((data) => {
//     isLoading.value = false
//     console.log("data fetch:::", data)
//   })
// }

// const handleChange = useDebounce((description: string) => {
//   updateCoachingLog({ description })
// }, 700)



// function handleChange(details: {}) {
//   coachingLogStore()
//     .patch(Number(coachingLog?.value?.coaching_log_id),
//       new Form({ ...details }))
//     .then(() => {
//     })
//     .catch(error => console.error(error))
// }



function fetchSession() {
  sessionStore().get({
    params: {
      sessionable_id: props.oneOnOne.one_on_one_id,
      sessionable_type: 'one_on_one',
      session_id: 13184,
      has_relationship_not_null: 'coachingLog'
    }
  }).then((data) => {
    console.log("data:::", data)
  })
}


onMounted(() => {
  // fetchLog()
  // fetchSession()
  form.value.leader_id = oneOnOneUsers.value.find((i: any) => i.role == 'leader')?.user_id
  form.value.member_id = oneOnOneUsers.value.find((i: any) => i.role == 'member')?.user_id
})
</script>