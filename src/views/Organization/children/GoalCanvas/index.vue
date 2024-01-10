<template>
  <div v-permission="'Goal Canvas.view-all|Goal Canvas.manage'" possiblyRenderUnableToAccessPage>
    <router-view />
  </div>
</template>

