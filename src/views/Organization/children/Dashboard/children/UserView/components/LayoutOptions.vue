<template>
  <div>
    <Dropdown dontCloseOnContentClick align="right" width="[505px]">
      <template #trigger>
        <Button class="rounded-md py-[0.4rem] dark:!bg-black-600 dark:border dark:border-gray-600 dark:focus:ring-0" color="light" size="xs">
          <span class="cursor-pointer text-[12px]">
            <Fa :icon="['fal', 'objects-column']" class="fa-lg cursor-pointer mr-1" /> <span class="text-[12px]">Layout
              Options</span>
          </span></Button>
      </template>
      <template #content>
        <div class="w-[505px] layout-options mx-auto">
          <div class="border-b p-3 dark:border-b-gray-600">
            <p class="mb-2 text-gray-500 uppercase dark:text-black-400">Single-column</p>
            <div class="flex flex-wrap gap-20">
              <div class="flex w-full layout-icon cursor-pointer" @click="changeLayout('12')" :class="{
                'active-layout': currentUserLayout == CustomLayout.Twelve,
                'unsaved-layout': selectedLayout === CustomLayout.Twelve && selectedLayout !== currentUserLayout
              }">
                <Fa :icon="['fas', 'check-circle']" class="absolute text-success z-[50] checked-mark"
                  v-tippy="'Saved layout'" />
                <Fa :icon="['fas', 'question-circle']" class="absolute text-warning z-[50] question-mark"
                  v-if="selectedLayout === CustomLayout.Twelve && selectedLayout !== currentUserLayout"
                  v-tippy="'Unsaved layout'" />

                <div class="h-full w-full p-0.5">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full dark:border-gray-600">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="border-b p-3 dark:border-b-gray-600">
            <p class="mb-2 text-gray-500 uppercase">Two-column</p>
            <div class="flex flex-wrap gap-5">

              <!-- 6-6 layout -->
              <div class="flex layout-icon sm:w-1/2 cursor-pointer" @click="changeLayout('6-6')" :class="{
                'active-layout': currentUserLayout == CustomLayout.SixSix,
                'unsaved-layout': selectedLayout === CustomLayout.SixSix && selectedLayout !== currentUserLayout
              }">
                <Fa :icon="['fas', 'check-circle']" class="absolute text-success z-[50] checked-mark"
                  v-tippy="'Saved layout'" />
                <Fa :icon="['fas', 'question-circle']" class="absolute text-warning z-[50] question-mark"
                  v-if="selectedLayout === CustomLayout.SixSix && selectedLayout !== currentUserLayout"
                  v-tippy="'Unsaved layout'" />
                <div class="h-full w-full p-0.5">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
              </div>

              <!-- 4-8 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('4-8')" :class="{
                'active-layout': currentUserLayout == CustomLayout.FourEight,
                'unsaved-layout': selectedLayout === CustomLayout.FourEight && selectedLayout !== currentUserLayout
              }">
                <Fa :icon="['fas', 'check-circle']" class="absolute text-success z-[50] checked-mark"
                  v-tippy="'Saved layout'" />
                <Fa :icon="['fas', 'question-circle']" class="absolute text-warning z-[50] question-mark"
                  v-if="selectedLayout === CustomLayout.FourEight && selectedLayout !== currentUserLayout"
                  v-tippy="'Unsaved layout'" />
                <div class="h-full p-0.5 w-4/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full">
                  </div>
                </div>
                <div class="h-full p-0.5 w-8/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full">
                  </div>
                </div>
              </div>

              <!-- 8-4 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('8-4')" :class="{
                'active-layout': currentUserLayout == CustomLayout.EightFour,
                'unsaved-layout': selectedLayout === CustomLayout.EightFour && selectedLayout !== currentUserLayout
              }">
                <Fa :icon="['fas', 'check-circle']" class="absolute text-success z-[50] checked-mark"
                  v-tippy="'Saved layout'" />
                <Fa :icon="['fas', 'question-circle']" class="absolute text-warning z-[50] question-mark"
                  v-if="selectedLayout === CustomLayout.EightFour && selectedLayout !== currentUserLayout"
                  v-tippy="'Unsaved layout'" />
                <div class="h-full p-0.5 w-8/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full">
                  </div>
                </div>
                <div class="h-full p-0.5 w-4/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full">
                  </div>
                </div>
              </div>

              <!-- 9-3 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('9-3')" :class="{
                'active-layout': currentUserLayout == CustomLayout.NineThree,
                'unsaved-layout': selectedLayout === CustomLayout.NineThree && selectedLayout !== currentUserLayout
              }">
                <Fa :icon="['fas', 'check-circle']" class="absolute text-success z-[50] checked-mark"
                  v-tippy="'Saved layout'" />
                <Fa :icon="['fas', 'question-circle']" class="absolute text-warning z-[50] question-mark"
                  v-if="selectedLayout === CustomLayout.NineThree && selectedLayout !== currentUserLayout"
                  v-tippy="'Unsaved layout'" />
                <div class="h-full p-0.5 w-9/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full">
                  </div>
                </div>
                <div class="h-full p-0.5 w-3/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full">
                  </div>
                </div>
              </div>

              <!-- 3-9 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('3-9')" :class="{
                'active-layout': currentUserLayout == CustomLayout.ThreeNine,
                'unsaved-layout': selectedLayout === CustomLayout.ThreeNine && selectedLayout !== currentUserLayout
              }">
                <Fa :icon="['fas', 'check-circle']" class="absolute text-success z-[50] checked-mark"
                  v-tippy="'Saved layout'" />
                <Fa :icon="['fas', 'question-circle']" class="absolute text-warning z-[50] question-mark"
                  v-if="selectedLayout === CustomLayout.ThreeNine && selectedLayout !== currentUserLayout"
                  v-tippy="'Unsaved layout'" />
                <div class="h-full p-0.5 w-3/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full">
                  </div>
                </div>
                <div class="h-full p-0.5 w-9/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="border-b p-3 dark:border-b-gray-600">
            <p class="mb-2 text-gray-500 uppercase">Three-column</p>
            <div class="flex flex-wrap gap-5">

              <!-- 4-4-4 layout -->
              <div class="flex layout-icon sm:w-1/2 cursor-pointer" @click="changeLayout('4-4-4')" :class="{
                'active-layout': currentUserLayout == CustomLayout.FourFourFour,
                'unsaved-layout': selectedLayout === CustomLayout.FourFourFour && selectedLayout !== currentUserLayout
              }">
                <Fa :icon="['fas', 'check-circle']" class="absolute text-success z-[50] checked-mark"
                  v-tippy="'Saved layout'" />
                <Fa :icon="['fas', 'question-circle']" class="absolute text-warning z-[50] question-mark"
                  v-if="selectedLayout === CustomLayout.FourFourFour && selectedLayout !== currentUserLayout"
                  v-tippy="'Unsaved layout'" />
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/3">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/3">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/3">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
              </div>

              <!-- 3-3-6 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('3-3-6')" :class="{
                'active-layout': currentUserLayout == CustomLayout.ThreeThreeSix,
                'unsaved-layout': selectedLayout === CustomLayout.ThreeThreeSix && selectedLayout !== currentUserLayout
              }">
                <Fa :icon="['fas', 'check-circle']" class="absolute text-success z-[50] checked-mark"
                  v-tippy="'Saved layout'" />
                <Fa :icon="['fas', 'question-circle']" class="absolute text-warning z-[50] question-mark"
                  v-if="selectedLayout === CustomLayout.ThreeThreeSix && selectedLayout !== currentUserLayout"
                  v-tippy="'Unsaved layout'" />
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/1 lg:w-1/1 xl:w-1/2">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
              </div>

              <!-- 6-3-3 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('6-3-3')" :class="{
                'active-layout': currentUserLayout == CustomLayout.SixThreeThree,
                'unsaved-layout': selectedLayout === CustomLayout.SixThreeThree && selectedLayout !== currentUserLayout
              }">
                <Fa :icon="['fas', 'check-circle']" class="absolute text-success z-[50] checked-mark"
                  v-tippy="'Saved layout'" />
                <Fa :icon="['fas', 'question-circle']" class="absolute text-warning z-[50] question-mark"
                  v-if="selectedLayout === CustomLayout.SixThreeThree && selectedLayout !== currentUserLayout"
                  v-tippy="'Unsaved layout'" />
                <div class="h-full w-full p-0.5 sm:w-1/1 lg:w-1/1 xl:w-1/2">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
              </div>

              <!-- 3-6-3 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('3-6-3')" :class="{
                'active-layout': currentUserLayout == CustomLayout.ThreeSixThree,
                'unsaved-layout': selectedLayout === CustomLayout.ThreeSixThree && selectedLayout !== currentUserLayout
              }">
                <Fa :icon="['fas', 'check-circle']" class="absolute text-success z-[50] checked-mark"
                  v-tippy="'Saved layout'" />
                <Fa :icon="['fas', 'question-circle']" class="absolute text-warning z-[50] question-mark"
                  v-if="selectedLayout === CustomLayout.ThreeSixThree && selectedLayout !== currentUserLayout"
                  v-tippy="'Unsaved layout'" />
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/1 lg:w-1/1 xl:w-1/2">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="border-b p-3 pb-4 dark:border-b-gray-600">
            <p class="mb-2 text-gray-500 uppercase">Four-column</p>
            <div class="flex flex-wrap gap-5">

              <!-- 3-3-3-3 layout -->
              <div class="flex layout-icon sm:w-1/2 cursor-pointer" @click="changeLayout('3-3-3-3')" :class="{
                'active-layout': currentUserLayout == CustomLayout.ThreeThreeThreeThree,
                'unsaved-layout': selectedLayout === CustomLayout.ThreeThreeThreeThree && selectedLayout !== currentUserLayout
              }">
                <Fa :icon="['fas', 'check-circle']" class="absolute text-success z-[50] checked-mark"
                  v-tippy="'Saved layout'" />
                <Fa :icon="['fas', 'question-circle']" class="absolute text-warning z-[50] question-mark"
                  v-if="selectedLayout === CustomLayout.ThreeThreeThreeThree && selectedLayout !== currentUserLayout"
                  v-tippy="'Unsaved layout'" />
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/4 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/4 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/4 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/4 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 dark:bg-black-700 h-full w-full">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex p-4">
            <p class="text-gray-600 text-base dark:text-black-400">Updating the layout may automatically re-arrange <br> your
              widgets.</p>
            <Button class="!text-base !px-2 !py-1 !rounded ml-auto w-[120px]" type="button" size="xs"
              :disabled="isSaveDisabled || savingLayout" @click="saveLayout">
              <span v-if="savingLayout">Saving...</span><span v-else>Apply and Save</span>
            </Button>
          </div>
        </div>
      </template>
    </Dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, watch } from 'vue'
