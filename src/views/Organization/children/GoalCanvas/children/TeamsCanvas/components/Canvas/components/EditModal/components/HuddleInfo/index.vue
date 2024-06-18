<template>
  <PerfectScrollbar class="modal-sub-sub-content">
    <div class="px-60 py-5">
      <div class="space-y-4" v-if="huddle">
          <HuddleName :form="form"/>
          <Department :form="form"/>
          <TeamName :form="form"/>
          <TeamPurpose :form="form" v-if="form.team_purpose"/>
          <Observers :form="form" :huddleId="huddle.huddle_id"/>
          <HuddleFormat :form="form"/>
          <PresentersAutoRotation :form="form"/>
          <TimeSlot :form="form" />
          <SetReportDurationperMember :form="form" />
          <SendReminder :form="form"/>
          <div class="flex w-full justify-end" @click="sumbit">
            <button class="bg-green-500 py-2 px-3 rounded-full text-white flex" >
              <CheckMark/>
              <span class="mt-[3px]">
                  {{form.busy ? 'Saving' : 'Save'}}
              </span>
            </button>
          </div>
      </div>
    </div>
  </PerfectScrollbar>
</template>
<script setup lang="ts">
//npm
import { ref, onMounted} from 'vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
//local components
import HuddleName from './components/HuddleName.vue'
import Department from './components/Department.vue'
import TeamName from './components/TeamName.vue'
import TeamPurpose from './components/TeamPurpose.vue'
import Observers from './components/ObserverList/index.vue'
import HuddleFormat from './components/HuddleFormat.vue'
import PresentersAutoRotation from './components/PresentersAutoRotation.vue'
import TimeSlot from './components/TimeSlot/index.vue'
import SetReportDurationperMember from './components/SetReportDurationperMember.vue';
import SendReminder from './components/SendReminder.vue'
import CheckMark from './components/CheckMark.vue';

// custom types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
import { huddleStore } from '@/stores/huddle/huddle';
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';

const props = defineProps({
   huddle: {
      type: Object,
      required: true
      },
})
    
const form = ref<Form>(
   new Form({
        //details
      name: null,
      team_name: null,
      team_purpose: null,
    
      department: null,
      department_id: null,
    
      task_priority_format: '1-3-5-model',
      default_report_minutes_per_member: 2,
      rotation_enabled: false,
      rotation_type: 'loop',
      rotation_frequency: 'adhoc',
      participants: [],
    
      // schedule fields
      start_time: '8:00',
      end_time: '10:00',
    
      //notifications
      enable_reminder: true,
      reminder_minutes: 15,
      allow_notes: false,
      start_automatically: false,
      notify_users: true,
    
      //frequency
      is_recurring: true,
      frequency: 'week',
      frequency_on: null,
      frequency_number: 1,
      frequency_days: [
        { alias: 'M', name: 'Monday', day_of_week: 'day-2' },
        { alias: 'T', name: 'Tuesday', day_of_week: 'day-3' },
        { alias: 'W', name: 'Wednesday', day_of_week: 'day-4' },
        { alias: 'Th', name: 'Thursday', day_of_week: 'day-5' },
        { alias: 'F', name: 'Friday', day_of_week: 'day-6' }
      ],
    })
  )


onMounted(async() => {
    form.value.name = props.huddle.name
    form.value.team_name = props.huddle.team_name
    form.value.team_purpose = props.huddle.team_purpose
    form.value.default_report_minutes_per_member = props.huddle.default_report_minutes_per_member
    form.value.task_priority_format = props.huddle.task_priority_format
    form.value.rotation_enabled = props.huddle.rotation_enabled
    form.value.rotation_type = props.huddle.rotation_type
    form.value.rotation_frequency = props.huddle.rotation_frequency


    if (props.huddle.huddle_users) {
      const participants = props.huddle.huddle_users
        .map((huddle_user: HuddleUser) => {
            return {
              ...huddle_user,
              ...huddle_user.user,
            }
        })

    form.value.update({
        participants: participants,
      })
    }

    if (props.huddle.department) {
      form.value.update({
        department: props.huddle.department,
        department_id: props.huddle.department_id
      })
    }

    if (props.huddle.schedule) {
      form.value.update({
        schedule_id: props.huddle.schedule.schedule_id,
        start_time: props.huddle.schedule.start_time,
        end_time: props.huddle.schedule.end_time,
        is_recurring: props.huddle.schedule.is_recurring,
        start_date: props.huddle.schedule.start_date,
        frequency: props.huddle.schedule.frequency,
        frequency_days: props.huddle.schedule.frequency_days,
        frequency_number: props.huddle.schedule.frequency_number,
        enable_reminder: props.huddle.schedule.enable_reminder,
        reminder_minutes: props.huddle.schedule.reminder_minutes
      })
    }
})

function sumbit(){
  huddleStore()
    .patch(
      Number(props.huddle.huddle_id),
      form.value
    )
    .then((data:any) => {
      Object.keys(data).forEach((key) => {
        if(key != 'huddle_users'){
          goalCanvasStore().topLevelTeams.find((i:any) => i.huddle_id === props.huddle.huddle_id)[key] = data[key]
        }
      })
      
      useToast().success('Huddle Group successfully updated.', {
        position: 'top-right',
      })
    })
    .catch(() => {
      useToast().error('Something went wrong.', {
        position: 'top-right',
      })
    })
}
</script>
<style scoped>
.modal-sub-sub-content{
    height: calc(99vh - 140px);
}
</style>