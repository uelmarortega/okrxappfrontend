<template>
  <div v-if="isLoaded && framework" class="p-4">
    <div class="mb-4 flex">
      <div>
        <Button class="block" :to="{ name: 'settings.frameworks.list' }" variant="light">
          <Fa :icon="['fal', 'chevron-left']" class="mr-2" /> Back
        </Button>
      </div>
      <div class="ml-auto">
        <Button @click="editModal?.show(framework.framework_id)">
          <Fa :icon="['fal', 'edit']" class="mr-2" />
          Edit
        </Button>
      </div>
    </div>
    <div class="flex border-t">
      <div class="p-4 border-r grow bg-light">
        <ImageView :framework="framework" v-if="framework?.type == 'image'" class="rounded" />
        <PdfView :framework="framework" v-else-if="framework?.type == 'pdf'" class="rounded" />
        <VideoView :framework="framework" v-else-if="framework?.type == 'video'" class="rounded" />
      </div>
      <div class="p-4 w-[500px]">
        <div class="text-lg mb-3">
          {{ framework.title }}
        </div>
        <div>
          {{ framework.description }}
        </div>
      </div>
    </div>
    <Edit ref="editModal" />
  </div>
  <LoaderPlaceholder v-else />
</template>
<script setup lang="ts">
// npm dependencies
import { useRoute } from 'vue-router';
import { computed, onMounted, ref } from 'vue';

// stores
import { frameworkStore } from '@/stores/framework/framework';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';
import Edit from '@/components/atomic-design/molecules/Framework//Edit/index.vue'

// relative components
import ImageView from './components/ImageView.vue'
import PdfView from './components/PdfView.vue';
import VideoView from './components/VideoView.vue';

const route = useRoute()

// refs
const isLoaded = ref(false)
const editModal = ref<InstanceType<typeof Edit>>();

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
}

onMounted(() => {
  if (!isLoaded.value && !framework.value) {
    fetch()
  } else {
    isLoaded.value = true
  }
})
</script>