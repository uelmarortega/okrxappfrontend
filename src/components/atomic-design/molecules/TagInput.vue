<template>
  <div ref="tagInputRef"
    class="relative border-2 border-gray-200 p-0.5 flex flex-wrap items-center rounded-md min-h-[40px]"
    :class="{'bg-gray-100': disabled}">
    <ul class="flex flex-wrap gap-1 list-none w-[93%]">
      <li v-if="tags.length == 0" class="px-1 text-base text-gray-800 select-none">
        {{ placeholder }}
      </li>
      <li v-else
        class="flex items-center px-2.5 py-2 bg-gray-200 font-medium text-gray-800 text-sm rounded-md leading-none select-none"
        v-for="(tag) in tags" :key="tag.id">
        {{ tag.label }}
        <span class="flex items-center remove-tag ml-2">
          <button type="button" class="disabled:cursor-none" @click="removeTag(tag)" :disabled="disabled">
            <Fa :icon="['fal', 'times']" class="w-3 h-3 ml-auto cursor-pointer text-gray-700" />
          </button>
        </span>
      </li>
    </ul>
    <ul v-show="isDropdownOpen && filteredSuggestions.length != 0"
      class="absolute p-0 top-full left-0 right-0 mt-1 rounded-md bg-white border border-gray-200 list-none">
      <PerfectScrollbar class="max-h-52">
        <li class="px-3 py-1 cursor-pointer text-base select-none hover:bg-gray-100"
          v-for="(suggestion) in filteredSuggestions" :key="suggestion.id" @click="selectSuggestion(suggestion)">
          {{ suggestion.label }}
        </li>
      </PerfectScrollbar>
    </ul>
    <div class="absolute right-2 space-x-2 flex items-center">
      <button type="button" @click="removeAllTags()" :disabled="disabled">
        <Fa :icon="['fal', 'circle-xmark']" class="w-4 h-4 ml-auto cursor-pointer text-gray-500" />
      </button>
      <button type="button" @click="isDropdownOpen = !isDropdownOpen" :disabled="disabled">
        <Fa :icon="['fal', 'chevron-down']" class="w-4 h-4 ml-auto cursor-pointer text-gray-900" />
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
const isDropdownOpen = ref(false)
const tagInputRef = ref<HTMLInputElement | null>(null)

const emit = defineEmits(['update:modelValue'])

onClickOutside(tagInputRef, async () => {
  await nextTick()
  isDropdownOpen.value = false
})

const filteredSuggestions = computed(() => {
  return suggestions.value.filter((s) => tags.value.find((t) => t.value == s.value) == null)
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