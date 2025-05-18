<template>
  <div v-if="isLoaded && framework" class="p-4">
    <div class="mb-4">
      <Button size="sm" color="light" class="rounded-md !text-gray-700 dark:!text-white dark:!bg-black-600 dark:focus:ring-0"
        @click="back">
        <div class="flex items-center">
          <Fa :icon="['fal', 'chevron-left']" class="mr-2"></Fa> Back
        </div>
      </Button>
    </div>
    <ImageView :framework="framework" v-if="framework?.type == 'image'" class="rounded" />
    <PdfView :framework="framework" v-else-if="framework?.type == 'pdf'" class="rounded" />
    <VideoView :framework="framework" v-else-if="framework?.type == 'video'" class="rounded" />

    <div class="my-4 pb-[100px]">
      <div class="text-lg mb-3 dark:text-white">
        {{ framework.title }}
      </div>
      <div class="dark:text-black-400">
        {{ framework.description }}
      </div>
    </div>
  </div>
  <div v-else class="p-4">
    <LoaderPlaceholder />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { useRoute, useRouter } from 'vue-router';
import { computed, onMounted, ref } from 'vue';
import { Button } from 'flowbite-vue'

// stores
import { frameworkStore } from '@/stores/framework/framework';
import { sessionStore } from '@/stores/session/session';

// relative components
import ImageView from './components/ImageView.vue'
import PdfView from './components/PdfView.vue';
import VideoView from './components/VideoView.vue';
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

const route = useRoute()
const router = useRouter();

// refs
const isLoaded = ref(false)

// computed
const framework = computed(() => frameworkStore().entries.find(i => i.framework_id == Number(route.params.framework_id)))

// functions
function fetch() {
  isLoaded.value = true
  frameworkStore().find(Number(route.params.framework_id), {
    eager_loads: ['files']
  })
  .then(() => {
    isLoaded.value = true
  })
  .catch(() => {
    back()
  })
}
function back() {
  sessionStore().setMeta({
    framework_id: null
  })

  router.push({
    name: 'one_on_one.frameworks.list'
  });
}

onMounted(() => {
  if (!isLoaded.value && !framework.value) {
    fetch()
  } else {
    isLoaded.value = true
  }
})
</script>