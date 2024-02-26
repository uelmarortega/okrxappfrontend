<template>
  <div class="flex items-center justify-center">
    <Button @click="restore" variant="light" v-tippy="'Restore'">
      <Fa :icon="['fal', 'trash-can-arrow-up']"/>
    </Button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';
import { useRouter } from 'vue-router';

// types
import type { Huddle } from '@/types/Huddle/Huddle';

// stores
import { huddleStore } from '@/stores/huddle/huddle';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// state
const router = useRouter()

// methods
function restore() {
  Swal.fire({
    title: 'Restore Huddle',
    text: `You are about to restore ${props.huddle.name}. Are you sure?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Yes, restore it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return huddleStore().restore(props.huddle.huddle_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      router.push({ name: 'huddle.main', params: { huddle_id: props.huddle.huddle_id } })
      toast.success('Huddle restored successfully')
    }
  })
}
</script>