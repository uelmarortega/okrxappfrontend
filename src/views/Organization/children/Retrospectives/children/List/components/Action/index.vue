<template>
  <div class="flex items-center justify-end">
    <JoinBtn :retrospective="retrospective" />
    <NameLink :retrospective="retrospective"
      class="whitespace-nowrap border px-[0.5rem] py-[0.15rem] rounded text-primary bg-white ml-2 font-medium !text-[12px] dark:bg-black-600 dark:border-gray-600 dark:text-white">
      View
      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
    </NameLink>
    <Popper v-if="isOptionsVisible" trigger="click-to-toggle">
      <template #trigger>
        <div
          class="px-3 py-1 ml-2 cursor-pointer rounded border bg-white dark:bg-black-600 dark:border-gray-600 dark:text-white">
          <Fa :icon="['fas', 'ellipsis-v']" />
        </div>
      </template>
      <template #default="{ close }">
        <div class="py-1 min-w-[200px] text-sm dark:text-white">
          <list-group-item v-if="isAbleToEdit" @click="edit(); close();" class="hover:text-primary">
            <template #prefix>
              <Fa :icon="['fal', 'pen']"></Fa>
            </template>
            Edit
          </list-group-item>
          <list-group-item @click="duplicate(retrospective.name)" class="hover:text-primary">
            <template #prefix>
              <Fa :icon="['fal', 'copy']"></Fa>
            </template>
            Duplicate
          </list-group-item>
          <list-group-item v-if="isAbleToDelete" @click="remove(); close();" class="border-b-0 hover:text-danger">
            <template #prefix>
              <Fa :icon="['fal', 'archive']"></Fa>
            </template>
            Archive
          </list-group-item>
        </div>
      </template>
    </Popper>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';
import { ListGroupItem } from 'flowbite-vue'
import { useRouter } from 'vue-router';

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';
import useRetrospective from '@/composables/utils/Retrospective/useRetrospective';

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import NameLink from '@/components/atomic-design/molecules/Retrospective/NameLink.vue';
import JoinBtn from './components/JoinBtn.vue';

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// state
const router = useRouter()
const emits = defineEmits(['removed', 'duplicated'])

// computed
const isOptionsVisible = computed(() => isAbleToEdit.value || isAbleToDelete.value)
const isAbleToEdit = computed(() => useRetrospective().checkIfAuthCanEdit(props.retrospective))
const isAbleToDelete = computed(() => useRetrospective().checkIfAuthCanDelete(props.retrospective))

// methods
function edit() {
  router.push({ name: 'retrospectives.edit', params: { retrospective_id: props.retrospective.retrospective_id } })
}
function remove() {
  Swal.fire({
    title: `You are about to archive ${props.retrospective.name}.`,
    text: 'This Retrospective will be archived and can be restored later.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return retrospectiveStore().delete(props.retrospective.retrospective_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('removed')
      Swal.fire('Archived!', 'Retrospective Archived.', 'success')
    }
  })
}

function duplicate(retrospective_name: string) {
  Swal.fire({
    title: 'Duplicate Retrospective',
    text: `Do you want to duplicate ${retrospective_name} Retro?`,
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
  }).then((result) => {
    if (result.isConfirmed) {
      retrospectiveStore().duplicate(props.retrospective.retrospective_id)
        .then(() => {
          toast.success('Successfully duplicated a retro', {
            position: 'top-right',
          })
          emits('duplicated')
        })
        .catch(() => {
          toast.error('Failed to duplicate Retrospective', {
            position: 'top-right',
          })
        })
    }
  })
}
</script>
