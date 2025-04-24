<template>
  <div class="w-[100px] h-[70px]">
    <img v-if="isLoaded" class="object-cover w-[100px] h-[70px] rounded border dark:border-gray-600" :src="imageUrl" alt="Default avatar" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch, type PropType } from 'vue';

// stores
import { frameworkStore } from '@/stores/framework/framework';

// types
import type { Framework } from '@/types/Framework/Framework';

const props = defineProps({
  framework: {
    type: Object as PropType<Framework>,
    required: true
  },
})

// refs
const imageUrl = ref()
const isLoaded = ref(false)

// computed
const storedFramework = computed(() => frameworkStore().entries.find(i => i.framework_id == props.framework.framework_id))
const file = computed(() => storedFramework.value?.files[0])

// functions
function loadImage(url: string) {
  var image = new Image
  image.onload = () => {
    imageUrl.value = url
    isLoaded.value = true
  }

  image.onerror = () => {
    imageUrl.value = file.value?.temporary_url
    isLoaded.value = true
  }

  image.src = url
}

onMounted(() => {
  if (file.value) {
    loadImage(file.value.thumbnail)
  }
})

watch(() => file.value, (newFile) => {
  if (newFile) {
    loadImage(newFile.thumbnail)
  }
})
</script>