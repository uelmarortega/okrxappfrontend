<template>
  <div class="p-6">
    <div class="max-w-[1000px] w-full mx-auto bg-white shadow-md rounded-md p-4 border dark:border-gray-600 dark:bg-black-700">
      <div v-if="!isLoading">
        <div class="flex mb-6">
          <div class="text-lg dark:text-white">Choose Retro Format</div>
          <div class="ml-auto">
            <Button :disabled="form.busy" @click="submit">
              Submit
              <Spinner color="purple" v-if="form.busy" class="ml-2 inline-block" />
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
              <Spinner color="purple" v-if="form.busy" class="ml-2 inline-block" />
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
import { onMounted, ref, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components
import RetroFormat from '../../../Create/RetroFormat/index.vue'
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { Spinner } from 'flowbite-vue'
import { retrospectiveFormatStore } from '@/stores/retrospective/retrospective_format'
import { useRouter } from 'vue-router'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

const router = useRouter()

// refs
const form = ref(
  new Form({
    parent_id: null,
    is_using_custom_format: false,
    retrospective_format: 'GoTeam Retro',
    templates: []
  })
)
const isLoading = ref(true)

// functions
function fetchRetroFormatTemplates() {
  retrospectiveFormatStore()
    .fetchRetroFormatTemplates()
    .then((data) => {
      form.value.templates = data
      isLoading.value = false
    })
}
function submit() {
  form.value.parent_id = props.retrospective.retrospective_id
  retrospectiveStore().createChildRetrospective(form.value)
  .then((data: any) => {
    router.push({ name: 'retrospective', params: { retrospective_id: data.retrospective_id } })
  })
}

onMounted(() => {
  fetchRetroFormatTemplates()
})
</script>
