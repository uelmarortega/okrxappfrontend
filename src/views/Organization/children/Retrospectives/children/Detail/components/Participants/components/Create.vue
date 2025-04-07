<template>
  <div class="text-center">
    <Spinner color="purple" class="mx-auto" v-if="form.busy" v-tippy="'Adding Participants...'" />
    <button v-else @click="addObservers" class="px-3 text-primary dark:text-black-400 dark:hover:text-white" v-tippy="'Add Participants'">
      <Fa :icon="['fal', 'plus']" />
    </button>
    <MultipleUserSelectorModal
      :exclude-user-ids="retrospectiveUsers.map((i) => i.user_id)"
      @submit="handleSubmit"
      ref="multipleUserSelectorModal"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

// types
import type { User } from '@/types/User/User'
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser'

// stores
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'

// common components
import MultipleUserSelectorModal from '@/components/atomic-design/molecules/User/MultipleSelectorModal/index.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  retrospectiveUsers: {
    type: Object as PropType<RetrospectiveUser[]>,
    required: true
  }
})

// state
const multipleUserSelectorModal = ref<typeof MultipleUserSelectorModal>()
const form = ref<Form>(
  new Form({
    items: [],
    retrospective_id: null
  })
)

// methods
function addObservers() {
  if (multipleUserSelectorModal.value) {
    multipleUserSelectorModal.value.show()
  }
}
function handleSubmit(users: User[]) {
  form.value.items = users.map((user, index) => ({
    user_id: user.user_id,
    order: props.retrospectiveUsers.length + index + 1
  }))
  form.value.retrospective_id = props.retrospective.retrospective_id

  // store selected users and store insert them as observers
  retrospectiveUserStore().bulkStore(form.value)
}
</script>
