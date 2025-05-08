<template>
  <div>
    <Default class="border dark:border-gray-600 dark:bg-black-600 dark:text-white" ref="editor" label=" " :debounce="1000" @change="handleUpdated" v-model="form.text">
      <template #prependToolbar>
        <div v-if="form.busy" class="flex mr-5 items-center dark:text-black-400">
          <Spinner color="purple" class="mr-2" />
          Saving...
        </div>
      </template>
    </Default>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Spinner } from 'flowbite-vue';
import { computed, nextTick, ref, watch } from 'vue';

// stores
import { actionItemStore } from '@/stores/macro/action_item';

// common components
import Default from '@/components/atomic-design/atoms/RichTextEditor/Default.vue';
import ActionItemType from '@/enum/modules/macro/ActionItemType';


const props = defineProps({
  actionableId: {
    type: Number,
    required: true
  },
  actionableType: {
    type: String,
    required: true
  },
})

// state
const form = ref(new Form({
  actionable_id: null,
  actionable_type: null,
  title: null,
  text: null,
  type: ActionItemType.textarea,
}))

// computed
const actionItem = computed(() => actionItemStore().entries.find(i => i.actionable_id == props.actionableId && i.actionable_type == props.actionableType && i.type == ActionItemType.textarea))

let abortController: AbortController

// functions
function handleUpdated() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.actionable_id = props.actionableId;
  form.value.actionable_type = props.actionableType;
  form.value.title = 'Call to Action'

  nextTick(() => {
    actionItemStore().post(form.value, abortController)
  })
}

watch(() => actionItem.value?.text, () => {
  form.value.text = actionItem.value?.text
}, { immediate: true })
</script>