<template>
  <div>
    <Button @click="expand" :to="{ name: 'one_on_one.frameworks.detail', params: { framework_id: framework.framework_id } }" class="mr-2" size="sm" variant="light">
      <Fa :icon="['fal', 'expand']" />
    </Button>
    <Button v-if="isEditable" @click="edit" class="mr-2" size="sm" variant="light">
      <Fa :icon="['fal', 'pen']" />
    </Button>
    <Button v-if="isEditable" @click="remove" class="hover:text-danger" size="sm" variant="light">
      <Fa :icon="['fal', 'trash-alt']" />
    </Button>

    <Edit ref="editModal"/>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';

// custom types
import type { Framework } from '@/types/Framework/Framework';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// stores
import { frameworkStore } from '@/stores/framework/framework';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';

// relative components
import Edit from '@/components/atomic-design/molecules/Framework//Edit/index.vue'
import usePermission from '@/composables/usePermission';
import { sessionStore } from '@/stores/session/session';

const props = defineProps({
  framework: {
    type: Object as PropType<Framework>,
    required: true
  },
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
  },
})

const emits = defineEmits(['deleted'])

// refs
const editModal = ref<InstanceType<typeof Edit> | null>(null);

// computed
const isEditable = computed(() => {
  return usePermission().isAdmin() || props.framework.one_on_one_id == props.oneOnOne?.one_on_one_id
})

// functions
function edit() {
  editModal.value?.show(props.framework.framework_id)
}
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, delete it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return frameworkStore().delete(props.framework.framework_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Deleted!', 'Framework deleted.', 'success')
      emits('deleted')
    }
  })
}
function expand() {
  sessionStore().setMeta({
    framework_id: props.framework.framework_id
  })
}
</script>