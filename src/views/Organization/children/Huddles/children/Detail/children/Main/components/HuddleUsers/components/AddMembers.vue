<template>
  <div class="text-center">
    <Spinner color="purple" class="mx-auto" v-if="form.busy" v-tippy="`Adding...`" />
    <button v-else @click="addObservers" class="px-3 text-primary dark:text-black-400 dark:hover:text-white"
      v-tippy="`<span class='capitalize'>Add ${role} </span>`">
      <Fa :icon="['fal', 'plus']" />
    </button>
    <MultipleUserSelectorModal :exclude-user-ids="huddleUsers.map((i) => i.user_id)" @submit="handleSubmit"
      ref="multipleUserSelectorModal" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

// types
import type { Huddle } from '@/types/Huddle/Huddle'
import type { User } from '@/types/User/User'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
import type HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'

// stores
import { huddleUserStore } from '@/stores/huddle/huddle_user'

// common components
import MultipleUserSelectorModal from '@/components/atomic-design/molecules/User/MultipleSelectorModal/index.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  huddleUsers: {
    type: Object as PropType<HuddleUser[]>,
    required: true
  },
  role: {
    type: String as PropType<HuddleUserRole>,
    required: true
  }
})

// state
const multipleUserSelectorModal = ref<typeof MultipleUserSelectorModal>()
const form = ref<Form>(
  new Form({
    items: [],
    huddle_id: null
  })
)

// methods
function addObservers() {
  if (multipleUserSelectorModal.value) {
    multipleUserSelectorModal.value.show()
  }
}
function handleSubmit(users: User[]) {
  form.value.items = users.map((user, index) => ({ user_id: user.user_id, role: props.role, order: index + (props.huddleUsers[props.huddleUsers.length - 1]?.order || 0) }))
  form.value.huddle_id = props.huddle.huddle_id

  // store selected users and store insert them as observers
  huddleUserStore().bulkStore(form.value)
}
</script>
