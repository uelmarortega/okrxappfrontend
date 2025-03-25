<template>
  <div class="flex items-center justify-end">
    <JoinBtn :sessionableId="reportOut.report_out_id" :sessionableType="Model.ReportOut" isNotRecurring hideStatus
      sessionName="Report Out" />
    <router-link :to="{ name: 'report_out', params: { report_out_id: reportOut.report_out_id } }"
      class="whitespace-nowrap border px-[0.5rem] py-[0.15rem] rounded text-primary bg-white ml-2 font-medium !text-[12px] dark:bg-black-600 dark:border-gray-600 dark:text-white">
      View
      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
    </router-link>
    <Popper v-if="isOptionsVisible" trigger="click-to-toggle">
      <template #trigger>
        <div
          class="px-3 py-1 ml-2 cursor-pointer rounded border bg-white dark:bg-black-600 dark:border-gray-600 dark:text-white">
          <Fa :icon="['fas', 'ellipsis-v']" />
        </div>
      </template>
      <template #default="{ close }">
        <div class="py-1 min-w-[200px] text-sm dark:text-white">
          <list-group-item v-if="isAbleToEdit" @click="edit(); close();" class="hover:text-primary">
            <template #prefix>
              <Fa :icon="['fal', 'pen']"></Fa>
            </template>
            Edit
          </list-group-item>
          <list-group-item v-if="isAbleToDelete" @click="remove(); close();" class="border-b-0 hover:text-danger">
            <template #prefix>
              <Fa :icon="['fal', 'archive']"></Fa>
            </template>
            Archive
          </list-group-item>
        </div>
      </template>
    </Popper>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';
import { useRouter } from 'vue-router';
import { ListGroupItem } from 'flowbite-vue'

// types
import type { ReportOut } from '@/types/ReportOut/ReportOut';
import useReportOut from '@/composables/utils/ReportOut/useReportOut';

// stores
import { reportOutStore } from '@/stores/report_out/report_out';

// enums
import Model from '@/enum/modules/Model';

// common components
import JoinBtn from '@/components/atomic-design/molecules/Session/JoinBtn/index.vue';
import Popper from '@/components/atomic-design/atoms/Popper.vue';

const props = defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  }
})

// state
const router = useRouter()
const emits = defineEmits(['removed'])

// computed
const isOptionsVisible = computed(() => isAbleToEdit.value || isAbleToDelete.value)
const isAbleToEdit = computed(() => useReportOut().checkIfAuthCanEdit(props.reportOut))
const isAbleToDelete = computed(() => useReportOut().checkIfAuthCanDelete(props.reportOut))

// methods
function edit() {
  router.push({ name: 'report_outs.edit', params: { report_out_id: props.reportOut.report_out_id } })
}
function remove() {
  Swal.fire({
    title: `You are about to archive ${props.reportOut.name}.`,
    text: 'This Report Out will be archived and can be restored later.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return reportOutStore().delete(props.reportOut.report_out_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('removed')
      Swal.fire('Archived!', 'Report Out Archived.', 'success')
    }
  })
}
</script>
