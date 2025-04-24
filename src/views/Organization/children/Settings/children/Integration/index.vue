<template>
  <div class="p-6">
    <div>
      <div class="text-left">
        <h1 class="text-gray-900 font-semibold text-lg dark:text-white">Integrations</h1>
        <p class="text-gray-700 text-base font-medium dark:text-black-400">Integrate OKRx app into your favorite tools to explode your
          business and team productivity</p>
      </div>
      <div class="mt-4">
        <ul class="list-none space-y-3">
          <li class="flex items-start justify-start p-5 border border-gray-100/90 bg-gray-100/50 rounded-md dark:border-gray-600 dark:bg-black-600"
            v-for="(app, index) in apps" :key="index">
            <div>
              <img :src="app.img_src" class="w-11 h-11" />
            </div>
            <div class="flex-col grow mx-4">
              <div>
                <h1 class="text-gray-900 font-semibold text-md tracking-normal dark:text-white">{{ app.name }}</h1>
              </div>
              <div>
                <p class="text-gray-700 font-normal tracking-normal dark:text-black-400">{{ app.description }}</p>
              </div>
            </div>
            <div class="flex self-end">
              <button v-if="!app.is_connected" type="button" @click="login(app)"
                class="text-base border border-blue-500 px-2.5 tracking-wide py-1.5 rounded-[3px] text-indigo-500 hover:bg-blue-500 hover:text-white transition duration-75 dark:text-white dark:border-white dark:hover:border-blue-500">
                Connect
              </button>
              <button v-else @click="disconnect(app)" :disabled="isLoading"
                class="text-base border border-yellow-500 px-2.5 tracking-wide py-1.5 rounded-[3px] text-yellow-500 hover:bg-yellow-500 hover:text-white transition duration-75">
                Disconnect
              </button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//utils
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import axios from 'axios'

//store
import { authStore } from '@/stores/auth'
import { oauthProviderStore } from '@/stores/oauth_provider'

//type
type Apps = {
  img_src: string
  categories: Array<string>
  name: string
  key: string
  description: string
  is_disabled: boolean
  is_connected: boolean
  login_url: string
  logout_url: string
}

const isLoading = ref(false)
const apps = reactive([
  {
    img_src: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg",
    categories: ["communication"],
    name: "Microsoft Teams",
    key: "microsoft",
    description:
      "Microsoft Teams is a workplace communication tool offering chat, video meetings, and Office 365 integration.",
    is_disabled: false,
    is_connected: false,
    login_url: `oauth/provider/microsoft`,
    logout_url: 'oauth/provider/microsoft/logout'
  },
  {
    img_src: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
    categories: ["communication"],
    name: "Google",
    key: "google",
    description:
      "The Google Calendar integration enables creating, updating, and deleting calendar events.",
    is_disabled: false,
    is_connected: false,
    login_url: `oauth/provider/google`,
    logout_url: 'oauth/provider/google/logout'
  },
])
const oauth_providers = computed(() => {
  return oauthProviderStore().entries.filter(entry => entry.user_id === authStore().user?.user_id)
})

function appUrl(url: string) {
  return `${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/${url}`
}

function login(app: Apps) {
  const login_url = appUrl(app.login_url)

  axios.get(login_url)
    .then((auth_url: any) => {
      const new_window = openWindow(auth_url.data, `SIGN-IN WITH ${app.name}`)

      if (new_window) {
        new_window.location.href = auth_url.data
      }
    })
    .catch((e) => console.error('failed to authenticate', e))
}

function disconnect(app: Apps) {
  Swal.fire({
    title: `Do you want to disconnect to ${app.name}?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
  }).then((result) => {
    if (result.isConfirmed) {
      isLoading.value = true
      axios.post(appUrl(app.logout_url))
        .then(() => {
          app.is_connected = false
          toast.success(`Successfully disconnected to ${app.name}`, {
            position: 'top-right',
          })
          oauthProviderStore().entries = oauthProviderStore().entries.filter((entry: { provider: string; }) => entry.provider !== app.key)
        })
        .catch(() => {
          toast.error(`Something went wrong when attempting to disconnect to ${app.name}`)
        })
        .finally(() => {
          isLoading.value = false
        })
    }
  })
}

function checkConnectedProviders() {
  const providers = oauth_providers.value

  if (providers?.length) {
    apps.forEach(function (element, index) {
      if (providers.find(oauth_provider => oauth_provider.provider === element['key']) != null) {
        apps[index]['is_connected'] = true
      }
    })
  }
}

function openWindow(url: string, title: string, options: any = {}) {
  if (typeof url === 'object') {
    options = url;
    url = '';
  }

  options = { url, title, width: 600, height: 720, ...options };
  const dualScreenLeft = window.screenLeft !== undefined ? window.screenLeft : window.screenLeft;
  const dualScreenTop = window.screenTop !== undefined ? window.screenTop : window.screenTop;
  const width = window.innerWidth || document.documentElement.clientWidth || window.screen.width;
  const height = window.innerHeight || document.documentElement.clientHeight || window.screen.height;
  options.left = ((width / 2) - (options.width / 2)) + dualScreenLeft;
  options.top = ((height / 2) - (options.height / 2)) + dualScreenTop;
  const optionsStr = Object.keys(options).reduce((acc: string[], key: string) => {
    acc.push(`${key}=${options[key]}`);
    return acc;
  }, []).join(',');
  const newWindow = window.open(url, title, optionsStr);
  if (newWindow) {
    newWindow.focus();
  }
  return newWindow;
}

function onMessage(e: { origin: string; data: { status: string; provider: string; oauth_provider: any }; }) {
  if (e.origin !== import.meta.env.VITE_BACKEND_URL || !e.data.status) {
    return
  }

  const app = apps.find(app => app.key === e.data.provider)

  const name = app ? app.name : ''
  if (e.data.status === 'success') {
    if (app) {
      oauthProviderStore().entries.push(JSON.parse(e.data.oauth_provider.replace(/&quot;/g, '"')))
      app.is_connected = true
    }

    toast.success(`Successfully connected to ${name}`, {
      position: 'top-right',
    })
  } else {
    toast.error(`Unable to connect to ${name}`)
  }
}

onMounted(() => {
  window.addEventListener('message', onMessage, false)

  checkConnectedProviders()
})

onBeforeUnmount(() => {
  window.removeEventListener('message', onMessage)
})
</script>
