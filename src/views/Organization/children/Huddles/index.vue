<template>
  <div v-permission="'Huddles.view-all|Huddles.view-own|Huddles.update-own'">
    <router-view />
  </div>
</template>
