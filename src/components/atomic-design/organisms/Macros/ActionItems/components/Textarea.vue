<template>
  <div>
    <Default class="border" ref="editor" :debounce="1000" @change="handleUpdated" v-model="form.text" />
  </div>
</template>
<script setup lang="ts">

// common components
import Default from '@/components/atomic-design/atoms/RichTextEditor/Default.vue';
import ActionItemType from '@/enum/modules/macro/ActionItemType';
import { actionItemStore } from '@/stores/macro/action_item';
import { computed, nextTick, ref, watch } from 'vue';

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