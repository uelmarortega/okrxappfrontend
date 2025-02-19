<template>
  <div>
    <Update :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :title="title" :form="form"
      :show-save-button="false" @delete="handleDelete" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { onBeforeMount, ref } from 'vue'
import Form from '@/lib/Form'

//store
import { reportOutStore } from '@/stores/report_out/report_out'
import { useRouter, useRoute } from 'vue-router'
import { scheduleIntegrationStore } from '@/stores/schedule/schedule_integration'

// common components
import Update from '@/components/atomic-design/molecules/Update/index.vue'

const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([
  {
    name: 'General',
    link: 'report_outs.edit.general',
    fields: ['name', 'coverage', 'start_date', 'start_time', 'end_time']
  },
  {
    name: 'Reporting Group',
    link: 'report_outs.edit.reporting_groups',
    fields: ['reporters']
  },
  {
    name: 'Collaborators',
    link: 'report_outs.edit.collaborators',
    fields: ['collaborators']
  }
])

const route = useRoute()
const router = useRouter()
const moduleName = ref('Report Out')
const moduleList = ref('report_outs.list')
const title = ref('Report Out')

const form: any = ref(
  new Form({
    //details
    report_out_id: null,
    name: null,
    coverage: {},

    // schedule fields
    schedule_id: null,
    start_date: '',
    start_time: '',
    end_time: '',

    reporters: [],

    collaborators: []
  })
)

function fetchReportOut() {
  reportOutStore()
    .find(route.params.report_out_id.toString(), {
      eager_loads: [
        'reportOutCollaborators.user.profile',
        'reportOutCollaborators.user.positions',
        'reportOutReporters.reporter',
        'schedule.scheduleIntegration'
      ]
    })
    .then((report_out: any) => {
      form.value.update({
        name: report_out.name,
        coverage: report_out.coverage,
        report_out_id: report_out.report_out_id
      })

      if (report_out.schedule) {
        form.value.update({
          schedule_id: report_out.schedule.schedule_id,
          start_date: report_out.schedule.start_date,
          start_time: report_out.schedule.start_time,
          end_time: report_out.schedule.end_time,
        })
      }

      if (report_out.report_out_reporters) {
        form.value.reporters = report_out.report_out_reporters.reduce((acc: any, obj: any) => {
          let parent = report_out.report_out_reporters.find((item: { report_out_reporter_id: number }) => item.report_out_reporter_id === obj.parent_id)

          if (parent) {
            parent.children ? parent.children.push(obj) : parent.children = [obj];
          } else {
            acc.push(obj);
          }

          return acc
        }, [])
      }

      if (report_out.report_out_collaborators) {
        form.value.collaborators = report_out.report_out_collaborators
      }
    })
    .catch(error => console.error('failed fetching report out', error))
}

function handleDelete() {
  Swal.fire({
    title: `You are about to archive ${form.value.name}.`,
    text: 'This Report Out will be archived and can be restored later.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      reportOutStore()
        .delete(Number(route.params.report_out_id))
        .then(() => {
          scheduleIntegrationStore().clear()
          router.push({ name: 'report_outs' })
        })
      Swal.close()
    }
  })
}

onBeforeMount(() => fetchReportOut())
</script>
