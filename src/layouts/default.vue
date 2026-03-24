<template>
  <div class="h-screen flex flex-col">
    <Header />

    <div class="grow relative">
      <CustomMultipane>
        <template v-slot:sidebar="{ isMinimized }">
          <Sidebar class="sidebar" :isMinimized="isMinimized" />
        </template>
        <router-view class="h-full" />
      </CustomMultipane>
    </div>
    <PreBuiltExplainerFloatingPending />
    <SpeechRecognition />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { onBeforeMount, onMounted } from 'vue';

// stores
import { authStore } from '@/stores/auth';
import { cannyStore } from '@/stores/canny';

// libs
import _Prodcamp from '@/lib/Prodcamp';

// components
import Header from '@/components/LayoutComponents/Header/index.vue'
import Sidebar from '@/components/LayoutComponents/Sidebar/index.vue'
import CustomMultipane from '@/components/LayoutComponents/CustomMultipane.vue'
import SpeechRecognition from '@/components/atomic-design/organisms/SpeechRecognition/index.vue'
import PreBuiltExplainerFloatingPending from '@/components/atomic-design/organisms/PreBuiltExplainer/FloatingPending/index.vue'

onBeforeMount(() => {
  // _Prodcamp.initChangeLog()

  setTimeout(() => {
    _Prodcamp.setToken()
    _Prodcamp.initializeFeedbackWidget(authStore().user, authStore().currentOrganization)
    _Prodcamp.initNPSWidget(authStore().user, authStore().currentOrganization)
  }, 1000)
})

onMounted(async () => {
  try {
    await cannyStore().fetchSSOToken()
  }
  catch (error) {
    toast.error('Failed to issue Canny SSO token', {
      position: 'top-right',
    })
  }
})

</script>
<style scoped lang="scss">
.main-content {

  .sidebar,
  .main-view {
    position: absolute;
    height: 100%;
  }

  .sidebar {
    width: 300px;
  }

  .main-view {
    left: 300px;
    right: 0;
    background-color: #f5f5f5;
  }
}
</style>
<style lang="scss">
// hide prodcamp feedback toggle button
.prodcamp-widget_button {
  display: none !important;
}
</style>
