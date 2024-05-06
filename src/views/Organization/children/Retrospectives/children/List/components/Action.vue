<template>
  <div class="flex items-center justify-end">
    <JoinBtn dontShowCompleted :sessionableId="retrospective.retrospective_id" :sessionableType="Model.Retrospective"
      isNotRecurring sessionName="Retrospective" />
    <router-link :to="{ name: 'retrospective', params: { retrospective_id: retrospective.retrospective_id } }"
      class="whitespace-nowrap border px-3 py-1 rounded text-primary bg-white ml-2">
      View
      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
    </router-link>
    <Popper v-if="isOptionsVisible" trigger="click-to-toggle">
      <template #trigger>
        <div class="px-3 py-1 ml-2 cursor-pointer rounded border bg-white">
          <Fa :icon="['fas', 'ellipsis-v']" />
        </div>
      </template>
      <template #default="{ close }">
        <div class="py-1 min-w-[200px]">
          <list-group-item v-if="isAbleToEdit" @click="edit(); close();" class="hover:text-primary">
            <template #prefix>
              <Fa :icon="['fal', 'pen']"></Fa>
            </template>
            Edit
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

// enums
import Model from '@/enum/modules/Model';

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective';

// common components
import JoinBtn from '@/components/atomic-design/molecules/Session/JoinBtn/index.vue';
import Popper from '@/components/atomic-design/atoms/Popper.vue';

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// state
const router = useRouter()
const emits = defineEmits(['removed'])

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
</script>
