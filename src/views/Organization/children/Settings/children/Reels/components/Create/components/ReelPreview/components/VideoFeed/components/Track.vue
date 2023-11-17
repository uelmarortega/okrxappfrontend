<template>
    <div class="track">
        <div class="thumb" :style="{width: trackProgress+'%'}">
            <div class="toggle-btn cursor-pointer" @mousedown="handleDragStart"></div>
        </div>
    </div>
</template>
<script>
export default {
    props: {
        player: {
            type: Object,
            required: true
        },
    },
    computed: {
        trackProgress() {
            return (this.currentTime / this.duration) * 100
        },
    },
    data: () => ({
        currentTime: null,
        duration: null,

        mouseInitialPosition: null,
        panelInitialPosition: null,
        dragPosition: null,
        dragging: false,
        tempCurrentTime: null,
    }),
    methods: {
        handleDragStart(e) {
            this.dragging = true
            this.mouseInitialPosition = { x: e.x, y: e.y }
            this.panelInitialPosition = jQuery(this.$el).find('.floating-video-feed').position()
            this.tempCurrentTime = this.currentTime
        },
        handleDragMove(e) {
            if(this.dragging) {
                let x = e.x - this.mouseInitialPosition.x

                var progress_percentage = x / jQuery(this.$el).width()

                this.currentTime = this.tempCurrentTime + (this.player.duration()  * progress_percentage)

                this.player.currentTime(this.currentTime)
            }
        },
        handleDragEnd(ev) {
            if(this.dragging){
                if(ev) {
                    ev.preventDefault()
                }
                
                this.dragging = false
            }
        },
    },
    mounted() {
        this.player.on('timeupdate', () => {
            this.currentTime = this.player.currentTime()
            this.duration = this.player.duration()
        })

        document.addEventListener('mousemove', this.handleDragMove)
        document.addEventListener('mouseup', this.handleDragEnd)
    },
    unmounted() {
        // unbind drag
        document.removeEventListener('mousemove', this.handleDragMove)
        document.removeEventListener('mouseup', this.handleDragEnd)
    },
}
</script>
<style lang="scss" scoped>
.track {
    position: absolute;
    z-index: 2;
    left: 3px;
    right: 3px;
    bottom: 3px;
    height: 20px;

    .thumb {
        position: absolute;
        left: 0px;
        height: 2px;
        background: white;
        bottom: 0px;
        .toggle-btn {
            position: absolute;
            top: 50%;
            transform: translateY(-50%) translateX(100%);
            height: 2px;
            width: 2px;
            border-radius: 50%;
            right: 0px;
            background: white;
            transition: 200ms ease all;
            user-select: none;
        }
    }

    &:hover {
        .toggle-btn {
            height: 10px;
            width: 10px;
        }
    }
}
</style>