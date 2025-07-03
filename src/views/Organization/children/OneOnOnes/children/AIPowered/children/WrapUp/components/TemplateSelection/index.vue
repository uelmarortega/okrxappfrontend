<template>
  <div class="h-full">
    <div class="p-4 flex h-full flex-col">
      <div class="pb-5">
        <div class="flex items-center text-md mb-2">
          <div class="flex items-center mr-auto dark:text-white">
            <Fa :icon="['fas', 'sparkles']" class="text-primary mr-3 dark:text-white" />
            Choose Your Post-Meeting Report Template
          </div>
        </div>
        <div class="text-sm dark:text-black-400">
          Select the type of report that best fits your needs: a
          <span class="font-semibold">Standard/Regular Report</span> for routine insights or an
          <span class="font-semibold">Urgent Report</span> for immediate action.
        </div>
      </div>
      <div class="grow flex justify-center flex-col">
        <div class="flex flex-col items-center" v-for="(template, index) in templates" :key="template.type">
          <div
            class="relative w-full max-w-md p-4 mb-4 rounded-lg border cursor-pointer hover:bg-blue-50 hover:shadow-md dark:border-gray-600 dark:hover:bg-black-600"
            :class="{ 'bg-blue-50 shadow-md': selectedTemplate === template.type }"
            @click="templateConfirmation(template)">
            <div v-if="selectedTemplate === template.type" class="absolute top-2 left-2">
              <Fa :icon="['fas', 'check-circle']" class="text-success checked-mark text-md" v-tippy="'Saved layout'" />
            </div>
            <div class="absolute top-2 right-3 border-none focus:outline-none" @click.stop="template.previewFunction">
              <Fa :icon="['fas', 'eye']" class="text-primary focus:outline-none dark:text-white" v-tippy="'Preview Template'" />
            </div>
            <div class="flex flex-col items-center text-center">
              <div class="mb-4">
                <img :src="`/images/insights/${template.icon}.svg`" />
              </div>
              <h3 class="text-lg font-semibold dark:text-white">{{ template.title }}</h3>
              <p class="text-sm mt-2 dark:text-black-400">{{ template.description }}</p>
            </div>
          </div>

          <!-- Show the "OR" divider only between the items, not after the last one -->
          <div v-if="index < templates.length - 1" class="flex items-center w-full max-w-md my-4 pb-3">
            <div class="flex-grow border-t border-gray-300 dark:border-t-gray-600"></div>
            <span class="mx-2 text-base dark:text-black-400">OR</span>
            <div class="flex-grow border-t border-gray-300 dark:border-t-gray-600"></div>
          </div>
        </div>
      </div>
    </div>
    <ReportTypeModal ref="reportTypeModal" :template="passableTemplate" @use-template="templateConfirmation"
      :one-on-one="oneOnOne" :session="session" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// relative components
import ReportTypeModal from './components/ReportTypeModal.vue'
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { sessionStore } from '@/stores/session/session'
import SessionPostMeetingTemplate from '@/enum/modules/session/SessionPostMeetingTemplate'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

const selectedTemplate = ref()
const passableTemplate = ref()
const reportTypeModal = ref<InstanceType<typeof ReportTypeModal>>()

function templateConfirmation(templateType: any) {
  if (props.oneOnOne.deleted_at) {
    return
  }

  Swal.fire({
    title: `You are about to select ${templateType.title}.`,
    text: 'This template will be selected and cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      selectTemplate(templateType)
    }
  })
}

function selectTemplate(templateType: any) {
  const form = new Form({
    post_meeting_template: SessionPostMeetingTemplate.Urgent
  })
  selectedTemplate.value = templateType.type

  reportTypeModal.value?.hide()

  if (templateType.type == 'urgent') {
    aiInsightStore()
      .generatePostMeetingInsightUsingUrgentTemplate(props.session.session_id)
      .then(() => {
        const pmi_status = JSON.parse(props.session.pmi_status || {})
        pmi_status.urgent_report = 'in-progress'

        sessionStore().insert({
          ...props.session,
          pmi_status: JSON.stringify(pmi_status)
        })
      })
  } else {
    form.post_meeting_template = SessionPostMeetingTemplate.Standard
  }

  sessionStore().patch(props.session.session_id, form, null, true)
}

function previewStandard() {
  if (props.oneOnOne.deleted_at) {
    return
  }
  
  passableTemplate.value = templates[0]
  reportTypeModal.value?.show()
}

function previewUrgent() {
  if (props.oneOnOne.deleted_at) {
    return
  }
  
  passableTemplate.value = templates[1]
  reportTypeModal.value?.show()
}

// Array of template options
const templates = [
  {
    type: 'standard',
    title: 'Standard/Regular Report',
    description:
      'Routine performance and morale summary, highlighting key meeting insights and action items.',
    icon: 'standard',
    previewFunction: previewStandard,
    insights: [
      {
        label: 'Topics Discussed',
        placeholder:
          'Placeholder: Summary of key points discussed, including performance, workload, collaboration items.'
      },
      {
        label: 'Key Insights',
        subitems: [
          {
            label: 'Performance',
            placeholder: `Placeholder: Overview of team member's project performance and milestones.`
          },
          {
            label: 'Morale',
            placeholder: `Placeholder: Team member's morale and sentiment during the review period.`
          }
        ]
      },
      {
        label: 'OKRx Scoreboard Insights',
        placeholder: 'Placeholder: Performance related to OKRx or other measurable goals'
      },
      {
        label: 'Clear-A-Path Items',
        placeholder: 'Placeholder: Issues needing help from the leader.'
      },
      {
        label: 'Next Steps',
        subitems: [
          {
            label: 'Recommendations',
            placeholder: `Placeholder: Specific recommendations for the team member's growth.`
          },
          {
            label: 'Morale',
            placeholder: `Placeholder: Team member's morale and sentiment during the review period.`
          }
        ]
      }
    ]
  },
  {
    type: 'urgent',
    title: 'Urgent Report',
    icon: 'urgent',
    description:
      'Addresses critical issues needing immediate attention, focusing on quick resolution.',
    previewFunction: previewUrgent,
    insights: [
      {
        label: 'Areas for Improvement',
        placeholder:
          'Placeholder: Specific performance areas the team member needs to focus on improving.'
      },
      {
        label: 'Actions Taken',
        placeholder:
          'Placeholder: Steps that have already been implemented to address performance issues.'
      },
      {
        label: `Way Forward and Team Member's Commitment`,
        placeholder: `Placeholder: Detailed plan for how the team member will improve, including specific actions they've committed to.`
      },
      {
        label: `Support & Resources Needed`,
        placeholder: `Placeholder: Outline of resources or support required to assist the team member in improving their performance.`
      },
      {
        label: `Timeline and Follow-Up`,
        placeholder: `Placeholder: Defined timelines for tracking improvement and ensuring accountability for progress.`
      }
    ]
  }
]
</script>
