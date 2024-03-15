<template>
  <div class="flex flex-col space-y-1 w-fit" v-if="integrations?.find(i => i.provider == 'microsoft') != null">
    <label for="team_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
      Integration
    </label>
    <Button v-if="isNotSentToProviderCalendar('microsoft')" variant="light" outline size="md" @click="sendToMicrosoftCalendar" :disabled="is_busy">
      <div class="flex items-center space-x-2">
        <div>
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg" class="w-5 h-5" />
        </div>
        <spinner v-if="is_busy"/>
        <span class="text-base text-gray-700 font-normal">Send To Microsoft Calendar</span>
      </div>
    </Button>
    <button 
      v-else
      type="button" 
      class="bg-white py-2 px-3 border border-red-500 text-center rounded-md hover:bg-red-500 text-base text-red-700 hover:text-white font-normal" 
      @click="removeFromMicrosoftCalendar" 
      :disabled="is_busy"
    >
      <div class="flex items-center space-x-2">
        <div>
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg" class="w-5 h-5" />
        </div>
        <spinner v-if="is_busy"/>
        <span>Remove From Microsoft Calendar</span>
      </div>
    </button>
  </div>
</template>

<script setup lang="ts">
//components
import Button from '@/components/atomic-design/atoms/Button.vue'
import { Spinner } from 'flowbite-vue'

// store
import { authStore } from '@/stores/auth'
import { scheduleIntegrationStore } from '@/stores/schedule/schedule_integrations'

//util
import { computed, ref} from 'vue'
import { oauthProviderStore } from '@/stores/oauth_provider'

const props = defineProps({
  scheduleId: {
    type: Number,
    required: true
  }
})

const is_busy = ref(false)
const integrations = computed(() => {
  return oauthProviderStore().entries.filter(entry => entry.user_id === authStore().user?.user_id)
})

const schedule_integrations = computed(() => {
  return scheduleIntegrationStore().entries.filter((integration) => integration.schedule_id === props.scheduleId)
})

const microsoft_event = computed(() => {
  return schedule_integrations.value?.find((integration: any) => integration.provider === 'microsoft')
})

function isNotSentToProviderCalendar(provider: string) {
  if (!schedule_integrations.value?.length) {
    return true;
  }

  return schedule_integrations.value?.find((integration: any) => integration.provider === provider) == null
}

function sendToMicrosoftCalendar() {
  Swal.fire({
    title: 'Do you want to send this schedule to Microsoft calendar',
    text: 'Are you sure?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      is_busy.value = true
      scheduleIntegrationStore()
        .post(
          new Form({
            'schedule_id': props.scheduleId,
            'provider': 'microsoft'
          })
        )
        .then((scheduleIntegration: any) => {
          scheduleIntegrationStore().entries.push(scheduleIntegration)
        })
        .finally(() => is_busy.value = false)
      Swal.close()
    }
  })
}

function removeFromMicrosoftCalendar() {
  Swal.fire({
    title: 'Do you want to remove this schedule to Microsoft calendar',
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      is_busy.value = true
      if (microsoft_event.value) {
        scheduleIntegrationStore()
          .delete(microsoft_event.value.schedule_integration_id)
          .then(() => {
            scheduleIntegrationStore().entries = scheduleIntegrationStore().entries.filter(entry => entry.schedule_integration_id !== microsoft_event.value?.schedule_integration_id)
          })
          .finally(() => is_busy.value = false)
      }
      Swal.close()
    }
  })
}
</script>