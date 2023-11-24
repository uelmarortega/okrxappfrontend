<template>
  <div v-permission="'Report Outs.view-all|Report Outs.view-own'" possiblyRenderUnableToAccessPage>
    <router-view />
  </div>
</template>
