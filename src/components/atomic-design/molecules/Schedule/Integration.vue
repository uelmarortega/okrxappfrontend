<template>
  <div class="flex flex-col space-y-1 w-56" v-if="integrations?.length">
    <label for="team_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
      Integration
    </label>
    <YesNoToggle v-if="integrations.find(i => i.provider == 'microsoft') != null" v-model="sendToMicrosoftTeam" label="Send To Microsoft Teams" />
  </div>
</template>

<script setup lang="ts">
// component
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'

// store
import { authStore } from '@/stores/auth'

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
  return authStore().user?.oauth_providers
})

const sendToMicrosoftTeam = computed({
  get() {
    return props.modelValue
  },
  set(is_checked) {
    emit('update:modelValue', is_checked)
  }
})
</script>