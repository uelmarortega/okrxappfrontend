<template>
  <div v-permission="'Team Members.view-all'" possiblyRenderUnableToAccessPage>
    <router-view />
  </div>
</template>
