<template>
  <div class="flex h-full">
    <div class="p-4 h-full flex-grow flex flex-col">
      <div class="mb-4"><BreadCrumb /></div>
      <form class="p-3 tw-container" id="1_1_meeting_form">
        <div class="bg-white shadow-md rounded-md">
          <div class="border-b p-4 flex items-center">
            <div class="text-lg text-gray-900 mb-0 mr-auto">Create New 1:1 Meeting Room</div>
            <p class="cursor-pointer text-red-500 mb-0 ml-auto mr-3">Discard</p>
            <Button type="button" outline class="rounded-md">
              <spinner class="inline-block mr-2" />
              Save
            </Button>
          </div>

          <div class="flex min-h2-600">
            <div class="border-r p-4 relative w-[200px]">
              <div class="listed-links">
                <RouterLink
                  v-slot="{ href, isActive, navigate }"
                  :to="{ name: 'one_on_ones.create.general' }"
                >
                  <a
                    :href="href"
                    @click="navigate"
                    :class="{ 'link-active': isActive }"
                    class="rounded link-item flex"
                  >
                    <div>General</div>
                  </a>
                </RouterLink>
                <RouterLink
                  v-slot="{ href, isActive, navigate }"
                  :to="{ name: 'one_on_ones.create.schedule' }"
                >
                  <a
                    :href="href"
                    @click="navigate"
                    :class="{ 'link-active': isActive }"
                    class="rounded link-item flex"
                  >
                    <div>Schedule</div>
                  </a>
                </RouterLink>
                <RouterLink
                  v-slot="{ href, isActive, navigate }"
                  :to="{ name: 'one_on_ones.create.macro' }"
                >
                  <a
                    :href="href"
                    @click="navigate"
                    :class="{ 'link-active': isActive }"
                    class="rounded link-item flex"
                  >
                    <div>Macro</div>
                  </a>
                </RouterLink>
              </div>
            </div>
            <router-view></router-view>
          </div>

          <div class="border-t border-b p-3 flex items-center">
            <p class="cursor-pointer text-red-500 mb-0 ml-auto mr-3">Discard</p>
            <Button type="button" outline>
              <spinner class="inline-block mr-2" />
              Save
            </Button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// common components
import BreadCrumb from '@/components/atomic-design/atoms/BreadCrumb.vue'

// lib
import Form from '@/lib/Form'
</script>
