<template>
  <div class="flex h-full">
    <div class="p-4 h-full flex-grow flex flex-col">
      <div class="mb-4">
        <BreadCrumb />
      </div>
      <form @submit.prevent="submit" @keydown="form.onKeydown($event)" class="p-3 tw-container"
        :id="`create_${moduleName.toLowerCase()}_module`">
        <div class="bg-white shadow-xl rounded-md">
          <div class="border-b p-4 flex items-center">
            <div class="text-lg text-gray-900 mb-0 mr-auto capitalize">
              Edit {{ moduleName }}
            </div>
            <p @click="discard" class="cursor-pointer text-red-500 mb-0 ml-auto mr-3">Discard</p>
            <Button type="button" outline class="!text-base !px-2 !py-1 !rounded" @click="submit" :disabled="form.busy">
              <spinner class="inline-block mr-2" v-if="form.busy" />
              Save
            </Button>
          </div>

          <div class="flex min-h-[600px]">
            <div class="border-r p-4 relative w-[260px]">
              <div class="listed-links">
                <RouterLink v-for="(menu, index) in menus" :key="index" v-slot="{ href, isActive, navigate }"
                  :to="{ name: menu.link }">
                  <a :href="href" @click="navigate" :class="{ 'link-active': isActive }" class="rounded link-item flex">
                    <div class="flex items-center justify-between">
                      <div>
                        {{ menu.name }}
                      </div>
                      <div :id="`form_errors_${menu.name.toLowerCase()}`"
                        class="flex items-center justify-center rounded-full bg-red-500 text-white text-sm px-2 py-0.5"
                        v-if="form.errors.hasAny(...menu.fields)">
                        <div>
                          {{ form.errors.only(...menu.fields).length }}
                        </div>
                        <Tooltip ref="tooltip" placement="top" :triggerElId="`form_errors_${menu.name.toLowerCase()}`"
                          size="xl" class="">
                          <span class="text-white">Invalid Fields</span>
                          <ul class="text-red-500 mt-3">
                            <li v-for="(error, index) in form.errors.only(...menu.fields)" :key="index">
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
            </div>
            <router-view class="p-6 grow" :form="form" :details="details"></router-view>
          </div>

          <div class="border-t border-b p-3 flex items-center justify-between">
            <div class="flex items-center ml-3">
              <button type="button" class="outline-none border-none text-red-500">
                <Fa :icon="['fal', 'trash-alt']" class="mr-1" />
                Delete
              </button>
            </div>
            <div class="flex items-center">
              <p @click="discard" class="cursor-pointer text-red-500 mb-0 ml-auto mr-3">Discard</p>
              <Button type="button" class="!text-base !px-2 !py-1 !rounded" outline @click="submit" :disabled="form.busy">
                <spinner class="inline-block mr-2" v-if="form.busy" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue'
import { Button, Spinner } from 'flowbite-vue'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'

// common components
import BreadCrumb from '@/components/atomic-design/atoms/BreadCrumb.vue'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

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
  id: {
    type: String,
    required: true,
  },
  eagerLoads: {
    type: Array,
    required: true,
  },
  store: {
    type: Object as PropType<Store>,
    required: true
  }
})

//refs
const router = useRouter()
const details = ref({})

//emits
const emit = defineEmits(['successful', 'failed'])

function discard() {
  Swal.fire({
    title: `Discard Create ${props.moduleName}`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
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

function fetch() {
  props.store
    .find(props.id, {
      eager_loads: props.eagerLoads
    })
    .then((data: any) => {
      details.value = data
      console.log('fetch', data)
    })
    .catch((error: any) => {
      console.error('error', error)
    })

}

onMounted(() => fetch())
</script>
