<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white rounded flex dark:bg-black-700">
      <div v-if="framework && isLoaded" class="h-full flex grow">
        <div class="flex-1 flex flex-col">
          <div class="flex items-center px-4 py-4">
            <p class="font-bold dark:text-white">
              Edit Framework
            </p>
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
          </div>
          <div class="grow relative flex flex-col">
            <Details :form="form" :file="file" :oneOnOnes="oneOnOnes" />
          </div>
          <div class="flex p-3 border-t dark:border-t-gray-600">
            <div>
              <button @click="hide" class="p-2 text-gray-500">
                Cancel
              </button>
            </div>
            <div class="ml-auto flex items-center">
              <Button class="py-[0.5rem]" :disabled="form.busy" @click="submit">
                <div class="flex">
                  <Spinner color="purple" v-if="form.busy" class="mr-3" />
                  Save
                </div>
              </Button>
            </div>
          </div>
        </div>
        <div class="w-[400px]">
          <Preview v-if="file" :file="file" :form="form" />
        </div>
      </div>
      <div v-else class="p-4 mx-auto">
        <Spinner color="purple" size="10" />
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// stores
import { frameworkStore } from '@/stores/framework/framework'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Preview from './components/Preview/index.vue'
import Details from './components/Details.vue'

// state
const modal = ref<typeof Modal>()
const form = ref<Form>(new Form({
  one_on_one_id: null,
  title: null,
  description: null,
  type: 'image',
  visibility: 'public',
  file_details: null,
  one_on_one_ids: [],
  eager_loads: [
    'oneOnOnes'
  ],
}))
const frameworkId = ref()
const isLoaded = ref(false)
const emits = defineEmits(['updated'])

// computed
const framework = computed(() => frameworkStore().entries.find(i => i.framework_id === frameworkId.value))
const file = computed(() => framework.value?.files[0])
const oneOnOnes = computed(() => framework.value?.one_on_ones || [])

// methods
function show(framework_id: number) {
  frameworkId.value = framework_id
  modal.value?.show()

  fetch()
}
function fetch() {
  frameworkStore().find(frameworkId.value, {
    eager_loads: [
      'files',
      'oneOnOnes'
    ]
  })
    .then(() => {
      isLoaded.value = true

      form.value.update(framework.value)
      form.value.one_on_one_ids = framework.value?.one_on_ones.map(i => i.one_on_one_id) || []
    })
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}
function submit() {
  frameworkStore().patch(frameworkId.value, form.value)
    .then(() => {
      emits('updated')
      hide()
    })
}

defineExpose({
  show,
  hide
})
</script>
