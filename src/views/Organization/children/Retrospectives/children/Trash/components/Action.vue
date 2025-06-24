<template>
  <div class="flex items-center justify-center space-x-2">
    <NameLink v-if="session?.status == SessionStatus.Completed" :retrospective="retrospective" :trashed="true"
      class="whitespace-nowrap border px-[0.5rem] py-[0.15rem] rounded text-primary bg-white ml-2 font-medium !text-[12px] dark:bg-black-600 dark:border-gray-600 dark:text-white">
      View
      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
    </NameLink>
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

// enums
import Model from '@/enum/modules/Model';
import SessionStatus from '@/enum/modules/session/SessionStatus';

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective';
import { useThemeStore } from '@/stores/theme/theme';
import { sessionStore } from '@/stores/session/session';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';
import NameLink from '@/components/atomic-design/molecules/Retrospective/NameLink.vue';

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// state
const router = useRouter()
const isDark = computed(() => useThemeStore().theme === "dark")

const session = computed(() => {
  return sessionStore().entries.find(i => i.sessionable_id == props.retrospective.retrospective_id && i.sessionable_type == Model.Retrospective)
})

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