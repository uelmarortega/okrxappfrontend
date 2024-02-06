<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="text-center">
      <h1 class="text-6xl font-bold text-gray-900 mb-4">301</h1>
      <p class="text-xl text-gray-700">Redirecting to new location...</p>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  layout: 'basic',
  middleware: ['auth'],
}
</script>
<script setup lang="ts">
import { authStore } from '@/stores/auth';
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form';
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute()
const router = useRouter()

// computed
const pathMatch = computed(() => route.params.pathMatch)
const module = computed(() => pathMatch.value[0])
const organization = computed(() => authStore().user?.organizations.find(org => org.legacy_identifier == route.params.identifier))
const orgUuid = computed(() => organization.value?.uuid)

// functions
async function redirect() {
  if (!orgUuid.value) {
    return router.replace({ name: 'organization_selection' })
  }

  authStore().setCurrentOrganizationUuid(orgUuid.value)

  switch (module.value) {
    case 'huddles': {
      if (pathMatch.value[1]) {
        if (pathMatch.value[3]) {
          switch (pathMatch.value[3]) {
            case 'okrxs':
              return router.push({ name: 'huddle.main.okrxs', params: { uuid: orgUuid.value, huddle_id: pathMatch.value[1] } })
            default:
              return router.push({ name: 'huddle.main.' + pathMatch.value[3], params: { uuid: orgUuid.value, huddle_id: pathMatch.value[1] } })
          }
        } else {
          return router.push({ name: 'huddle', params: { uuid: orgUuid.value, huddle_id: pathMatch.value[1] } })
        }
      } else {
        return router.replace({ name: 'huddles.list', params: { uuid: orgUuid.value, } })
      }
    }
    case 'one-on-ones': {
      if (pathMatch.value[1]) {
        if (pathMatch.value[2]) {
          switch (pathMatch.value[2]) {
            case '1on1-room':
              return router.push({ name: 'one_on_one.main', params: { uuid: orgUuid.value, one_on_one_id: pathMatch.value[1] } })
            case 'check-in':
              return router.push({ name: 'one_on_one.check_in', params: { uuid: orgUuid.value, one_on_one_id: pathMatch.value[1] } })
            case 'scoreboards':
              return router.push({ name: 'one_on_one.okrxs', params: { uuid: orgUuid.value, one_on_one_id: pathMatch.value[1] } })
            default:
              return router.push({ name: 'one_on_one.main', params: { uuid: orgUuid.value, one_on_one_id: pathMatch.value[1] } })
          }
        } else {
          return router.push({ name: 'one_on_one.main', params: { uuid: orgUuid.value, one_on_one_id: pathMatch.value[1] } })
        }
      } else {
        return router.replace({ name: 'one_on_ones.list', params: { uuid: orgUuid.value, } })
      }
    }
    case 'win_win': {
      if (pathMatch.value[1] == 'win_win_reports') {
        if (pathMatch.value[2]) {
          return router.push({ name: 'win_win_report', params: { uuid: orgUuid.value, win_win_report_id: pathMatch.value[2] } })
        } else {
          return router.replace({ name: 'win_win_reports.list', params: { uuid: orgUuid.value, } })
        }
      } else if (pathMatch.value[1] == 'win_win_feedback_forms') {
        const tsd_feedback_form = await tsdFeedbackFormStore().find(pathMatch.value[2], {
          eager_loads: [
            'tsdFeedback'
          ]
        })
        const { data } = await winWinReportStore().get({
          params: {
            tsd_feedback_id: tsd_feedback_form.tsd_feedback_id,
          },
        })

        if (data.length > 0) {
          return router.push({ name: 'tsd_feedback_form', params: { uuid: orgUuid.value, tsd_feedback_form_id: pathMatch.value[2], win_win_report_id: data[0].win_win_report_id } })
        }
      }
      return
    }
    case 'retrospectives': {
      if (pathMatch.value[1]) {
        return router.push({ name: 'retrospective', params: { uuid: orgUuid.value, retrospective_id: pathMatch.value[1] } })
      } else {
        return router.replace({ name: 'retrospectives.list', params: { uuid: orgUuid.value, } })
      }
    }
    case 'reporting': {
      if (pathMatch.value[2]) {
        return router.push({ name: 'report_out', params: { uuid: orgUuid.value, report_out_id: pathMatch.value[2] } })
      } else {
        return router.replace({ name: 'report_outs.list', params: { uuid: orgUuid.value, } })
      }
    }
    default: {
      return router.replace({ name: 'dashboard', params: { uuid: orgUuid.value, } })
    }
  }
}

onMounted(() => {
  redirect()
})
</script>
