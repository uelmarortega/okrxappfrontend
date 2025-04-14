<template>
  <div class="flex flex-col space-y-2 w-fit" v-if="integrations.length">
    <label for="team_name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
      Integration
    </label>
    <div class="space-y-1">
      <Radio v-if="isConnectedTo(ScheduleProvider.Microsoft)" name="send_to_provider" value="microsoft" v-model="form.send_to">
        Add to Microsoft Calendar
      </Radio>
      <Radio v-if="isConnectedTo(ScheduleProvider.Google)" name="send_to_provider" value="google" v-model="form.send_to">
        Add to Google Calendar
      </Radio>
    </div>
  </div>
</template>

<script setup lang="ts">
//utils
import { computed } from 'vue'

// component
import Radio from '@/components/atomic-design/atoms/Radio.vue'

// store
import { authStore } from '@/stores/auth'
import { oauthProviderStore } from '@/stores/oauth_provider'

// enum
import ScheduleProvider from '@/enum/modules/schedule/ScheduleProvider'

defineProps({
  form: {
    type: Object,
    required: true
  }
})

const integrations = computed(() => {
  return oauthProviderStore().entries.filter(provider => provider.user_id === authStore().user?.user_id)
})

function isConnectedTo(provider: string) {
  return integrations.value.find((integration) => integration.provider === provider) != null
}
</script>