<template>
  <div>
    <Create 
      :menus="menuItems" 
      :module-name="moduleName" 
      :module-list="moduleList" 
      :form="form" 
      :store="reportOutStore()"
      @successful="handleSuccess" 
    />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, provide } from 'vue'
import Form from '@/lib/Form'
import { authStore } from '@/stores/auth'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'
import { format, getQuarter, getYear } from 'date-fns'

//store
import { reportOutStore } from '@/stores/report_out/report_out'
import { useRouter } from 'vue-router'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'
import type { ReportOut } from '@/types/ReportOut/ReportOut'

const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([
  {
    name: 'General',
    link: 'report_outs.create.general',
    fields: ['name', 'coverage', 'start_date', 'start_time', 'end_time']
  },
  {
    name: 'Reporting Group',
    link: 'report_outs.create.reporting_groups',
    fields: ['reporters']
  },
  {
    name: 'Collaborators',
    link: 'report_outs.create.collaborators',
    fields: ['collaborators']
  }
])

const router = useRouter()
const moduleName = ref('Report Out')
const moduleList = ref('report_outs.list')

provide('report_out', {
  selected_reporters: ref([]),
  sort: ref(1)
})

const form: any = ref(
  new Form({
    //details
    name: null,
    coverage: {
      coverage: 'quarter',
      quarter: getQuarter(new Date()),
      month: format(new Date(), 'MMMM'),
      year: getYear(new Date())
    },

    // schedule fields
    start_date: format(new Date(), 'yyyy-MM-dd'),
    start_time: start_time,
    end_time: end_time,
    send_to: {
      microsoft: false,
      google: false,
    },

    reporters: [],

    collaborators: [
      {
        user_id: authStore().user?.user_id,
        permission: 'write',
        role: 'owner',
        user: authStore().user
      }
    ]
  })
)

function handleSuccess(report_out: ReportOut) {
  toast.success('Report Out successfully created.', {
    position: 'top-right',
  })
  router.push({ name: 'report_outs.wins', params: { report_out_id: report_out.report_out_id } })
}
</script>
