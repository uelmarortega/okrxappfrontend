<template>
  <div>
    <DoneBtn :retrospective="retrospective" :authRetrospectiveUser="authRetrospectiveUser" />
    <Button v-if="useRetrospective().checkIfAuthCanStartSession(retrospective.retrospective_id)" @click="change"
      variant="primary" class="!py-1 !px-2 ml-3 dark:text-white dark:bg-primary" :outlined="!isAllDoneActivity">
      <Fa class="mr-2" :icon="['fal', retrospective.is_entries_hidden ? 'eye' : 'eye-slash']" />
      <span>
        {{ retrospective.is_entries_hidden ? 'Reveal Entries' : 'Hide Entries' }}
      </span>
    </Button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser'

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components
import DoneBtn from './components/DoneBtn.vue'
import useRetrospective from '@/composables/utils/Retrospective/useRetrospective'
import { sessionStore } from '@/stores/session/session'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  authRetrospectiveUser: {
    type: Object as PropType<RetrospectiveUser>,
    required: true
  },
  retrospectiveUsers: {
    type: Object as PropType<RetrospectiveUser[]>,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    is_entries_hidden: null
  })
)

// computed
const isAllDoneActivity = computed(
  () => props.retrospectiveUsers.filter((i) => !i.is_done_on_activity).length === 0
)

// methods
function change() {
  form.value.is_entries_hidden = !props.retrospective.is_entries_hidden

  retrospectiveStore().patch(props.retrospective.retrospective_id, form.value, null, true)
  sessionStore().setMeta({
    current_user_id: null
  })
}
</script>
