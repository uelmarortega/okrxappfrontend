<template>
  <div class="px-5 py-3">
    <h5 class="text-md font-semibold">Employment</h5>
    <div class="flex items-center border-b border-gray-300 relative w-full">
      <p
        v-for="(tab, index) in employmentTabs"
        :key="index"
        :class="{ 'text-primary border-b border-blue-500': tab.value === getActiveTab }"
        class="cursor-pointer employment-tab mb-0 px-4 py-4 hover:border-b border-blue-500"
        @click="showTab(tab.value)"
      >
        {{ tab.label }}
      </p>
    </div>
    <PerfectScrollbar class="absolute h-full w-full">
       <RouterView :current_member="current_member" />
    </PerfectScrollbar>
  </div>

</template>
<script setup lang="ts">
//npm
import {ref, computed, type PropType} from 'vue';
import { useRoute, useRouter } from 'vue-router'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'


//type
import type { User } from '@/types/User/User';


const route = useRoute()
const router = useRouter()

defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})


const employmentTabs = ref([ {
          label: "General",
          value: "general",
        },
        {
          label: "Dependents",
          value: "dependents",
        },
        {
          label: "Compensation and Benefits",
          value: "compensation_and_benefits",
        },
        {
          label: "Requirements",
          value: "requirements",
        },
        {
          label: "Offboarding",
          value: "offboarding",
        },
        {
          label: "Performance Record",
          value: "performance_record",
        }])

const showTab = (value:any) => {
  router.push({name:`member.employment.${value}`})
}

const getActiveTab: any = computed(() => {
  let _activeTab = route.fullPath.split("/").pop()

  return _activeTab;
})
</script>
