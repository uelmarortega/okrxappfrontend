<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal">Reporting Groups</h6>
    <h6 class="mb-6 font-normal text-gray-600 leading-normal">
      Select departments, teams or individuals to be included in the reporting.
    </h6>
    <div>
      <div v-if="props.form.reporters.length">
        <VReporter v-for="reporters in props.form.reporters.sort(
          (a: ReportOutReporter, b: ReportOutReporter) => a.order - b.order
        )" :reporters="reporters" :key="reporters.order" @remove="handleRemove" @move-up="sortUp"
          @move-down="sortDown" />
      </div>
      <Groups :form="form" @selected="handleSelected" />
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import Groups from './components/Groups.vue'
import VReporter from './components/Reporter.vue'

//store
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter'

//types
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter'
interface Reporter {
  children?: Array<Reporter>
  name?: string
  reporter?: any
  reporter_id: number
  reporter_type: string
  sort: number
}

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

function handleSelected(reporter: Reporter) {
  if (props.form.errors.has('reporters')) {
    props.form.errors.clear('reporters')
  }

  if (reporter.reporter_id !== null && isAlreadyAdded(reporter)) {
    return
  }

  let new_reporter = {
    ...reporter,
    report_out_id: props.form.reporters[0].report_out_id,
    order: props.form.reporters.length + 1,
    eager_loads: ['reporter', 'reporterChildren.reporter']
  }

  reportOutReporterStore()
    .post(
      new Form(new_reporter)
    )
    .then((result: any) => {
      props.form.reporters.push({ ...result })
      toast.success('Reporter Added.', {
        position: 'top-right',
      })
    })
    .catch(error => console.error(error))
}

function handleRemove(reporter: ReportOutReporter) {
  Swal.fire({
    title: `Remove ${message(reporter)}`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    showConfirmButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Confirm',
    allowOutsideClick: () => !Swal.isLoading()
  }).then((action) => {
    if (action.isConfirmed) {
      reportOutReporterStore()
        .delete(reporter.report_out_reporter_id)
        .then(() => {
          props.form.reporters = props.form.reporters
            .filter((r: ReportOutReporter) => {
              return r.report_out_reporter_id !== reporter.report_out_reporter_id
            })
            .map((reporter: ReportOutReporter, index: number) => {
              return { ...reporter, sort: index + 1 }
            })

          toast.success('Reporter successfully removed.', {
            position: 'top-right',
          })
        })
        .catch(error => console.error(error))
      Swal.close()
    }
  })
}

function sortUp(reporter: ReportOutReporter) {
  let order = reporter.order - 1
  if (order >= 1) {
    let re_sorted = props.form.reporters.map((item: ReportOutReporter) => {
      if (order === item.order) {
        return { ...item, order: order + 1 }
      } else if (item.report_out_reporter_id === reporter.report_out_reporter_id) {
        return { ...item, order }
      }
      return item
    })

    reportOutReporterStore().sort({
      sort_data: re_sorted
    }).then(() => {
      props.form.reporters = re_sorted
    })
  }
}

function sortDown(reporter: ReportOutReporter) {
  let order = reporter.order + 1
  if (order >= 1) {
    let re_sorted = props.form.reporters.map((item: ReportOutReporter) => {
      if (order === item.order) {
        return { ...item, order: order - 1 }
      } else if (item.report_out_reporter_id === reporter.report_out_reporter_id) {
        return { ...item, order }
      }
      return item
    })

    reportOutReporterStore().sort({
      sort_data: re_sorted
    }).then(() => {
      props.form.reporters = re_sorted
    })
  }
}

function message(reporter: ReportOutReporter) {
  if (reporter.reporter_type === 'user') {
    return reporter.user.profile?.full_name
  }

  if (reporter.reporter_type === 'huddle') {
    return reporter.huddle.name
  }

  if (reporter.reporter_type === 'department') {
    return reporter.department.name
  }

  return reporter.name
}

function isAlreadyAdded(reporter: Reporter) {
  if (props.form.reporters.find((current_reporter: Reporter) => current_reporter.reporter_id === reporter.reporter_id && current_reporter.reporter_type === reporter.reporter_type)) {
    return true
  }

  return false
}
</script>
