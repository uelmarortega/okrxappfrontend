<template>
  <div>
    <router-link :to="{ name: 'huddle.main.okrxs' }" custom v-slot="{ isActive, href, navigate, route }">
      <a v-tippy="{ content: 'OKRx Scoreboards', placement: 'left' }" class="block relative w-full h-[40px] rounded mb-2 text-lg" :href="href" @click="(evt) => {
          navigate(evt)
          macroControl.updateCurrentPage(route.name)
        }
        " :class="macroControl.getClass(route.name) + (isActive ? 'bg-blue-100 dark:bg-black-600' : '')">
      <OKRxIcon :is-active="isActive" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] dark"
          width="20" />
      </a>
    </router-link>
    <router-link :to="{ name: 'huddle.main.okrxs', query: { sub: okrxSubquery } }" >
      <a>
         <okrxMacroIcons v-if="isOkrxMacro" @update:okrxSubquery="changeOkrxSubquery" :okrxSubquery="okrxSubquery"/>
      </a>
    </router-link>

    <router-link v-if="useSubscription().hasSubscriptionTier(Tier.Advanced)" :to="{ name: 'huddle.main.okrxs', query: { sub: 'chatgpt' } }" custom v-slot="{ isActive, href, navigate, route }">
      <a id="okrx-generator-icon" v-tippy="{ content: 'OKRx Generator', placement: 'left' }" class="block relative w-[35px] h-[35px] rounded mb-2 text-lg mx-auto" :href="href" @click="(evt) => {
          navigate(evt)
          macroControl.updateCurrentPage(route.name)
        }
        " :class="isActive && $route.query?.sub === 'chatgpt' ? macroControl.getClass(route.name) + (isActive ? 'bg-blue-100 dark:bg-black-600' : 'success') : ''">
        <ChatGptIcon class="absolute-center" :class="isActive && $route.query?.sub === 'chatgpt' ? 'white' : 'default'" />
      </a>
    </router-link>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed,ref } from 'vue'
import { useRoute } from 'vue-router';
// common components
import OKRxIcon from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import ChatGptIcon from '@/components/atomic-design/atoms/icons/macro/ChatGpt.vue'
//related components
import okrxMacroIcons from './OkrxMacroIcons.vue'
import useSubscription from '@/composables/utils/Subscription/useSubscription';
import Tier from '@/enum/modules/subscription/Tier';

defineProps({
  macroControl: {
    type: Object,
    required: true
  },
})

const route = useRoute()

const okrxSubquery = ref<string>('')

const isOkrxMacro = computed(() =>{
   return route.name === 'huddle.main.okrxs'
})

function changeOkrxSubquery(data:string){
  okrxSubquery.value = data
}
</script>