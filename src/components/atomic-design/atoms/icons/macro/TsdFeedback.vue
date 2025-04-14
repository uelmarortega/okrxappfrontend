<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="customer-360-svgrepo-com"
    :width="width"
    viewBox="0 0 33.95 31.004"
  >
    <g id="Group_3943" data-name="Group 3943">
      <path
        id="Path_2391"
        data-name="Path 2391"
        d="M57.787,40.755a1.326,1.326,0,0,0,.246-1.476h0a1.414,1.414,0,0,0-1.353-.861,1.537,1.537,0,0,0-1.169.492l-.308.308a15.614,15.614,0,1,0-.431,4.614ZM39.7,52.628a12.426,12.426,0,1,1,12.365-13.41l-.308-.308a1.276,1.276,0,0,0-.615-.369,1.432,1.432,0,0,0-1.661.431A1.509,1.509,0,0,0,49.544,41l2.215,2.215A12.424,12.424,0,0,1,39.7,52.628Z"
        transform="translate(-24.2 -24.7)"
        fill="#4b5563"
      />
    </g>
    <g id="Group_3944" data-name="Group 3944" transform="translate(7.875 6.951)">
      <path
        id="Path_2392"
        data-name="Path 2392"
        d="M52.194,54.608v.677a1.523,1.523,0,0,1-1.538,1.538H38.538A1.523,1.523,0,0,1,37,55.285v-.677c0-1.845,2.153-2.953,4.183-3.814.062,0,.123-.062.185-.123a.674.674,0,0,1,.492,0,4.718,4.718,0,0,0,2.707.861,5.163,5.163,0,0,0,2.707-.8.372.372,0,0,1,.492,0c.062,0,.123.062.185.123C50.041,51.655,52.194,52.763,52.194,54.608Z"
        transform="translate(-37 -41.628)"
        fill="#4b5563"
      />
      <ellipse
        id="Ellipse_811"
        data-name="Ellipse 811"
        cx="3.752"
        cy="4.183"
        rx="3.752"
        ry="4.183"
        transform="translate(3.875)"
        fill="#4b5563"
      />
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
      fill: #ffffff !important;
    }
    
  }
}

.dark {
  .gray {
    path {
      fill: #9ca3af !important;
    }
  }
}

.default {
  path {
    fill: #4b5563 !important;
  }  
}


.warning {
  path {
    fill: #ff8a3c;
  }
}

.success {
  path {
    fill: #0be881;
  }
}

.primary {
  path {
    fill: #4D11F6;
  }
}
</style>

