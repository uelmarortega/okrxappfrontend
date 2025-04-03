<template>
  <div v-if="!form.busy" @click="add" class="text-primary font-semibold cursor-pointer py-3 !text-md dark:text-white">
    + Add More
  </div>
  <div v-else class="flex py-3 dark:text-black-400">
    <Spinner class="mr-2" /> Adding...
  </div>
</template>

<script setup lang="ts">
import { ref, defineEmits } from 'vue';
import { Spinner } from 'flowbite-vue';

const emit = defineEmits(['addWay']);

const form = ref({ busy: false });

function add() {
  form.value.busy = true;

  setTimeout(() => {
    emit('addWay');
    form.value.busy = false;
  }, 500);
}
</script>