import { Button } from 'flowbite-vue'

// store
import { dashboardSettingStore } from '@/stores/dashboard/dashboard_setting'

// enums
import CustomLayout from '@/enum/modules/dashboard/CustomLayout'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'


defineProps({
  savingLayout: {
    type: Boolean,
    required: true
  },
})

const emits = defineEmits(['layout'])
const currentUserLayout = computed(() => dashboardSettingStore().currentUserLayout)
const isSaveDisabled = ref(true)
const selectedLayout = ref('')

function changeLayout(layout: string) {
  selectedLayout.value = layout

  if (currentUserLayout.value !== layout) {
    isSaveDisabled.value = false
  } else {
    isSaveDisabled.value = true
  }
}

function saveLayout() {
  emits('layout', selectedLayout.value)
  setTimeout(() => {
    selectedLayout.value = ''
  }, 1000);
}

watch(
  () => currentUserLayout.value,
  (val) => {
    if (val !== val) {
      isSaveDisabled.value = false
    } else {
      isSaveDisabled.value = true
    }
  },
  { deep: true, immediate: true }
);
</script>

<style lang="scss" scoped>
.layout-options {
  .layout-icon {
    width: 80px;
    height: 40px;

    .checked-mark {
      display: none;
    }

    .card {
      position: relative;
      display: flex;
      min-width: 0;
      word-wrap: break-word;
    }

    &:hover {
      .card {
        border: 1px solid #4D11F6 !important;
        box-shadow: 0 0.125rem 0.25rem 0 rgba(58, 59, 69, 0.2) !important;
      }
    }

    .dark &:hover {
      .card {
        border: 1px solid #FFFFFF !important;
        box-shadow: 0 0.125rem 0.25rem 0 rgba(58, 59, 69, 0.2) !important;
      }
    }

  }

  .active-layout {
    .card {
      border: 1px solid #4D11F6 !important;
    }

    .dark & .card {
      border: 1px solid #FFFFFF !important;
    }

    .checked-mark {
      display: block !important;
    }
  }

  .unsaved-layout {
    .card {
      border: 1px solid #4D11F6 !important;
    }

    .dark & .card {
      border: 1px solid #FFFFFF !important;
    }
  }
}
</style>