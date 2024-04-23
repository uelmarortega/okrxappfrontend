<template>
  <div>
    <Dropdown dontCloseOnContentClick align="right" width="[505px]">
      <template #trigger>
        <Button class="rounded-md py-[0.4rem]" color="light" size="xs">
          <span class="cursor-pointer text-[12px]">
            <Fa :icon="['fal', 'objects-column']" class="fa-lg cursor-pointer mr-1" /> <span class="text-[12px]">Layout
              Options</span>
          </span></Button>
      </template>
      <template #content>
        <div class="w-[505px] layout-options mx-auto">
          <div class="border-b p-3">
            <p class="mb-2 text-gray-500 uppercase">Single-column</p>
            <div class="flex flex-wrap gap-20">
              <div class="flex w-full layout-icon cursor-pointer" @click="changeLayout('12')">
                <div class="h-full w-full p-0.5">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="border-b p-3">
            <p class="mb-2 text-gray-500 uppercase">Two-column</p>
            <div class="flex flex-wrap gap-5">

              <!-- 6-6 layout -->
              <div class="flex layout-icon sm:w-1/2 cursor-pointer" @click="changeLayout('6-6')">
                <div class="h-full w-full p-0.5">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
              </div>

              <!-- 4-8 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('4-8')">
                <div class="h-full p-0.5 w-4/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full">
                  </div>
                </div>
                <div class="h-full p-0.5 w-8/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full">
                  </div>
                </div>
              </div>

              <!-- 8-4 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('8-4')">
                <div class="h-full p-0.5 w-8/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full">
                  </div>
                </div>
                <div class="h-full p-0.5 w-4/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full">
                  </div>
                </div>
              </div>

              <!-- 9-3 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('9-3')">
                <div class="h-full p-0.5 w-9/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full">
                  </div>
                </div>
                <div class="h-full p-0.5 w-3/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full">
                  </div>
                </div>
              </div>

              <!-- 3-9 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('3-9')">
                <div class="h-full p-0.5 w-3/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full">
                  </div>
                </div>
                <div class="h-full p-0.5 w-9/12">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="border-b p-3">
            <p class="mb-2 text-gray-500 uppercase">Three-column</p>
            <div class="flex flex-wrap gap-5">

              <!-- 4-4-4 layout -->
              <div class="flex layout-icon sm:w-1/2 cursor-pointer" @click="changeLayout('4-4-4')">
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/3">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/3">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/3">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
              </div>

              <!-- 3-3-6 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('3-3-6')">
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/1 lg:w-1/1 xl:w-1/2">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
              </div>

              <!-- 6-3-3 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('6-3-3')">
                <div class="h-full w-full p-0.5 sm:w-1/1 lg:w-1/1 xl:w-1/2">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
              </div>

              <!-- 3-6-3 layout -->
              <div class="flex flex-wrap layout-icon cursor-pointer" @click="changeLayout('3-6-3')">
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/1 lg:w-1/1 xl:w-1/2">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/3 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="border-b p-3 pb-4">
            <p class="mb-2 text-gray-500 uppercase">Four-column</p>
            <div class="flex flex-wrap gap-5">

              <!-- 3-3-3-3 layout -->
              <div class="flex layout-icon sm:w-1/2 cursor-pointer" @click="changeLayout('3-3-3-3')">
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/4 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/4 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/4 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
                <div class="h-full w-full p-0.5 sm:w-1/2 lg:w-1/4 xl:w-1/4">
                  <div class="card rounded border border-dashed border-gray-500 bg-gray-100 h-full w-full">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex p-4">
            <p class="text-gray-600 text-base">Updating the layout may automatically re-arrange <br> your
              widgets.</p>
            <Button class="!text-base !px-2 !py-1 !rounded ml-auto" type="button" size="xs">
              Apply and Save
            </Button>
          </div>
        </div>
      </template>
    </Dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Button } from 'flowbite-vue'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

const emits = defineEmits(['layout'])

function changeLayout(layout: string) {
  emits('layout', layout)
}

</script>

<style lang="scss" scoped>
.layout-options {
  .layout-icon {
    width: 80px;
    height: 40px;

    .card {
      position: relative;
      display: flex;
      min-width: 0;
      word-wrap: break-word;
    }

    &:hover {
      .card {
        border: 1px solid #1560F6 !important;
        box-shadow: 0 0.125rem 0.25rem 0 rgba(58, 59, 69, 0.2) !important;
      }
    }
  }
}
</style>