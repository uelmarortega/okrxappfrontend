<template>
  <div class="flex flex-col space-y-1 w-fit" v-if="integrations?.find(i => i.provider == 'microsoft') != null">
    <label for="team_name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
      Integration
    </label>
    <Button variant="light" outline size="md" @click="sendToMicrosoftTeams" :disabled="is_busy">
      <div class="flex items-center space-x-2">
        <div>
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg" class="w-5 h-5" />
        </div>
        <span class="text-base text-gray-700 font-normal">Send To Microsoft Teams</span>
      </div>
    </Button>
  </div>
</template>

<script setup lang="ts">
//components
import Button from '@/components/atomic-design/atoms/Button.vue'

// store
import { authStore } from '@/stores/auth'
import { scheduleStore } from '@/stores/schedule/schedule';

//utils
import { computed, ref } from 'vue';

const props = defineProps({
  scheduleId: {
    type: Number,
    required: true
  }
})

const is_busy = ref(false)
const integrations = computed(() => {
  return authStore().user?.oauth_providers
})

function sendToMicrosoftTeams() {
  Swal.fire({
    title: 'Do you want to send this schedule to Microsoft Teams',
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
      scheduleStore().sendToMicrosoftTeams(props.scheduleId)
        .finally(() => is_busy.value = false)
      Swal.close()
    }
  })
}
</script>