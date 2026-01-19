<template>
  <Teramind v-if="authStore().isCurrentOrganizationGoTeam" :actionable-id="oneOnOne.one_on_one_id" :actionable-type="Model.OneOnOne" :actionable-data="oneOnOne" />
  <div class="flex" v-else>
    <div class="container text-center absolute-center">
      <div class="text-lg font-semibold mb-5 dark:text-white">Teramind is not available in this organization
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'


// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import Teramind from '@/components/atomic-design/organisms/Macros/Teramind/index.vue'
import Model from '@/enum/modules/Model';
import { authStore } from '@/stores/auth';

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})
</script>
