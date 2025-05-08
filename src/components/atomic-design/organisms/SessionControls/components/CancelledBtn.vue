<template>
  <div>
    <span class="text-danger bg-gray-100 rounded px-2 py-1 font-semibold mr-2 border-danger border">Cancelled</span>
    <dropdown v-if="!readonly" text="Bottom" placement="left">
      <template #trigger>
        <span class="cursor-pointer px-1">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </template>
      <list-group>
        <list-group-item @click="submit" class="!text-warning font-bold">
          <template #prefix>
            <Fa :icon="['fal', 'redo']"></Fa>
          </template>
          Reconduct Session
        </list-group-item>
      </list-group>
    </dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { sessionStore } from '@/stores/session/session'
import { ref, type PropType } from 'vue'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import type { Session } from '@/types/Session/Session';

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String,
    required: true
  },
  readonly: {
    type: Boolean,
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  isOneSessionPerDay: {
    type: Boolean
  },
  sessionName: {
    type: String,
    default: ''
  }
})

const emits = defineEmits(['started'])

// state
const forms = ref<Form>(
  new Form({
    sessionable_id: null,
    sessionable_type: null,
    status: 'in-progress'
  })
)

// methods
function submit() {
  forms.value.sessionable_id = props.sessionableId
  forms.value.sessionable_type = props.sessionableType
  forms.value.status = 'in-progress'

  Swal.fire({
    title: 'Are you sure?',
    text: `Reconduct ${props.sessionName} Session`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, Start it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      if (props.isOneSessionPerDay && props.session) {
        return sessionStore().patch(props.session.session_id, forms.value)
      }
      return sessionStore().post(forms.value)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('started')
    }
  })
}
</script>
