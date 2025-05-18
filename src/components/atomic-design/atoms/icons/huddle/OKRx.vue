<template>
  <svg
    v-if="isActive && !isDark"
    id="infographic"
    xmlns="http://www.w3.org/2000/svg"
    width="31.072"
    height="29.778"
    viewBox="0 0 31.072 29.778"
  >
    <path
      id="Path_1542"
      data-name="Path 1542"
      d="M3.295,13.8a1.294,1.294,0,0,1-.86-2.262L8.261,6.359a1.288,1.288,0,0,1,1.015-.317L19.352,7.262l5.708-5.408a1.295,1.295,0,0,1,1.78,1.881l-6.15,5.826a1.3,1.3,0,0,1-1.046.346L9.544,8.681l-5.39,4.792a1.291,1.291,0,0,1-.86.326Z"
      transform="translate(0.59 -0.854)"
      fill="#4D11F6"
    />
    <path
      id="Path_1543"
      data-name="Path 1543"
      d="M22.5,7.473a.966.966,0,0,1-.686-.285L17.285,2.657A.97.97,0,0,1,17.971,1H22.5a.971.971,0,0,1,.971.971V6.5a.971.971,0,0,1-.971.971Z"
      transform="translate(5.01 -1)"
      fill="#4D11F6"
    />
    <path
      id="Path_1544"
      data-name="Path 1544"
      d="M8.768,18.618v3.56H1v-3.56A1.619,1.619,0,0,1,2.618,17H7.15A1.619,1.619,0,0,1,8.768,18.618Z"
      transform="translate(0.295 3.715)"
      fill="#ff4e66"
    />
    <path
      id="Path_1545"
      data-name="Path 1545"
      d="M16.768,12.618V23.947H9V12.618A1.619,1.619,0,0,1,10.618,11H15.15A1.619,1.619,0,0,1,16.768,12.618Z"
      transform="translate(2.652 1.947)"
      fill="#34d188"
    />
    <path
      id="Path_1546"
      data-name="Path 1546"
      d="M24.768,14.618v8.739H17V14.618A1.619,1.619,0,0,1,18.618,13H23.15A1.619,1.619,0,0,1,24.768,14.618Z"
      transform="translate(5.01 2.535)"
      fill="#ff8a3c"
    />
    <path
      id="Path_1547"
      data-name="Path 1547"
      d="M30.1,24.442H.971a.971.971,0,1,1,0-1.942H30.1a.971.971,0,1,1,0,1.942Z"
      transform="translate(0 5.336)"
      fill="#535a78"
    />
  </svg>
  <svg
    v-else-if="isActive && isDark"
    id="infographic"
    xmlns="http://www.w3.org/2000/svg"
    width="31.072"
    height="29.778"
    viewBox="0 0 31.072 29.778"
  >
    <path
      id="Path_1542"
      data-name="Path 1542"
      d="M3.295,13.8a1.294,1.294,0,0,1-.86-2.262L8.261,6.359a1.288,1.288,0,0,1,1.015-.317L19.352,7.262l5.708-5.408a1.295,1.295,0,0,1,1.78,1.881l-6.15,5.826a1.3,1.3,0,0,1-1.046.346L9.544,8.681l-5.39,4.792a1.291,1.291,0,0,1-.86.326Z"
      transform="translate(0.59 -0.854)"
      fill="#ffffff"
    />
    <path
      id="Path_1543"
      data-name="Path 1543"
      d="M22.5,7.473a.966.966,0,0,1-.686-.285L17.285,2.657A.97.97,0,0,1,17.971,1H22.5a.971.971,0,0,1,.971.971V6.5a.971.971,0,0,1-.971.971Z"
      transform="translate(5.01 -1)"
      fill="#ffffff"
    />
    <path
      id="Path_1544"
      data-name="Path 1544"
      d="M8.768,18.618v3.56H1v-3.56A1.619,1.619,0,0,1,2.618,17H7.15A1.619,1.619,0,0,1,8.768,18.618Z"
      transform="translate(0.295 3.715)"
      fill="#ffffff"
    />
    <path
      id="Path_1545"
      data-name="Path 1545"
      d="M16.768,12.618V23.947H9V12.618A1.619,1.619,0,0,1,10.618,11H15.15A1.619,1.619,0,0,1,16.768,12.618Z"
      transform="translate(2.652 1.947)"
      fill="#ffffff"
    />
    <path
      id="Path_1546"
      data-name="Path 1546"
      d="M24.768,14.618v8.739H17V14.618A1.619,1.619,0,0,1,18.618,13H23.15A1.619,1.619,0,0,1,24.768,14.618Z"
      transform="translate(5.01 2.535)"
      fill="#ffffff"
    />
    <path
      id="Path_1547"
      data-name="Path 1547"
      d="M30.1,24.442H.971a.971.971,0,1,1,0-1.942H30.1a.971.971,0,1,1,0,1.942Z"
      transform="translate(0 5.336)"
      fill="#ffffff"
    />
  </svg>
  <svg
    v-else
    id="infographic"
    xmlns="http://www.w3.org/2000/svg"
    width="19.142"
    height="18.344"
    viewBox="0 0 19.142 18.344"
    class="icon"
  >
    <path
      id="Path_1542"
      data-name="Path 1542"
      d="M2.8,9.077a.8.8,0,0,1-.53-1.393l3.589-3.19a.794.794,0,0,1,.625-.2l6.207.752,3.516-3.331a.8.8,0,0,1,1.1,1.159L13.515,6.467a.8.8,0,0,1-.644.213L6.647,5.924,3.327,8.876a.8.8,0,0,1-.53.2Z"
      transform="translate(-0.405 -1.101)"
      fill="#535a78"
    ></path>
    <path
      id="Path_1543"
      data-name="Path 1543"
      d="M20.39,4.988a.6.6,0,0,1-.423-.175L17.176,2.021A.6.6,0,0,1,17.6,1H20.39a.6.6,0,0,1,.6.6V4.39a.6.6,0,0,1-.6.6Z"
      transform="translate(-3.441 -1)"
      fill="#535a78"
    ></path>
    <path
      id="Path_1544"
      data-name="Path 1544"
      d="M5.785,18V20.19H1V18a1,1,0,0,1,1-1H4.788A1,1,0,0,1,5.785,18Z"
      transform="translate(-0.202 -4.239)"
      fill="#bdc1cc"
    ></path>
    <path
      id="Path_1545"
      data-name="Path 1545"
      d="M13.785,12v6.979H9V12a1,1,0,0,1,1-1h2.791A1,1,0,0,1,13.785,12Z"
      transform="translate(-1.822 -3.024)"
      fill="#9ca0b1"
    ></path>
    <path
      id="Path_1546"
      data-name="Path 1546"
      d="M21.785,14v5.384H17V14a1,1,0,0,1,1-1h2.791A1,1,0,0,1,21.785,14Z"
      transform="translate(-3.441 -3.429)"
      fill="#535a78"
    ></path>
    <path
      id="Path_1547"
      data-name="Path 1547"
      d="M18.543,23.7H.6a.6.6,0,1,1,0-1.2H18.543a.6.6,0,0,1,0,1.2Z"
      transform="translate(0 -5.352)"
      fill="#787e95"
    ></path>
  </svg>
</template>
<script setup lang="ts">
import { computed } from 'vue'

//store
import { useThemeStore } from '@/stores/theme/theme';

defineProps({
  isActive: {
    type: Boolean
  }
})

const isDark = computed(() => useThemeStore().theme === "dark")
</script>
