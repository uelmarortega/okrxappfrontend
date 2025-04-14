<template>
  <div class="flex flex-col space-y-3 w-fit" v-if="integrations?.length">
    <label for="team_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
      Integration
    </label>
    <div class="flex flex-col space-y-3">
      <div v-if="selected_provider">
        <button type="button"
          v-if="schedule_integration?.created_by === authStore().user?.user_id"
          class="bg-white py-2 px-3 border border-red-500 text-center rounded-md hover:bg-red-500 text-base text-red-700 hover:text-white font-normal dark:bg-black-600 dark:text-white dark:border-gray-600"
          @click="removeFromProviderCalendar(selected_provider)" :disabled="selected_provider.is_busy">
          <div class="flex items-center space-x-2">
            <div>
              <img :src="selected_provider.image" class="w-5 h-5" />
            </div>
            <spinner v-if="selected_provider.is_busy" />
            <span>{{ `Remove From ${capitalize(selected_provider.name)} Calendar` }}</span>
          </div>
        </button>
        <p v-else class="text-base text-gray-500 font-normal">
          {{ `Already added to ${capitalize(selected_provider.name)} Calendar` }}
        </p>
      </div>
      <div v-else class="flex flex-col space-y-2">
        <template v-for="provider in providers" :key="provider.name">
          <Button v-if="provider.is_connected" variant="light" outline size="md"
            @click="sendToProviderCalendar(provider)" :disabled="provider.is_busy">
            <div class="flex items-center space-x-2">
              <div>
                <img :src="provider.image" class="w-5 h-5" />
              </div>
              <spinner v-if="provider.is_busy" />
              <span class="text-base text-gray-700 dark:text-white font-normal">{{ `Add To ${capitalize(provider.name)} Calendar`
                }}</span>
            </div>
          </Button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// components
import Button from '@/components/atomic-design/atoms/Button.vue'
import { Spinner } from 'flowbite-vue'

// store
import { authStore } from '@/stores/auth'
import { scheduleIntegrationStore } from '@/stores/schedule/schedule_integration'
import { oauthProviderStore } from '@/stores/oauth_provider'

// enum
import ScheduleProvider from '@/enum/modules/schedule/ScheduleProvider'

const props = defineProps({
  scheduleId: {
    type: Number,
    required: true
  }
})

const integrations = computed(() => {
  return oauthProviderStore().entries.filter(entry => entry.user_id === authStore().user?.user_id)
})

const schedule_integration = computed(() => {
  return scheduleIntegrationStore().entries.find((integration) => integration.schedule_id === props.scheduleId)
})

type ProviderType = { name: string, image: string, is_busy: boolean, is_connected: boolean }
const providers = ref<ProviderType[]>([
  {
    name: ScheduleProvider.Microsoft,
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg',
    is_busy: false,
    is_connected: integrations.value.find((integration) => integration.provider === ScheduleProvider.Microsoft) != null
  },
  {
    name: ScheduleProvider.Google,
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg',
    is_busy: false,
    is_connected: integrations.value.find((integration) => integration.provider === ScheduleProvider.Google) != null
  },
])

const selected_provider = computed(() => {
  return providers.value.find(provider => provider.name === schedule_integration.value?.provider)
})

function sendToProviderCalendar(provider: ProviderType) {
  Swal.fire({
    title: `Do you want to send this event to ${capitalize(provider.name)} calendar`,
    text: 'Are you sure?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      provider.is_busy = true
      scheduleIntegrationStore()
        .post(
          new Form({
            'schedule_id': props.scheduleId,
            'provider': provider.name
          })
        )
        .catch ((error) => {
          if (error.status === 403) {
            toast.error(`Permission not granted to add events to ${capitalize(provider.name)} calendar`)
          } else {
            toast.error(`Failed to add the event to ${capitalize(provider.name)} calendar`)
          }
        })
        .finally(() => provider.is_busy = false)
      Swal.close()
    }
  })
}

function removeFromProviderCalendar(provider: ProviderType) {
  Swal.fire({
    title: `Do you want to remove this event to ${capitalize(provider.name)} calendar`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      provider.is_busy = true
      if (schedule_integration.value?.schedule_integration_id) {
        scheduleIntegrationStore()
          .delete(schedule_integration.value.schedule_integration_id)
          .finally(() => provider.is_busy = false)
      }
      Swal.close()
    }
  })
}

function capitalize(string: string) {
  return string ? string.charAt(0).toUpperCase() + string.slice(1).toLowerCase() : '';
}
</script>