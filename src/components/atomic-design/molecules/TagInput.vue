<template>
  <div ref="tagInputRef"
    class="relative border-2 border-gray-200 p-0.5 flex flex-wrap items-center rounded-md min-h-[40px] dark:border-gray-600 dark:bg-black-600"
    :class="{ 'bg-gray-100 dark:bg-black-800': disabled }" @click="focusInput">
    <ul class="flex flex-wrap gap-1 list-none w-[93%]">
      <li
        class="flex items-center px-2.5 py-2 bg-gray-200 font-medium text-gray-800 text-sm rounded-md leading-none select-none dark:bg-black-700 dark:text-white"
        v-for="(tag) in tags" :key="tag.id">
        {{ tag.label }}
        <span class="flex items-center remove-tag ml-2">
          <button type="button" class="disabled:cursor-none" @click="removeTag(tag)" :disabled="disabled">
            <Fa :icon="['fal', 'times']" class="w-3 h-3 ml-auto cursor-pointer text-gray-700" />
          </button>
        </span>
      </li>
      <input ref="inputRef" type="text"
        class="border-none focus:outline-none focus:ring-0 max-h-[30px] text-base w-24 pl-0.5 pr-0 py-0 disabled:bg-gray-100 dark:text-white dark:bg-transparent dark:pl-1"
        v-model="newTag" @keydown.enter.prevent="addTag" @keydown.backspace="handleBackspace" @input="filterSuggestions"
        @click="isDropdownOpen = !isDropdownOpen" :placeholder="tags.length ? '' : placeholder" :disabled="disabled" />
    </ul>
    <ul v-show="isDropdownOpen && filteredSuggestions.length != 0"
      class="absolute p-0 top-full left-0 right-0 mt-1 rounded-md bg-white border border-gray-200 list-none dark:border-gray-600 dark:bg-black-700 dark:text-black-400">
      <PerfectScrollbar class="max-h-52">
        <li class="px-3 py-1 cursor-pointer text-base select-none hover:bg-gray-100 dark:hover:bg-black-700 dark:text-black-400 dark:hover:text-white"
          v-for="(suggestion) in filteredSuggestions" :key="suggestion.id" @click="selectSuggestion(suggestion)">
          {{ suggestion.label }}
        </li>
      </PerfectScrollbar>
    </ul>
    <div class="absolute right-2 space-x-2 flex items-center">
      <button type="button" v-if="tags.length > 0" @click="removeAllTags()" :disabled="disabled">
        <Fa :icon="['fal', 'circle-xmark']" class="w-4 h-4 ml-auto cursor-pointer text-red-500" />
      </button>
      <button type="button" @click="isDropdownOpen = !isDropdownOpen" :disabled="disabled">
        <Fa :icon="['fal', 'chevron-down']" class="w-4 h-4 ml-auto cursor-pointer text-gray-900 dark:!text-black-400" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { type PropType, ref, computed, toRefs, watch, nextTick } from 'vue'
import { onClickOutside } from '@vueuse/core'

type Tag = { id: number; label: String; value: String }

const props = defineProps({
  modelValue: {
    type: Array as PropType<Tag[]>,
    required: true
  },
  suggestions: {
    type: Array as PropType<Tag[]>,
    default: () => []
  },
  placeholder: {
    type: String,
    default: 'Add a tag'
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const { modelValue, suggestions } = toRefs(props)
const tags = ref([...modelValue.value])
const newTag = ref<string>('')
const isDropdownOpen = ref(false)
const tagInputRef = ref<HTMLInputElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)

const emit = defineEmits(['update:modelValue'])

onClickOutside(tagInputRef, async () => {
  await nextTick()
  isDropdownOpen.value = false
})

const filteredSuggestions = computed(() => {
  return suggestions.value.filter((s) => {
    return s.label.toLowerCase().includes(newTag.value.toLowerCase()) && tags.value.find((t) => t.label.toLowerCase().includes(s.label.toLowerCase())) == null
  })
})

function removeTag(tag: Tag) {
  tags.value = tags.value.filter((t) => t.value !== tag.value);
  emit('update:modelValue', tags.value);
}

function removeAllTags() {
  tags.value = []
  emit('update:modelValue', tags.value);
}

function selectSuggestion(suggestion: Tag) {
  if (!tags.value.includes(suggestion)) {
    tags.value.push(suggestion);
    emit('update:modelValue', tags.value);
    newTag.value = ''
    inputRef.value?.focus()
  }
}

function addTag() {
  if (!newTag.value) {
    isDropdownOpen.value = true
    return
  }

  const tag = suggestions.value.find((t) => t.label.toLowerCase().includes(newTag.value.trim().toLowerCase()))

  if (tag && tags.value.find((t) => t.value === tag.value) == null) {
    tags.value.push(tag)
    emit('update:modelValue', tags.value);
    newTag.value = ''
  }
}

function handleBackspace() {
  if (!newTag.value && tags.value.length) {
    tags.value.pop();
    emit('update:modelValue', tags.value);
  }
}

function filterSuggestions() {
  if (newTag.value.trim()) {
    isDropdownOpen.value = true;
  } else {
    isDropdownOpen.value = false;
  }
}

function focusInput() {
  if (!props.disabled && inputRef.value) {
    inputRef.value.focus();
    isDropdownOpen.value = true;
  }
}

watch(
  modelValue,
  () => {
    tags.value = [...modelValue.value]
  }
)

watch(
  filteredSuggestions,
  (suggestions) => {
    if (suggestions.length == 0) {
      isDropdownOpen.value = false
    }
  }
)
</script>