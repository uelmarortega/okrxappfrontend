<template>
  <div class="flex flex-col space-y-3 w-fit" v-if="integrations.length">
    <label for="team_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
      Integration
    </label>
    <YesNoToggle v-if="isConnectedTo(ScheduleProvider.Microsoft)" v-model="form.send_to.microsoft" label="Add To Microsoft Calendar" />
    <YesNoToggle v-if="isConnectedTo(ScheduleProvider.Google)" v-model="form.send_to.google" label="Add To Google Calendar" />
  </div>
</template>

<script setup lang="ts">
//utils
import { computed } from 'vue'

// component
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'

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