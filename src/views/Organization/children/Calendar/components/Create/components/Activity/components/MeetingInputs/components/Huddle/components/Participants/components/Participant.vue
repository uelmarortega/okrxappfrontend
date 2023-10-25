<template>
  <div class="flex items-center py-1 border-b">
    <div class="mr-2">
      <UserAvatar class="rounded-full" :size="32" :user="participant.user" />
    </div>
    <div class="grow mb-1">
      <div class="text-sm">
        {{ participant.user.profile.full_name }}
      </div>
      <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left">
        {{ participant.user.profile.role || 'Unassigned' }}
      </div>
    </div>

    <div class="ml-2">
      <Select
        @update:model-value="handleRole"
        :options="roles"
        v-model:model-value="participant.role"
        size="sm"
      />
    </div>
    <div class="ml-2">
      <button @click.prevent="remove" class="hover:text-red-500">
        <Fa :icon="['fal', 'times']" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, onMounted, watch } from 'vue'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

// lib
import Form from '@/lib/Form'

const props = defineProps({
  participant: {
    type: Object,
    required: true
  },
  participants: {
    type: Object,
    required: true
  }
})

const roles = [
  { value: 'leader', label: 'Leader' },
  { value: 'secondary_leader', label: 'Secondary Leader' },
  { value: 'member', label: 'Member' },
  { value: 'observer', label: 'Observer' }
]

const form: any = ref(
  new Form({
    role: null
  })
)

//setRole
function handleRole(role: any) {
  console.log('selected role', role)
  form.value.role.value = role
}

function remove() {
  props.participants.users = props.participants.users.filter(
    (i) => i.user.user_id != props.participant.user.user_id
  )
}

// onMounted(() => {
//   form.fill(props.participant)
// })

// watch(props.participant, () => {
//   form.fill(props.participant)
// })
</script>
