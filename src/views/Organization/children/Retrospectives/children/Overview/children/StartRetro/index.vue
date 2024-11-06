<template>
  <div class="p-6">
    <div class="max-w-[1000px] w-full mx-auto bg-white shadow-md rounded-md p-4 border">
      <div v-if="!isLoading">
        <div class="flex mb-6">
          <div class="text-lg">
            Choose Retro Format
          </div>
          <div class="ml-auto">
            <Button :disabled="form.busy" @click="submit">
              Submit
              <Spinner v-if="form.busy" class="ml-2 inline-block" />
              <Fa v-else class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
            </Button>
          </div>
        </div>
        <div>
          <RetroFormat class="min-h-[600px]" disableCustomFormat hideHeader :form="form" />
        </div>
        <div class="flex mt-6">
          <div class="ml-auto">
            <Button :disabled="form.busy" @click="submit">
              Submit
              <Spinner v-if="form.busy" class="ml-2 inline-block" />
              <Fa v-else class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
            </Button>
          </div>
        </div>
      </div>
      <div v-else>
        <LoaderPlaceholder />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { onMounted, ref, type PropType } from 'vue';
import axios from 'axios';

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';
import Button from '@/components/atomic-design/atoms/Button.vue';

// relative components
import RetroFormat from '../../../Create/RetroFormat/index.vue'
import { retrospectiveStore } from '@/stores/retrospective/retrospective';
import { Spinner } from 'flowbite-vue';

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
})

// refs
const form = ref(
  new Form({
    parent_id: null,
    retrospective_format: 'GoTeam Retro',
    is_using_custom_format: false,
    custom_retrospective_format_name: null,
    custom_retrospective_format_description: null,
    custom_retrospective_format_img: null,
    custom_retrospective_format_retrospective_tabs: [],

    templates: [],
  })
)
const isLoading = ref(true)

// functions
async function fetchRetroFormatTemplates() {
  await axios
    .get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/retrospective_formats/templates`)
    .then((templates) => {
      form.value.templates = templates.data
      isLoading.value = false
    })
    .catch((error) => {
      console.log('error fetching retro formats', error)
    })
}
function submit() {
  form.value.parent_id = props.retrospective.retrospective_id
  retrospectiveStore().createChildRetrospective(form.value)
}

onMounted(() => {
  fetchRetroFormatTemplates()
})
</script>
