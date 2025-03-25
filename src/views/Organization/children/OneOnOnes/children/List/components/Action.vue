<template>
  <div class="flex items-center justify-end">
    <JoinBtn :sessionableId="oneOnOne.one_on_one_id" :sessionableType="Model.OneOnOne" sessionName="1on1"
      isOneSessionPerDay />
    <router-link :to="{ name: 'one_on_one.overview', params: { one_on_one_id: oneOnOne.one_on_one_id } }"
      class="whitespace-nowrap border px-[0.5rem] py-[0.15rem] rounded text-primary bg-white ml-2 font-medium !text-[12px] dark:bg-black-600 dark:border-gray-600 dark:text-white">
      View
      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
    </router-link>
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
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';

// enums
import Model from '@/enum/modules/Model';

// common components
import JoinBtn from '@/components/atomic-design/molecules/Session/JoinBtn/index.vue';
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne';
import Popper from '@/components/atomic-design/atoms/Popper.vue';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// state
const router = useRouter()

const emits = defineEmits(['removed'])

// computed
const isOptionsVisible = computed(() => isAbleToEdit.value || isAbleToDelete.value)
const isAbleToEdit = computed(() => useOneOnOne().checkIfAuthCanEdit(props.oneOnOne))
const isAbleToDelete = computed(() => useOneOnOne().checkIfAuthCanDelete(props.oneOnOne))

// methods
function edit() {
  router.push({ name: 'one_on_ones.edit', params: { one_on_one_id: props.oneOnOne.one_on_one_id } })
}
function remove() {
  Swal.fire({
    title: `You are about to archive ${props.oneOnOne.name}.`,
    text: 'This 1:1 meeting will be archived and can be restored later.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return oneOnOneStore().delete(props.oneOnOne.one_on_one_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      emits('removed')
      Swal.fire('Archived!', '1:1 Meeting Archived.', 'success')
    }
  })
}
</script>
