<template>
  <div>
    <Button color="light" size="sm" class="dark:!text-white dark:!bg-black-600 dark:focus:ring-0" :disabled="!isAcknowledged" @click="sendMail">
      <Fa :icon="['fal', 'check']" class="mr-1 text-success" v-if="sent" />
      <Spinner color="purple" v-else-if="busy" class="mr-1 inline-block" />
      <Fa :icon="['fal', 'envelope']" class="mr-1" v-else />
      Send to Email
    </Button>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// stores
import { coachingLogStore } from '@/stores/macro/coaching_log';

const props = defineProps({
  coachingLog: {
    type: Object
  }
})

const emits = defineEmits(['sendForm'])
const busy = ref(false)
const sent = ref(false)
const isAcknowledged = computed(() => props.coachingLog?.leader_acknowledged && props.coachingLog?.member_acknowledged)

function sendMail() {
  sent.value = false
  if (props.coachingLog?.purpose == 'performance_improvement_plan' && props.coachingLog?.employee_movement_form_number == null) {
    emits('sendForm')
  } else {
    handleSendMail()
  }
}

function handleSendMail() {
  busy.value = true
  // @ts-ignore
  coachingLogStore().sendMail(props.coachingLog).then(() => {
    busy.value = false
    sent.value = true
  })

}

</script>