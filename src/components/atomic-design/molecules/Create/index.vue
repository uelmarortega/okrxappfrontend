<template>
  <div class="flex h-full">
    <div class="p-4 h-full flex-grow flex flex-col">
      <div class="mb-4">
        <BreadCrumb />
      </div>
      <form
        @submit.prevent
        @keydown="form.onKeydown($event)"
        class="p-3 tw-container"
        :id="`create_${moduleName.toLowerCase()}_module`"
      >
        <div class="bg-white shadow-xl rounded-md dark:bg-black-700">
          <div class="border-b p-4 flex items-center dark:border-b-gray-600">
            <div class="text-lg text-gray-900 mb-0 mr-auto capitalize dark:text-white">
              Create New {{ moduleName }}
            </div>
            <p @click="discard" class="cursor-pointer text-red-500 mb-0 ml-auto mr-3">Discard</p>
            <Button
              type="button"
              :outline="isDark ? false : true"
              class="!text-base !px-2 !py-1 !rounded"
              @click="submit"
              :disabled="form.busy"
            >
              <spinner class="inline-block mr-2" v-if="form.busy" />
              Save
            </Button>
          </div>

          <div class="flex min-h-[600px]">
            <div class="border-r flex flex-col justify-between p-4 relative w-[260px] dark:border-r-gray-600">
              <div class="listed-links">
                <RouterLink
                  v-for="(menu, index) in menus"
                  :key="index"
                  v-slot="{ href, isActive, navigate }"
                  :to="{ name: menu.link }"
                >
                  <a
                    :href="href"
                    @click="navigate"
                    :class="{ 'link-active': isActive }"
                    class="rounded link-item flex dark:text-black-400"
                  >
                    <div class="flex items-center justify-between">
                      <div>
                        {{ menu.name }}
                      </div>
                      <div
                        :id="`form_errors_${menu.name.toLowerCase()}`"
                        class="flex items-center justify-center rounded-full bg-red-500 text-white text-sm px-2 py-0.5"
                        v-if="form.errors.hasAny(...menu.fields)"
                      >
                        <div>
                          {{ form.errors.only(...menu.fields).length }}
                        </div>
                        <Tooltip
                          ref="tooltip"
                          placement="top"
                          :triggerElId="`form_errors_${menu.name.toLowerCase()}`"
                          size="xl"
                          class=""
                        >
                          <span class="text-white">Invalid Fields</span>
                          <ul class="text-red-500 mt-3 list-disc px-2">
                            <li
                              v-for="(error, index) in form.errors.only(...menu.fields)"
                              :key="index"
                            >
                              <p>{{ error }}</p>
                            </li>
                          </ul>
                        </Tooltip>
                      </div>
                    </div>
                    <!-- add an error catch here  -->
                  </a>
                </RouterLink>
              </div>
              <slot name="action_button"></slot>
            </div>
            <router-view class="p-6 flex-1" :form="form" />
          </div>

          <div class="border-t border-b p-3 flex items-center dark:border-t-gray-600 dark:border-b-gray-600">
            <p @click="discard" class="cursor-pointer text-red-500 mb-0 ml-auto mr-3">Discard</p>
            <Button
              type="button"
              :outline="isDark ? false : true"
              class="!text-base !px-2 !py-1 !rounded"
              @click="submit"
              :disabled="form.busy"
            >
              <spinner class="inline-block mr-2" v-if="form.busy" />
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
import { computed, type PropType } from 'vue'
import { Button, Spinner } from 'flowbite-vue'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'

// common components
import BreadCrumb from '@/components/atomic-design/atoms/BreadCrumb.vue'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

// store
import { useThemeStore } from '@/stores/theme/theme';

const router = useRouter()

// types
import type { Store } from '@/types/Store'

// props
const props = defineProps({
  moduleName: {
    type: String,
    required: true
  },
  moduleList: {
    type: String,
    required: true
  },
  menus: {
    type: Array<any>,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  store: {
    type: Object as PropType<Store>,
    required: true
  }
})

//emits
const emit = defineEmits(['successful', 'failed'])
const isDark = computed(() => useThemeStore().theme === "dark");

function discard() {
  Swal.fire({
    title: `Discard Create ${props.moduleName}`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.close()
      router.push({
        name: props.moduleList
      })
    }
  })
}

function submit() {
  props.store
    .post(props.form)
    .then((data: any) => {
      emit('successful', data)
    })
    .catch((error: any) => {
      emit('failed', error)
      console.error(error)
    })
}
</script>
