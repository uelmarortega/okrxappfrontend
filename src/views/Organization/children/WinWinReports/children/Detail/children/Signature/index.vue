<template>
  <div
    class="w-full h-full bg-white rounded border flex flex-col dark:bg-black-700 dark:border-gray-600"
  >
    <div class="border-b p-3 dark:border-b-gray-600">
      <div class="font-semibold text-lg dark:text-white">
        {{
          shouldScheduleNextWinWin ? 'Schedule Next WIN:WIN Review' : 'Acknowledge WIN:WIN Review'
        }}
      </div>
    </div>
    <div v-if="isLoaded" class="grow">
      <div class="h-full flex flex-col sm:p-4">
        <div class="grow flex flex-col justify-center">
          <div>
            <div class="flex justify-center items-center">
              <div
                class="text-6xl"
                :class="
                  !isAcknowledged
                    ? 'text-gray-500 dark:text-black-400'
                    : 'text-indigo-600 dark:text-white'
                "
              >
                <Fa :icon="['fal', 'file-signature']" />
              </div>
            </div>
            <div class="p-3 text-center">
              <div class="font-semibold text-lg dark:text-black-400">Acknowledgement</div>
              <div class="text-sm text-gray-500 dark:text-black-400">
                Please affix signature to indicate that both parties acknowledged this meeting.
              </div>

              <!-- ACKNOWLEDGEMENT -->
              <Acknowledgement
                :winWinReport="winWinReport"
                :member="member"
                :leader="leader"
                :form="form"
                :acknowledged="acknowledged"
                class="mt-6"
                @updateAcknowledgement="handleAcknowledgement"
              />

              <div v-if="isCurrentUserLeader">
                <div v-if="!isAcknowledged" class="text-sm text-gray-500 dark:text-black-400 mb-5">
                  WIN:WIN needs to be acknowledged by the leader and member before you can proceed
                  with completion.
                </div>
                <div class="flex justify-center mt-3">
                  <!-- <Button class="mr-2" @click="nextWinWinSchedule" :disabled="!isAcknowledged">
                    Schedule next WIN:WIN Review
                    <Fa :icon="['fal', 'arrow-right']" class="ml-1" />
                  </Button> -->
                  <Button
                    v-if="isAbleToScheduleNextWinWin"
                    :disabled="!isAcknowledged"
                    type="button"
                    color="light"
                    class="dark:!bg-black-600 dark:border-gray-600 dark:text-white"
                    @click="nextWinWinSchedule"
                  >
                    Schedule next WIN:WIN Review
                    <Fa :icon="['fal', 'arrow-right']" class="ml-1" />
                  </Button>
                  <Button
                    v-if="winWinReport.status !== 'completed'"
                    :disabled="!isAcknowledged"
                    class="ml-2"
                    type="button"
                    @click="completeWithoutNext"
                  >
                    Complete
                    <Fa :icon="['fal', 'check']" class="ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else>
      <LoaderPlaceholder />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, computed, watch } from 'vue'
import { Button } from 'flowbite-vue'
import { useRoute, useRouter } from 'vue-router'

// stores
import { userSignatureStore } from '@/stores/user_signature/user_signature'
import { userStore } from '@/stores/user'
import { acknowledgementStore } from '@/stores/acknowledgement/acknowledgement'
import { authStore } from '@/stores/auth'

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import { winWinReportStore } from '@/stores/win_win/win_win_report'

// lib
import Form from '@/lib/Form'

// enums
import Model from '@/enum/modules/Model'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import Acknowledgement from './Acknowledgement/index.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})

// state
const shouldScheduleNextWinWin = ref()
const isLoaded = ref(false)
const router = useRouter()
const route = useRoute()
const member = computed(() =>
  userStore().entries.find((user) => user.user_id === props.winWinReport.user_id)
)
const leader = computed(() =>
  userStore().entries.find((user) => user.user_id === props.winWinReport.facilitator_id)
)
const isCurrentUserLeader = computed(
  () => authStore().user_id === props.winWinReport.facilitator_id
)
const memberAndLeader = computed(() => {
  const combinedUsers = []
  if (member.value) combinedUsers.push(member.value)
  if (leader.value) combinedUsers.push(leader.value)
  return combinedUsers
})
const isAbleToScheduleNextWinWin = computed(() => {
  const siblings = winWinReportStore()
    .entries.filter(
      (i) =>
        i.parent_id === props.winWinReport.parent_id &&
        i.win_win_report_id != props.winWinReport.win_win_report_id &&
        i.parent_id != null
    )
    .sort((a, b) => a.win_win_report_id - b.win_win_report_id)

  console.log(
    'props.winWinReport.child_count === 0 && props.winWinReport.parent_id == null',
    props.winWinReport.child_count,
    props.winWinReport.parent_id
  )
  console.log('siblings', siblings)
  console.log(
    'siblings[siblings.length - 1].win_win_report_id === props.winWinReport.win_win_report_id',
    siblings[siblings.length - 1]?.win_win_report_id,
    props.winWinReport.win_win_report_id
  )
  return (
    (props.winWinReport.child_count === 0 && props.winWinReport.parent_id == null) ||
    (siblings.length === 0 && props.winWinReport.parent_id != null) ||
    siblings[siblings.length - 1]?.win_win_report_id === props.winWinReport.win_win_report_id
  )
})

