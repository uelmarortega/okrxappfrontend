<template>
  <div>
    <router-link :to="{ name: 'huddle.main.okrxs' }" custom v-slot="{ isActive, href, navigate, route }">
      <a v-tippy="{ content: 'OKRx Scoreboards', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2 text-lg" :href="href" @click="(evt) => {
          navigate(evt)
          macroControl.updateCurrentPage(route.name)
        }
        " :class="macroControl.getClass(route.name)">
      <OKRxIcon :is-active="isActive" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark"
          width="20" />
      </a>
    </router-link>

    <router-link :to="{ name: 'huddle.main.okrxs', query: { sub: 'chatgpt' } }" custom v-slot="{ isActive, href, navigate, route }">
      <a id="okrx-generator-icon" v-tippy="{ content: 'OKRx Generator', placement: 'left' }" class="block relative w-[35px] h-[35px] rounded mb-2 text-lg mx-auto" :href="href" @click="(evt) => {
          navigate(evt)
          macroControl.updateCurrentPage(route.name)
        }
        " :class="isActive && $route.query?.sub === 'chatgpt' ? macroControl.getClass(route.name) : ''">
        <ChatGptIcon class="absolute-center" :class="isActive && $route.query?.sub === 'chatgpt' ? 'success' : 'dark'" />
      </a>
    </router-link>
  </div>
</template>
<script setup lang="ts">
// common components
import OKRxIcon from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import ChatGptIcon from '@/components/atomic-design/atoms/icons/macro/ChatGpt.vue'

defineProps({
  macroControl: {
    type: Object,
    required: true
  },
})
</script>