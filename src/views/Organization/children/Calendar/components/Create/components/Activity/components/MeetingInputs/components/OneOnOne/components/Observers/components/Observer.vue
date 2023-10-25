<template>
  <div class="p-1 border rounded inline-block mr-2 mb-2">
    <div class="flex items-center py-1">
      <div class="mr-2">
        <UserAvatar class="rounded-full" :size="32" :user="observer.user" />
      </div>
      <div class="grow mb-1">
        <div class="text-sm">
          {{ observer.user.profile.full_name }}
        </div>
        <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left">
          {{ observer.user.profile.role || 'Unassigned' }}
        </div>
      </div>

      <div>
        <button
          @click.prevent="remove"
          class="hover:text-red-500 border rounded-full w-[1.8rem] h-[1.8rem] ml-4"
        >
          <Fa :icon="['fal', 'times']" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, onMounted, watch } from 'vue'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// lib
import Form from '@/lib/Form'

const props = defineProps({
  observer: {
    type: Object,
    required: true
  },
  observers: {
    type: Object,
    required: true
  }
})

// const roles = [
//   { value: 'facilitator', label: 'Facilitator' },
//   { value: 'contributor', label: 'Contributor' }
// ]

// const form: any = ref(
//   new Form({
//     role: null
//   })
// )

//setRole
function handleRole(role: any) {
  // console.log('selected role', role)
  // form.role.value = role
}

function remove() {
  props.observers.users = props.observers.users.filter(
    (i) => i.user.user_id != props.observer.user.user_id
  )
}
</script>
