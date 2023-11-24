<template>
  <div v-permission="'Huddles.view-all|Huddles.view-own'" possiblyRenderUnableToAccessPage>
    <router-view />
  </div>
</template>