const acknowledged = computed(() => {
  return acknowledgementStore().entries.filter(
    (i: any) =>
      i.acknowledgeable_id === props.winWinReport?.win_win_report_id &&
      i.acknowledgeable_type === Model.WinWinReport
  )
})

const isAcknowledged = computed(() => {
  if (!acknowledged.value) {
    return false
  }
  // Find the acknowledgment entry for the member
  const memberAcknowledgment = acknowledged.value.find(
    (entry: any) => entry.user_id === member.value?.user_id
  )
  const leaderAcknowledgment = acknowledged.value.find(
    (entry: any) => entry.user_id === leader.value?.user_id
  )
  return (
    (memberAcknowledgment?.acknowledged || false) && (leaderAcknowledgment?.acknowledged || false)
  )
})

const form = ref(
  new Form({
    organization_id: null,
    acknowledgeable_type: null,
    acknowledgeable_id: null,
    user_id: null,
    acknowledged: null
  })
)

// functions
async function fetch() {
  return winWinReportStore()
    .find(props.winWinReport.win_win_report_id, {
      eager_loads: ['parent.children']
    })
    .then(() => {
      isLoaded.value = true
    })
    .catch(() => {
      isLoaded.value = true
    })
}

function nextWinWinSchedule() {
  router.push({
    name: 'win_win_report.complete',
    params: { win_win_report_id: props.winWinReport.win_win_report_id },
    query: { schedule_next: 'true' }
  })
}

function completeWithoutNext() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'You are about to complete this WIN:WIN Review without scheduling the next one.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return completeWinWin()
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('WIN:WIN Review Completed', 'success')
      router.push({
        name: 'win_win_report.huddle_statistics'
      })
    }
  })
}

function completeWinWin() {
  winWinReportStore()
    .patch(
      props.winWinReport.win_win_report_id,
      new Form({
        status: 'completed'
      })
    )
    .catch(() => {
      toast.error('Failed to complete Win:Win.', {
        position: 'top-right'
      })
    })
}

// re-initialized signature here - ensuring it is loaded inside
function fetchUserSignature() {
  userSignatureStore().isLoading = true
  userSignatureStore()
    .get({
      params: {
        user_ids: [...memberAndLeader.value.map((i) => i.user_id)]
      }
    })
    .then(() => {
      userSignatureStore().isLoading = false
    })
}

async function handleStore() {
  ;(form.value.organization_id = authStore().currentOrganization?.organization_id),
    (form.value.acknowledgeable_type = Model.WinWinReport),
    (form.value.acknowledgeable_id = props.winWinReport?.win_win_report_id),
    (form.value.acknowledged = 1),
    await acknowledgementStore()
      .post(form.value)
      .then(() => {
        form.value.busy = false
      })
}

function handleAcknowledgement(user_id: number, acknowledgement_id: number) {
  // set user_id
  form.value.user_id = user_id

  // Check if the user_id exists in the acknowledged computed property
  const userAcknowledgment = acknowledged.value.find((entry: any) => entry.user_id === user_id)

  if (userAcknowledgment && acknowledgement_id) {
    form.value.busy = true

    acknowledgementStore()
      .patch(Number(acknowledgement_id), new Form({ ...form.value }))
      .then(() => {
        form.value.busy = false
      })
  } else {
    handleStore()
  }
}

onMounted(async () => {
  acknowledgementStore().listen(props.winWinReport?.win_win_report_id, Model.WinWinReport)
  userSignatureStore().listen(member.value?.user_id || 0)

  await fetch()
  fetchUserSignature()

  if (route.query.schedule_next) {
    shouldScheduleNextWinWin.value = true
  }

  if (acknowledged.value) {
    form.value.fill(acknowledged.value)
  } else {
    form.value.acknowledgeable_type = Model.WinWinReport
    form.value.acknowledgeable_id = props.winWinReport?.win_win_report_id
    form.value.user_id = member.value?.user_id
  }
})

watch(
  () => acknowledged.value,
  () => {
    if (acknowledged.value) {
      form.value.fill(acknowledged.value)
    } else {
      form.value.acknowledgeable_type = Model.WinWinReport
      form.value.acknowledgeable_id = props.winWinReport?.win_win_report_id
      form.value.user_id = member.value?.user_id
    }
  },
  { deep: true }
)
</script>
