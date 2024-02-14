<template>
  <div class="p-3 my-4">
    <div class="w-[800px] mx-auto">
      <div class="text-left">
        <h1 class="text-gray-900 font-semibold text-lg">Integrations</h1>
        <p class="text-gray-700 text-base font-medium">Integrate OKRx app into your favorite tools to explode your
          business and team productivity</p>
      </div>
      <div class="mt-4">
        <ul class="list-none">
          <li class="flex items-start space-x-3 p-5 border border-gray-100/90 bg-gray-100/50 rounded-md"
            v-for="(app, index) in apps" :key="index">
            <div>
              <img :src="app.img_src" class="w-11 h-11" />
            </div>
            <div class="flex space-y-1">
              <div class="flex-col mx-4">
                <h1 class="text-gray-900 font-semibold text-md tracking-normal">{{ app.name }}</h1>
                <div>
                  <p class="text-gray-700 font-normal tracking-normal">{{ app.description }}</p>
                </div>
              </div>
              <div class="flex self-end">
                <a v-if="!app.is_connected" :href="appUrl(app.login_url)"
                  class="text-base border border-blue-500 px-2.5 tracking-wide py-1.5 rounded-[3px] text-blue-500 hover:bg-blue-500 hover:text-white transition duration-75">
                  Connect
                </a>
                <button 
                  v-else 
                  @click="logOut(app)"
                  :disabled="isLoading"
                  class="text-base border border-yellow-500 px-2.5 tracking-wide py-1.5 rounded-[3px] text-yellow-500 hover:bg-yellow-500 hover:text-white transition duration-75"
                >
                  Logout
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//utils
import { onMounted, reactive, ref } from 'vue'
import axios from 'axios'

//store
import { authStore } from '@/stores/auth'

const isLoading = ref(false)
const apps = reactive([
  {
    img_src: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg",
    categories: ["communication"],
    name: "Microsoft Teams",
    key: "azure",
    description:
      "Microsoft Teams is a workplace communication tool offering chat, video meetings, and Office 365 integration.",
    is_disabled: false,
    is_connected: false,
    login_url: 'oauth/provider/azure',
    logout_url: 'oauth/provider/azure/logout'
  },
])

function appUrl(url: string) {
  return `${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/${url}`
}

function logOut(app: any) {
  Swal.fire({
    title: `Do you want to logout to ${app.name}?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
  }).then((result) => {
    if (result.isConfirmed) {
      isLoading.value = true
      axios.post(appUrl(app.logout_url))
        .then(() => {
          app.is_connected = false
          toast.success(`Successfully logout to ${app.name}`)
        })
        .catch(() => {
          toast.error(`Something went wrong when attempting to log-out to ${app.name}`)
        })
        .finally(() => {
          isLoading.value = false
        })
    }
  })
}

function getIntegrations() {
  authStore().getIntegrations()
    .then((response: any) => {
      if (response.length) {
        apps.forEach(function (element, index) {
          if (response.includes(element['key'])) {
            apps[index]['is_connected'] = true
          }
        })
      }
    })
}

onMounted(() => {
  getIntegrations()
})
</script>
