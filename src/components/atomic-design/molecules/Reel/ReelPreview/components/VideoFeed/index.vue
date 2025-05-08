<template>
    <div class="video-feed rounded">
        <div @click="pause">
            <div class="video-container point-this">
                <video ref="video" :muted="muted" autoplay :style="{ 'object-fit': computedObjectFit }" />
            </div>

            <div class="absolute-center">
                <Spinner color="purple" size="6" v-if="isWaiting" class="spinner" variant="light" label="Loading..." />
                <button v-else-if="!isPlaying" class="play-btn rounded-full p-0">
                    <Fa :icon="['fal','circle-play']" class="h-full" />
                </button>
            </div>
        </div>

        <VTrack v-if="player" :player="player" />
    </div>
</template>
<script>
// npm dependencies
import videojs from 'video.js'
import { Spinner } from 'flowbite-vue'

// relative components
import VTrack from './components/Track'

export default {
    props: {
        reel: {
            type: Object,
            required: true
        },
        muted: {
            type: Boolean
        },
        objectFit: {
            type: String,
        },
    },
    components: {
        VTrack,
        Spinner
    },
    computed: {
        videoOptions() {
            return {
                // controls: false,
                sources: [
                    {
                        src: this.file.imagekit_url + `${this.reel.object_fit === 'cover' ? '?tr=w-400,h-711' : '/ik-master.m3u8?tr=sr-720_1080'}`,
                        type: this.reel.object_fit === 'cover' ? this.file.mime : 'application/x-mpegURL',
                    },
                    {
                        src: this.file.temporary_url,
                        type: this.file.mime,
                    }
                ],
            }
        },
        computedObjectFit() {
            return this.objectFit || this.reel.object_fit
        },
        file() {
            return this.reel.files[0]
        }
    },
    data: () => ({
        dataURL: null,
        videoHeight: null,
        videoWidth: null,
        isWaiting: true,
        isPlaying: false,
        player: null,
    }),
    methods: {
        setSrc() {
            this.player = videojs(this.$refs.video, this.videoOptions, () => {
                // 
            })

            this.player.on('playing', () => {
                this.isWaiting = false
                this.isPlaying = true
            })
            this.player.on('waiting', () => {
                this.isWaiting = true
            })
            this.player.on('pause', () => {
                this.isPlaying = false
            })
            this.player.on('error', () => {
                this.player.play()
            })
        },
        pause() {
            this.player.paused() ? this.player.play() : this.player.pause()
        },
    },
    mounted() {
        this.setSrc()
    }
}
</script>
<style lang="scss" scoped>
.video-container {
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    position: absolute;
    overflow: hidden;

    video {
        display: block;
        position: absolute;
        height: 100%;
        width: 100%;
    }
}

.play-btn {
    background-color: rgba(0, 0, 0, 0.5);
    border: 0;
    color: #fff;
    font-size: 2rem;
    height: 64px;
    width: 64px;
    padding: 0;
    z-index: 1;
}
</style>
<style lang="scss">
.video-feed {
    .vjs-loading-spinner {
        display: none;
    }

    .vjs-error-display {
        display: none;
    }
}
</style>