<template>
  <div class="ml-3">
    <Spinner color="purple" v-if="form.busy" v-tippy="'Adding Observers...'" />
    <button v-else @click="addObservers" class="px-3 text-primary dark:text-black-400 dark:hover:text-white" v-tippy="'Add Observer'">
      <Fa :icon="['fal', 'plus']" />
    </button>
    <MultipleUserSelectorModal
      :exclude-user-ids="oneOnOneUsers.map((i) => i.user_id)"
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
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'
import type { User } from '@/types/User/User'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'

// common components
import MultipleUserSelectorModal from '@/components/atomic-design/molecules/User/MultipleSelectorModal/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  oneOnOneUsers: {
    type: Object as PropType<OneOnOneUser[]>,
    required: true
  }
})

// state
const multipleUserSelectorModal = ref<typeof MultipleUserSelectorModal>()
const form = ref<Form>(
  new Form({
    items: [],
    one_on_one_id: null
  })
)

// methods
function addObservers() {
  if (multipleUserSelectorModal.value) {
    multipleUserSelectorModal.value.show()
  }
}
function handleSubmit(users: User[]) {
  form.value.items = users.map((user) => ({ user_id: user.user_id, role: 'observer' }))
  form.value.one_on_one_id = props.oneOnOne.one_on_one_id

  // store selected users and store insert them as observers
  oneOnOneUserStore().bulkStore(form.value)
}
</script>
