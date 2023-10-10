<template>
  <div class="flex h-full">
    <div class="p-4 h-full flex-grow flex flex-col">
      <div class="mb-4"><BreadCrumb /></div>
      <form class="p-3 tw-container" id="1_1_meeting_form">
        <div class="bg-white shadow-xl rounded-md">
          <div class="border-b p-4 flex items-center">
            <div class="text-lg text-gray-900 mb-0 mr-auto capitalize">Create New {{ moduleName }}</div>
            <p @click="discard" class="cursor-pointer text-red-500 mb-0 ml-auto mr-3">Discard</p>
            <Button type="button" outline class="rounded-md">
              <spinner class="inline-block mr-2" />
              Save
            </Button>
          </div>

          <div class="flex min-h-[600px]">
            <div class="border-r p-4 relative w-[260px]">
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
                  class="rounded link-item flex"
                >
                  <div>{{ menu.name }}</div>
                  <!-- add an error catch here  -->
                </a>
                </RouterLink>
              </div>
            </div>
            <router-view class="p-6 grow" :form="form"></router-view>
          </div>

          <div class="border-t border-b p-3 flex items-center">
            <p @click="discard" class="cursor-pointer text-red-500 mb-0 ml-auto mr-3">Discard</p>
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
import Swal from 'sweetalert2';

// common components
import BreadCrumb from '@/components/atomic-design/atoms/BreadCrumb.vue'

// lib
import Form from '@/lib/Form'

// store
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()
const router = useRouter()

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
    type: Array,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
})

function discard() {
  Swal.fire({
    title: `Discard Create ${props.moduleName}`,
    text: "Are you sure?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.close()
      router.push({
        name: props.moduleList,
      })
    }
  })
}


</script>
