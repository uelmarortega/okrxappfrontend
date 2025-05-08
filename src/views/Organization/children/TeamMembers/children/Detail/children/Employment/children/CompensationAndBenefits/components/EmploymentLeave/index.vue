<template>
    <div class="flex flex-row mt-5">
      <label class="text-[#0b153e] text-[15px] mr-2 dark:text-black-400">Leaves</label>
      <div class="flex items-center" v-if="busy">
        <spinner /><span class="ml-1">Updating ...</span>
      </div>
    </div>
    <Table
      class="mt-[10px] dark:bg-black-900"
      :items="employmentLeaves"
      :identifier-field="'employment_dependent_id'"
    >
      <template v-slot:header>
        <tr class="bg-gray-50 dark:bg-black-700 dark:text-black-400">
          <th class="text-start px-4 py-3 w-[248px] text-gray-700 border font-bold dark:text-black-400 dark:border-gray-700">Type</th>
          <th class="text-start px-4 py-2 w-[224px] text-gray-700 border font-bold dark:text-black-400 dark:border-gray-700">
            Units
          </th>
          <th class="text-start px-4 py-2 w-[148px] text-gray-700 border font-bold dark:text-black-400 dark:border-gray-700">
            Next Accrual
          </th>

          <th class="text-start px-4 py-2 w-[224px] text-gray-700 border font-bold dark:text-black-400 dark:border-gray-700">
            Earned
          </th>
          <th class="text-start px-4 py-2 w-[222px] text-gray-700 border font-bold dark:text-black-400 dark:border-gray-700">
            Approved
          </th>
          <th class="text-start px-4 py-2 w-[222px] text-gray-700 border font-bold dark:text-black-400 dark:border-gray-700">
            Balance
          </th>
          <th class="text-start px-4 py-2 w-[222px] text-gray-700 border font-bold dark:text-black-400 dark:border-gray-700">
            Pending Approval
          </th>
        </tr>
      </template>
      <template v-slot:body="row" v-if="enablePermission">
        <td class="px-3 py-3 border text-base dark:border-gray-700">
            <LeaveTypeForm :employmentLeave="row" @show-spiner="enableSpinner" />
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700">
            <UnitsForm :employmentLeave="row" @show-spiner="enableSpinner"
              v-if="usePermission().hasPermission('Team Members.update-all')"/>
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700">
          <NextAccrualForm :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700">
          <EarnedForm :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700">
          <ApprovedForm :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700">
          <BalanceForm :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700">
          <PeddingApproval :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
      </template>
      <template v-slot:body="row" v-else>
        <td class="px-3 py-3 border text-base dark:border-gray-700 h-[70px] w-[25%]">
          <span>{{ row.leave_type }}</span>
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700">
          <span>{{ row.units[0].toUpperCase() + row.units.slice(1) }}</span>
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700">
          <span>{{ format(new Date(row.next_accrual), 'dd MMM yyyy') }}</span>
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700 w-[5%]">
          <span>{{ row.earned }}</span>
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700 w-[5%]">
          <span>{{ row.approved }}</span>
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700 w-[5%]">
          <span>{{ row.balance }}</span>
        </td>
        <td class="px-3 py-3 border text-base dark:border-gray-700">
          <span>{{ row.pending_approval }}</span>
        </td>
      </template>
    </Table>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, computed } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
import { format } from 'date-fns'

// atom components
import Table from '@/components/atomic-design/atoms/Table.vue'

//related components
import LeaveTypeForm from './components/LeaveType.vue'
import UnitsForm from './components/Units.vue'
import NextAccrualForm from './components/NextAccrual.vue'
import EarnedForm from './components/Earned.vue'
import ApprovedForm from './components/Approved.vue'
import BalanceForm from './components/Balance.vue'
import PeddingApproval from './components/PendingApproval.vue'

//type
import type { User } from '@/types/User/User'
import type { EmploymentLeave } from '@/types/Employment/EmploymentLeave'
  //use
  import usePermission from '@/composables/usePermission'




defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  },
  employmentLeaves: {
    type: Array as PropType<EmploymentLeave[]>,
    default: null
  }
})

const busy = ref(false)

const enablePermission = computed(() => {
  return usePermission().hasPermission('Team Members.update-all')
})

function enableSpinner(value:any){
  busy.value = value
  if(!value){
    useToast().success('Leave has been updated successfully.',{position: 'top-right'})
  }
}


</script>
