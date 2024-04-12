<template>
    <transition name="fade">
        <div @mouseover="show" @mouseleave="hideLater" v-if="isMouseover || isActiveUser || !isPlaying" class="video-header d-flex text-white px-2">
            <div class="p-2">
                {{file.name}}
            </div>
            <!-- <div class="ml-auto p-2">
                <img width="20px" :src="asset(`/images/emoji/emoji-smile.svg`)">
            </div>
            <div class="p-2 views-btn">
                <i class="fal fa-eye mr-2 text-danger"></i>
                {{formattedViewsCount}}
            </div> -->
        </div>
    </transition>
</template>
<script>
export default {
    props: {
        file: {
            type: Object,
            required: true
        },
        fileableId: {
            type: Number,
            required: true
        },
        videoViewsCount: {
            required: true
        },
        isActiveUser: {
            type: Boolean
        },
        isPlaying: {
            type: Boolean
        }
    },
    data: () => ({
        isMouseover: false,
        timeout: null
    }),
    methods: {
        show() {
            clearTimeout(this.timeout)
            this.isMouseover = true
        },
        hideLater() {
            clearTimeout(this.timeout)

            this.timeout = setTimeout(() => {
                this.isMouseover = false
            }, 500)
        }
    },
    computed: {
        formattedViewsCount() {
            if(this.videoViewsCount > 1000) {
                var result = this.videoViewsCount / 1000
                
                if(this.videoViewsCount - (result * 1000) > 99) {
                    return result.toFixed(1)+'K'
                } else {
                    return result.toFixed(0)+'K'
                }
            } else {
                return this.videoViewsCount
            }
        }
    }
}
</script>

<style lang="scss" scoped>
.video-header {
    position: absolute;
    width: 100%;
    top: 0px;
    left: 0px;
    background: rgba(0, 0, 0, 0.603);
    z-index: 1;

    .views-btn {
        cursor: pointer;
    }
}
</style>