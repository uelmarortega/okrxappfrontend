<template>
  <div class="flex flex-col space-y-1 w-fit" v-if="integrations?.length">
    <label for="team_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
      Integration
    </label>
    <YesNoToggle v-if="integrations.find(i => i.provider == 'microsoft') != null" v-model="sendToMicrosoftCalendar" label="Send To Microsoft Calendar" />
  </div>
</template>

<script setup lang="ts">
// component
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'

// store
import { authStore } from '@/stores/auth'
import { oauthProviderStore } from '@/stores/oauth_provider';

//utils
import { computed } from 'vue';

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['update:modelValue'])

const integrations = computed(() => {
  return oauthProviderStore().entries.filter(entry => entry.user_id === authStore().user?.user_id)
})

const sendToMicrosoftCalendar = computed({
  get() {
    return props.modelValue
  },
  set(is_checked) {
    emit('update:modelValue', is_checked)
  }
})
</script>