<template>
  <div :class="{'overflow-y-hidden':overFlowYHidden}">
    <router-view />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const overFlowYHidden = ref(false);

watch(() => route.fullPath, (newValue) => {
    if(newValue.includes('list')) {
      overFlowYHidden.value = false
    }else{
      overFlowYHidden.value = true
    }
});

onMounted(() => {
  if(route.fullPath.includes('list')) {
    overFlowYHidden.value = false
  }else{
    overFlowYHidden.value = true
  }
})
</script>
