<template>
  <div class="p-4">
    <div class="mb-3">
      <div class="mb-2 dark:text-black-400">
        Title
      </div>
      <FormInput :form="form" field="title" />
    </div>

    <div class="mb-3">
      <div class="mb-2 dark:text-black-400">
        Description
      </div>
      <FormTextarea :form="form" field="description" />
    </div>

    <div v-if="showVisibilitySettings" class="mb-3">
      <div class="mb-2 dark:text-black-400">
        Visibility
      </div>
      <div class="px-2 py-1">
        <Radio idProp="public" name="visibility" value="public" v-model="form.visibility" class="dark:text-white">
          <span class="dark:text-white">Public</span>
          <div class="text-gray-400 text-sm dark:text-black-400">
            Shared to ALL 1on1 rooms
          </div>
        </Radio>
        <Radio idProp="private" name="visibility" value="private" v-model="form.visibility">
          <span class="dark:text-white">Private</span>
          <div class="text-gray-400 text-sm dark:text-black-400">
            Available ONLY to selected 1on1 room
          </div>
        </Radio>
        <div v-show="form.visibility == 'private'">
          <MultipleSelector ref="multipleSelector" />
        </div>
      </div>
    </div>

    <div class="mb-3" v-if="form.type == 'video'">
      <div class="mb-2 dark:text-black-400">
        Duration
      </div>
      <div class="bg-secondary inline-block px-2 py-1 text-white rounded dark:text-white dark:bg-black-800">
        {{ useFile().getHumanReadableDuration(form.file_details.duration) }}
      </div>
    </div>

    <div class="mb-3">
      <div class="mb-2 dark:text-black-400">
        Size
      </div>
      <div class="bg-gray-300 inline-block px-2 py-1 rounded text-gray-600 dark:text-white dark:bg-black-800">
        {{ useFile().getHumanReadableFileSize(file.size) }}
      </div>
    </div>

    <div v-if="form.type" class="mb-3">
      <div class="mb-2 dark:text-black-400">
        Type
      </div>
      <div class="bg-gray-300 inline-block px-2 py-1 rounded text-gray-600 dark:text-white dark:bg-black-800">
        {{ form.type }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// types
import useFile from '@/composables/utils/File/useFile';

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue';
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue';
import Radio from '@/components/atomic-design/atoms/Radio.vue'
import MultipleSelector from '@/components/atomic-design/molecules/OneOnOne/MultipleSelector/index.vue'
import { computed, onMounted, ref, watch, type PropType } from 'vue';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import usePermission from '@/composables/usePermission';

const props = defineProps({
  file: {
    type: File,
    required: true
  },
  form: {
    type: Form,
    required: true
  },
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
  },
})

// refs
const multipleSelector = ref<InstanceType<typeof MultipleSelector>>()

// computed
const showVisibilitySettings = computed(() => {
  return usePermission().isAdmin() || !props.oneOnOne
})

onMounted(() => {
  if (props.oneOnOne) {
    props.form.one_on_one_id = props.oneOnOne.one_on_one_id
    props.form.visibility = 'private'
    multipleSelector.value?.setSelected([props.oneOnOne])
  }
})


watch(() => multipleSelector.value?.selectedIds, (selectedIds) => {
  props.form.one_on_one_ids = selectedIds
})
</script>
