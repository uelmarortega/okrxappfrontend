<template>
    <div class="flex flex-row mt-5">
      <label class="text-[#0b153e] text-[15px] mr-2">Leaves</label>
      <div class="flex items-center" v-if="busy">
        <spinner /><span class="ml-1">Updating ...</span>
      </div>
    </div>
    <Table
      class="mt-[10px]"
      :items="employmentLeaves"
      :identifier-field="'employment_dependent_id'"
    >
      <template v-slot:header>
        <tr class="bg-gray-50">
          <th class="text-start px-4 py-3 w-[248px] text-gray-700 border font-bold">Type</th>
          <th class="text-start px-4 py-2 w-[224px] text-gray-700 border font-bold">
            Units
          </th>
          <th class="text-start px-4 py-2 w-[148px] text-gray-700 border font-bold">
            Next Accrual
          </th>

          <th class="text-start px-4 py-2 w-[224px] text-gray-700 border font-bold">
            Earned
          </th>
          <th class="text-start px-4 py-2 w-[222px] text-gray-700 border font-bold">
            Approved
          </th>
          <th class="text-start px-4 py-2 w-[222px] text-gray-700 border font-bold">
            Balance
          </th>
          <th class="text-start px-4 py-2 w-[222px] text-gray-700 border font-bold">
            Pending Approval
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="px-3 py-3 border text-base">
            <LeaveTypeForm :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
        <td class="px-3 py-3 border text-base">
            <UnitsForm :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
        <td class="px-3 py-3 border text-base">
          <NextAccrualForm :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
        <td class="px-3 py-3 border text-base">
          <EarnedForm :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
        <td class="px-3 py-3 border text-base">
          <ApprovedForm :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
        <td class="px-3 py-3 border text-base">
          <BalanceForm :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
        <td class="px-3 py-3 border text-base">
          <PeddingApproval :employmentLeave="row" @show-spiner="enableSpinner"/>
        </td>
      </template>
    </Table>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
  import 'vue-toast-notification/dist/theme-sugar.css';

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

function enableSpinner(value:any){
  busy.value = value
  if(!value){
    useToast().success('Leave has been updated successfully.',{position: 'top-right'})
  }
}


</script>
