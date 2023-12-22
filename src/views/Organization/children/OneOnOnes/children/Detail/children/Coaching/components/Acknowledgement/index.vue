<template>
  <div>ACKNOWLEDGEMENT</div>
</template>


<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import Select from '@/components/atomic-design/atoms/Select.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
})


</script>