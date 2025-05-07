<template>
  <div class="flex items-center justify-center">
    <Button @click="restore" :variant="isDark ? 'primary' : 'light'" v-tippy="'Restore'">
      <Fa :icon="['fal', 'trash-can-arrow-up']"/>
    </Button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';
import { useRouter } from 'vue-router';

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective';
import { useThemeStore } from '@/stores/theme/theme';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// state
const router = useRouter()
const isDark = computed(() => useThemeStore().theme === "dark")

// methods
function restore() {
  Swal.fire({
    title: 'Restore Retrospective',
    text: `You are about to restore ${props.retrospective.name}. Are you sure?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Yes, restore it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return retrospectiveStore().restore(props.retrospective.retrospective_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      router.push({ name: 'retrospective.introduction', params: { retrospective_id: props.retrospective.retrospective_id } })
      toast.success('Retrospective restored successfully', {
        position: 'top-right',
      })
    }
  })
}
</script>