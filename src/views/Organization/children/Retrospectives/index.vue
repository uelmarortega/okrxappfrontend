<template>
  <div v-permission="'Retrospectives.view-all|Retrospectives.view-own'" possiblyRenderUnableToAccessPage>
    <router-view />
  </div>
</template>
