<template>
  <div>
    <button @click="expand" class="p-2 hover:text-primary dark:text-black-400 dark:hover:text-white">
      <Fa :icon="['fal', 'expand']"></Fa>
    </button>
    <button @click="edit" v-if="isEditable" class="p-2 hover:text-primary dark:text-black-400 dark:hover:text-white">
      <Fa :icon="['fal', 'pen']"></Fa>
    </button>
    <button @click="remove" v-if="isEditable" class="p-2 hover:text-danger dark:text-black-400 dark:hover:text-white">
      <Fa :icon="['fal', 'trash-alt']"></Fa>
    </button>

    <Edit ref="editModal"/>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { useRouter } from 'vue-router';
import { computed, ref, type PropType } from 'vue';

// custom types
import type { Framework } from '@/types/Framework/Framework';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// stores
import { frameworkStore } from '@/stores/framework/framework';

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
const router = useRouter();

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
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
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
const expand = () => {
  sessionStore().setMeta({
    framework_id: props.framework.framework_id
  });

  router.push({
    name: 'one_on_one.frameworks.detail',
    params: { framework_id: props.framework.framework_id }
  });
};
</script>