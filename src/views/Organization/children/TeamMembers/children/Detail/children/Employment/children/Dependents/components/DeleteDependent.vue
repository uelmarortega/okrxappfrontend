<template>
  <div class="relative" :class="activeItem === identifier ? 'visible' : 'invisible'" @click="remove">
    <div class="flex absolute items-center justify-center top-5 left-3">
      <button class="bg-[#fc7285] hover:bg-[#ff1b3a] w-[25px] h-[25px] rounded-full">
        <Fa :icon="['fal', 'xmark']" class="text-white" />
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import Swal from 'sweetalert2'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';


//store
import { employmentDependentStore } from '@/stores/employment/employment_dependents'

const props = defineProps({
  activeItem: {
    type: Number,
    required: true
  },
  identifier: {
    type: Number,
    reqiured: true
  }
})

function remove() {
  Swal.fire({
    title: `Remove Dependent`,
    text: 'Are you sure to remove this dependent?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#df4740',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
  }).then((result) => {
    if (result.isConfirmed) {
      employmentDependentStore().delete(props.activeItem).then(() => {
        useToast().success('Dependent has been deleted successfully.',{position: 'top-right'})
      }).catch(() => {
        useToast().error('Error deleting the field.',{position: 'top-right'})
      })
    }
  })
}
</script>

<style>
.my-actions {
  margin-right: 25px;
}
.order-1 {
  order: 1;
}
.order-2 {
  order: 2;
}
</style>
