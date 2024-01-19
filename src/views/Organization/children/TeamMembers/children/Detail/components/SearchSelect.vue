<template>
  <div class="relative w-full flex"   >
    <div class="absolute left-[8px] pt-1" v-if="showAvatar">
      <UserAvatar v-if="selectedItem" :size="32" :user="selectedItem" class="w-[32px] h-[32px]"/>
      <Avatar v-else :value="AvatarUrl" />
    </div>
    <FormInput
      :placeholder="!readOnlyEnable ? placeholder : '--'"
      :form="form"
      :field="'name'"
      :class="inputWidth"
      :add-class="inputClass"
      @click="showOptionsClick"
      ref="inputField"
      :disabled="disabled"
      :readonly="readOnlyEnable"
    />
    <div
      class="flex relative right-8 h-10 items-center p-1"
      v-if="!disabled && !readOnlyEnable"
    >
      <Fa
        v-if="selectedItem"
        :icon="['fal', 'times']"
        class="pr-1 pl-1 bg-white hover:text-rose-600"
        @click="removeItem"
      />
      <Fa v-else :icon="['fal', 'chevron-down']" class="bg-white p-1" @click="showQuery" />
    </div>
  </div>
  <div class="relative w-[220px]">
    <InfiniteScroll
      v-if="specialShowOptions"
      :query="queryParams"
      :store="store"
      :identifier-field="expectedValue"
      class="!absolute w-full max-h-[350px] top-full translate-y-[1px] z-50 bg-white border drop-shadow-md"
    >
      <template v-slot:body="item">
        <div
          class="flex cursor-pointer px-3 py-3 hover:bg-gray-50 items-center"
          @click="selectItem(item)"
          v-if="hideEntry(item)"
        >
          <UserAvatar v-if="item && showAvatar" :size="40" :user="item" class="w-[40px] h-[40px]"/>
          <div class="flex-col pl-1">
            <div class="text-[14px]" v-for="text in displayText" :key="text">
              <span v-if="text !== 'position'">{{
                useExtractValueInObject().extractValueInNestedObject(item, text)
              }}</span>
              <span v-else class="text-[13px] text-[#9CA0B1]">{{
                useMemberUtility().extractPositionInUser(item)
              }}</span>
            </div>
          </div>
        </div>
      </template>
    </InfiniteScroll>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted, computed, nextTick } from 'vue'
import { onClickOutside } from '@vueuse/core'

//type
import type { Store } from '@/types/Store'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Avatar from '@/components/atomic-design/atoms/Avatar.vue'
import FormInput from '@/views/Organization/children/TeamMembers/children/Detail/components/FormInputVersionTwo.vue'
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'

//utility
import useExtractValueInObject from '@/composables/utils/useExtractValueInObject'
import useMemberUtility from '@/composables/utils/useMemberUtility'

//avatar png
import AvatarUrl from '@/assets/images/avatar.svg'


const props = defineProps({
  placeholder: {
    type: String,
    default: ''
  },
  inputClass: {
    type: String,
    default: ''
  },
  inputWidth: {
    type: String,
    default: ''
  },
  store: {
    type: Object as PropType<Store>,
    required: true
  },
  query: {
    type: Object,
    default: null
  },
  displayText: {
    type: Array<any>,
    required: true
  },
  showAvatar: {
    type: Boolean,
    default: false
  },
  inputValue: {
    type: String,
    required: true
  },
  for: {
    type: String,
    required: true
  },
  hiddenEntries: {
    type: Array,
    default: null
  },
  expectedValue: {
    type: String,
    required: true
  },
  initialValue: {
    required: true
  },
  openOptions: {
    type: Boolean,
    default: null
  },
  disabled: {
    type: Boolean,
    default: false
  },
  readOnlyEnable: {
    type: Boolean,
    default: false
  }
})

const emits = defineEmits(['setSelectedItem', 'removeItem'])

const inputField = ref()
const showOptions = ref(false)

const form = ref<Form>(
  new Form({
    name: ''
  })
)
const selectedItem = ref()

const specialShowOptions = computed(() => {
  if (props.openOptions === true) {
    return false
  } else {
    return showOptions.value
  }
})

const queryParams = computed(() => {
  if(form.value.name !== ''){
    return {
      search: form.value.name,
      ... props.query,
    }
  }else{
    return props.query
  }
})

function showOptionsClick() {
  if (!props.disabled) {
    showOptions.value = !showOptions.value
  }
  if (props.readOnlyEnable) {
    showOptions.value = !showOptions.value
  }
}

function showQuery() {
  // inputField.value.focusVisible()
  
}

function selectItem(value: any) {
  let finalValue = null
  form.value.name = useExtractValueInObject().extractValueInNestedObject(value, props.inputValue)
  selectedItem.value = value
  finalValue = value[props.expectedValue]
  emits('setSelectedItem', { value: finalValue, for: props.for })
  showOptions.value = false
}

function removeItem() {
  showOptions.value = false
  emits('removeItem', { value: selectedItem.value, for: props.for })
}

function removeSuccess() {
  showOptions.value = false
  selectedItem.value = null
  form.value.name = ''
}

function hideEntry(value: any) {
  if (props.hiddenEntries) {
    let found = props.hiddenEntries.find(
      (entry: any) => entry[props.expectedValue] === value[props.expectedValue]
    )
    return found ? false : true
  } else {
    return true
  }
}

defineExpose({
  removeSuccess
})

onMounted(async () => {
  if (props.initialValue) {
    selectedItem.value = props.initialValue
    form.value.name = useExtractValueInObject().extractValueInNestedObject(
      props.initialValue,
      props.inputValue
    )
  }
})


onClickOutside(inputField, handleClickOutside)

async function handleClickOutside(event: any) {
  await nextTick()
  if (event.target.tagName === 'INPUT') {
    return
  }

  if (!props.disabled) {
    showOptions.value = false
  }
  if (props.readOnlyEnable) {
    showOptions.value = false
  }

}
</script>
