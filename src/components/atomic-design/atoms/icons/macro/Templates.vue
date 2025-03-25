<template>
    <svg xmlns="http://www.w3.org/2000/svg" width="21.376" height="21.377" viewBox="0 0 21.376 21.377" v-if="!isActive">
    <g id="Group_3209" data-name="Group 3209" transform="translate(-1882.162 -180.304)">
        <rect id="Rectangle_2393" data-name="Rectangle 2393" width="8.629" height="8.629" rx="2" transform="translate(1882.162 182.266)" fill="#bdc1cc"/>
        <rect id="Rectangle_2396" data-name="Rectangle 2396" width="8.771" height="8.771" rx="2" transform="translate(1897.336 180.304) rotate(45)" fill="#2f385b"/>
        <rect id="Rectangle_2394" data-name="Rectangle 2394" width="8.629" height="8.629" rx="2" transform="translate(1882.162 193.052)" fill="#9ca0b1"/>
        <rect id="Rectangle_2395" data-name="Rectangle 2395" width="8.629" height="8.629" rx="2" transform="translate(1892.948 193.052)" fill="#535a78"/>
    </g>
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" width="21.376" height="21.377" viewBox="0 0 21.376 21.377" v-else>
    <g id="Group_3209" data-name="Group 3209" transform="translate(-1882.162 -180.304)">
        <rect id="Rectangle_2393" data-name="Rectangle 2393" width="8.629" height="8.629" rx="2" transform="translate(1882.162 182.266)" fill="#4D11F6"/>
        <rect id="Rectangle_2396" data-name="Rectangle 2396" width="8.771" height="8.771" rx="2" transform="translate(1897.336 180.304) rotate(45)" fill="#0b153e"/>
        <rect id="Rectangle_2394" data-name="Rectangle 2394" width="8.629" height="8.629" rx="2" transform="translate(1882.162 193.052)" fill="#4D11F6"/>
        <rect id="Rectangle_2395" data-name="Rectangle 2395" width="8.629" height="8.629" rx="2" transform="translate(1892.948 193.052)" fill="#4d11f62e"/>
    </g>
    </svg>

</template>
<script setup lang="ts">
defineProps({
    isActive: {
        type: Boolean,
        required: false
    }
})
</script>
<style lang="scss" scoped>
    .muted {
        path{
            fill: #b9bbbc;
        }
    }

    .dark {
        path{
            fill: #1d1d1d;
        }
    }

    .gray-dark {
        path{
            fill: var(--gray-dark);
        }
    }

    .warning {
        path{
            fill: #ff8a3c;
        }
    }

    .success {
        path{
            fill: #0be881;
        }
    }
    
    .primary {
        path{
            fill: var(--primary);
        }
    }
</style>