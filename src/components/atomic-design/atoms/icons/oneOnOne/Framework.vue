<template>
  <svg xmlns="http://www.w3.org/2000/svg" :width="width" viewBox="0 0 17.979 19.296">
    <g id="Icon_feather-codesandbox" data-name="Icon feather-codesandbox" transform="translate(1.025 0.777)">
      <path id="Path_2198" data-name="Path 2198"
        d="M20.43,15.391V8.311a1.77,1.77,0,0,0-.885-1.531l-6.2-3.54a1.77,1.77,0,0,0-1.77,0l-6.2,3.54A1.77,1.77,0,0,0,4.5,8.311v7.08a1.77,1.77,0,0,0,.885,1.531l6.2,3.54a1.77,1.77,0,0,0,1.77,0l6.2-3.54a1.77,1.77,0,0,0,.885-1.531Z"
        transform="translate(-4.5 -3.003)" fill="none" stroke="#4b5563" stroke-linecap="round" stroke-linejoin="round"
        stroke-width="1.5" />
      <path id="Path_2199" data-name="Path 2199" d="M11.25,6.315l3.983,2.3,3.983-2.3"
        transform="translate(-7.268 -4.361)" fill="none" stroke="#4b5563" stroke-linecap="round" stroke-linejoin="round"
        stroke-width="1.5" />
      <path id="Path_2200" data-name="Path 2200" d="M8.483,24.894V20.3L4.5,18" transform="translate(-4.5 -9.152)"
        fill="none" stroke="#4b5563" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
      <path id="Path_2201" data-name="Path 2201" d="M28.733,18,24.75,20.3v4.593" transform="translate(-12.803 -9.152)"
        fill="none" stroke="#4b5563" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
      <path id="Path_2202" data-name="Path 2202" d="M4.905,10.44l7.726,4.469,7.726-4.469"
        transform="translate(-4.666 -6.052)" fill="none" stroke="#4b5563" stroke-linecap="round" stroke-linejoin="round"
        stroke-width="1.5" />
      <path id="Path_2203" data-name="Path 2203" d="M18,26.921V18" transform="translate(-10.035 -9.152)" fill="none"
        stroke="#4b5563" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps({
  width: {
    type: [Number],
    default: 30
  }
})
</script>
<style lang="scss" scoped>
.dark {
  .white {
    path {
      stroke: #ffffff !important;
    }
    
  }
}

.dark {
  .gray {
    path {
      stroke: #9ca3af !important;
    }
  }
}

.default {
  path {
    stroke: #4b5563 !important;
  }  
}


.warning {
  path {
    stroke: #ff8a3c;
  }
}

.success {
  path {
    stroke: #0be881;
  }
}

.primary {
  path {
    stroke: #4D11F6;
  }
}
</style>

