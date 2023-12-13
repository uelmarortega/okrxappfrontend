<template>
  <Create :form="form" v-if="form.is_using_custom_format" />

  <div v-else>
    <h6 class="font-normal text-gray-900 leading-normal">Retro Format</h6>
    <h6 class="font-normal text-gray-600 leading-normal mb-4">
      Enjoy our ready-to-use retrospective formats.
    </h6>
    <div class="space-y-4">
      <div
        class="flex items-center rounded-md border border-gray-300 cursor-pointer"
        @click="handleSwitchFormat"
      >
        <div>
          <img
            alt="Select Custom Retro Format icon"
            src="/images/retrospective/custom.svg"
            class="w-[152px] h-[128px] rounded-l-md"
          />
        </div>
        <div class="pl-4">
          <h6 class="font-semibold text-md text-gray-700 leading-normal">Custom Format</h6>
          <h6 class="text-gray-700 leading-normal mb-4">
            You can build your own retrospective format to fit your team needs.
          </h6>
        </div>
      </div>
      <div class="space-y-4" v-if="retroFormats.length">
        <div
          :class="[isRetroFormatSelected(retroFormat.name) ? 'border-primary shadow-md' : '']"
          class="flex rounded-md border border-gray-300 cursor-pointer transition duration-150"
          v-for="(retroFormat, index) in retroFormats"
          :key="index"
          @click="updateRetroFormatConfirmation(retroFormat)"
        >
          <div class="">
            <img
              :alt="retroFormat.description"
              :src="`${retroFormat.img}`"
              class="w-[128px] h-[128px] rounded-l-md"
            />
          </div>
          <div class="pl-4 pr-3 py-2 flex grow">
            <div class="flex flex-col justify-center grow">
              <div>
                <h6 class="font-semibold text-md text-gray-700 leading-normal">
                  {{ retroFormat.name }}
                </h6>
              </div>
              <div class="break-words w-[38rem]">
                <h6 class="text-gray-700 leading-normal mb-4">
                  {{ retroFormat.description }}
                </h6>
              </div>
            </div>
            <div>
              <input
                class="rounded-md focus:ring-offset-0"
                type="checkbox"
                :checked="retroFormat.name === props.form.retrospective_format_name"
                :value="retroFormat.name"
                @change="updateRetroFormatConfirmation(retroFormat)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import Create from './components/Create/index.vue'

//vue
import { onMounted, provide, ref } from 'vue'

//utils
import axios from 'axios'
import { useRoute } from 'vue-router';

//store
import { retrospectiveStore } from '@/stores/retrospective/retrospective';

//type
import type { RetrospectiveTemplate } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveTemplate'
import { retrospectiveFormatStore } from '@/stores/retrospective/retrospective_format';

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const route = useRoute()
const retroFormats: any = ref([])

onMounted(() => {
  fetchRetroFormatTemplates()
})

function updateRetroFormatConfirmation(template: RetrospectiveTemplate) {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This will reset/remove all the retrospective entries.',
    icon: 'warning',
    showCancelButton: true,
    showConfirmButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Confirm',
    allowOutsideClick: () => !Swal.isLoading()
  }).then((action) => {
    if (action.isConfirmed) {
      updateOrCreateRetroFormat({
        name: template.name,
        description: template.description,
        img: template.image
      })
      props.form.retrospective_format_name = template.name
      Swal.close()
    }
  })

}
function handleSwitchFormat() {
  Swal.fire({
    title: 'Switch to Custom Format?',
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    showConfirmButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Confirm',
    allowOutsideClick: () => !Swal.isLoading()
  }).then((action) => {
    if (action.isConfirmed) {
      updateRetroDetails({is_using_custom_format: true})
      props.form.is_using_custom_format = true
      Swal.close()
    }
  })
}

function isRetroFormatSelected(name: string) {
  return props.form.retrospective_format_name == name
}

async function fetchRetroFormatTemplates() {
  await axios
    .get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/retrospective_formats/templates`)
    .then((templates) => {
      retroFormats.value = templates.data
    })
    .catch((error) => {
      console.log('error fetching retro formats', error)
    })
}


function updateRetroDetails(details: {}) {
  retrospectiveStore()
    .patch(
      Number(route.params.retrospective_id),
      new Form({ ...details })
    )
    .then(() => {
    })
    .catch(error => console.error(error))
}

function updateOrCreateRetroFormat(details: {}) {
  const store = retrospectiveFormatStore()

  if(props.form.retrospective_format) {
    store.patch(
      Number(props.form.retrospective_format.retrospective_format_id),
      new Form({ ...details })
    )
    .then(() => {
    })
    .catch(error => console.error(error))
  }else {
    store.post(new Form({
      'retrospective_id': route.params.retrospective_id,
      ...details
    }))
    .then(() => {
    })
    .catch(error => console.error(error))
  }

}

provide('retroFormats', retroFormats)
</script>
