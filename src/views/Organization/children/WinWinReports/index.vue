<template>
  <div v-permission="'WIN:WIN Reports.view-all|WIN:WIN Reports.view-own'" possiblyRenderUnableToAccessPage>
    <router-view />
  </div>
</template>
