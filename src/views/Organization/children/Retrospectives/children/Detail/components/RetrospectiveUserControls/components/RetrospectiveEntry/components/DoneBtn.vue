<template>
  <Button v-if="!isDone" @click="change" variant="success" class="!py-1 !px-2">
    <Fa class="mr-2" :icon="['fal', 'check']" />
    Done Adding?
  </Button>
  <button @click="change" v-else class="py-1 px-2 dark:text-black-400">
    <Fa class="mr-2" :icon="['fal', 'pen']" />
    Add More
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser'

// stores
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  authRetrospectiveUser: {
    type: Object as PropType<RetrospectiveUser>,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    is_done_on_activity: null
  })
)

// computed
const isDone = computed(() => props.authRetrospectiveUser.is_done_on_activity)

// methods
function change() {
  form.value.is_done_on_activity = !props.authRetrospectiveUser.is_done_on_activity

  retrospectiveUserStore().patch(
    props.authRetrospectiveUser.retrospective_user_id,
    form.value,
    null,
    true
  )
}
</script>
