<template>
    <div ref="video-player-container">
        <video :autoplay="autoplay" :poster="file.thumbnail" ref="video" class="video-js vjs-big-play-centered"></video>
    </div>
</template>
<script>
// npm dependencies
import videojs from 'video.js'

// local components
import VideoHeader from './components/VideoHeader/index'

export default {
    props: {
        file: {
            type: Object,
            required: true
        },
        autoplay: {
            type: Boolean
        }
    },
    components: {
        VideoHeader
    },
    computed: {
        fileableId() {
            return this.file.fileable_id
        },
        videoViewsCount() {
            return 0
        },
        videoOptions() {
            return {
                controls: true,
                fill: true,
                aspectRatio: '16:9',
                inactivityTimeout: 500,
                sources: [
                    {
                        type: this.file.mime,
                        src: this.file.temporary_url,
                    }
                ],
                playbackRates: [0.5, 1, 1.5, 2]
            }
        },
    },
    data: () => ({
        videoView: null,
        isPlaying: false,
        isActiveUser: true,
        currentTime: null,
    }),
    methods: {
        play() {
            this.player.play()
        },
        pause() {
            this.player.pause()
        }
    },
    mounted() {

        // set video_view variable if it exists
        if(window.video_view) {
            this.videoView = {
                ...window.video_view,
                video_view_id: window.video_view.video_view_id || window.video_view.id
            }
        }

        /**
         * Video Player Event initialization
         * and event listeners.
         */

        this.player = videojs(this.$refs.video, this.videoOptions, () => {
            if(this.videoView && this.videoView.status == 'in-progress') {
                this.player.currentTime(this.videoView.time - 3)
            }
        })

        // add player event listeners
        this.player.one('play', () => {
            this.submitView()
            setInterval(() => {
                if(this.videoView && this.videoView.status == 'in-progress') {
                    if(this.isPlaying) {
                        this.submitView()
                    }
                }
            }, 5000)
        })
        this.player.one('loadedmetadata', () => {
            if(this.fileableId) {
            }
        });
        this.player.on('playing', () => {
            this.$emit('play', this.player)
            this.isPlaying = true
        })
        this.player.on('pause', () => {
            this.$emit('pause', this.player)
            this.submitView()
            this.isPlaying = false
        })
        this.player.on('ended', () => {
            this.submitView('finished')
            this.isPlaying = false
        })
        this.player.on('useractive', () => {
            this.isActiveUser = true
        })
        this.player.on('userinactive', () => {
            this.isActiveUser = false
        })

        /**
         * Detect video control progress bar click
         */
        jQuery(this.player.controlBar.progressControl.el_).find('.vjs-progress-holder').click((event) => {
            this.$emit('progressChanged', this.player)
        });
    },
    beforeDestroy() {
        jQuery(this.player.controlBar.progressControl.el_).unbind()
        if (this.player) {
            this.player.dispose()
        }
    },
    watch: {
        file() {
            this.player.src({
                type: this.file.mime,
                src: this.file.temporary_url,
            })

            this.player.play()
        }
    }
}
</script>
<style lang="scss">
.reaction-control {
    display: none;
    position: absolute;
    top: calc(100% + 10px);
    right: 0px;
    width: 270px;
    background: rgba(0, 0, 0, 0.603);

    &::before {
        content: '';
        width: 0;
        height: 0;
        border-left: 10px solid transparent;
        border-right: 10px solid transparent;
        border-bottom: 10px solid rgba(0, 0, 0, 0.603);
        bottom: 100%;
        right: 10px;
        position: absolute;
    }

    a {
        display: inline-block;
        height: 100%;
        img {
            width: 20px;
            display: inline-block;
            transition: 100ms ease all;
        }

        &:hover {
            img {
                transform: translateY(-10px);
            }
        }
    }

    @media (max-width: 450px) {
        display: none;
    }
}

.video-js {
    overflow: hidden;
    .vjs-control-bar {
        opacity: 1;
        padding: 10px 0px;
        height: initial;
        background: #00000026;

        .vjs-remaining-time {
            margin-left: auto;
        }
        .vjs-progress-control {
            position: absolute;
            width: 100%;
            height: initial;
            top: 0px;

            .vjs-progress-holder {
                height: 4px;
                margin: 0px;

                .vjs-load-progress {
                    height: 4px;
                }

                .vjs-play-progress {
                    height: 4px;
                    background: var(--primary);
                    &::before {
                        top: 50%;
                        transform: translateY(-50%) scale(0);
                    }
                }

                &:hover {
                    .vjs-play-progress {
                        &::before {
                            transform: translateY(-50%) scale(1);
                        }
                    }
                }
            }

            /** css for the reactionable display */
            .reactionable {
                position: absolute;
                bottom: 100%;

                img {
                    width: 15px;
                    transform: translateX(-50%);
                }
            }
        }

        .vjs-control {
            height: initial;
        }
    }

    .video-header {
        position: absolute;
        width: 100%;
        top: 0px;
        left: 0px;
        background: rgba(0, 0, 0, 0.603);
        z-index: 1;
        display: none;

        .views-btn {
            cursor: pointer;
            white-space: nowrap;
        }
    }

    &.vjs-has-started {
        .video-header {
            display: flex;
        }
    }

    &.vjs-has-started.vjs-user-inactive.vjs-playing {
        .vjs-control-bar {
            opacity: 1;
            padding: 0px;
            height: 4px;
            .vjs-control {
                display: none;
            }
            .vjs-progress-control {
                display: block;
            }
        }

        .reaction-control {
            display: none;
        }

        .reactionable {
            display: none;
        }

        .video-header {
            display: none;
        }
    }

    &.vjs-has-started.vjs-user-active.vjs-playing {
        .reactionable {
            opacity: 1!important;
            transform: scale(1) translateY(0)!important;
        }

        .video-header {
            display: flex;
        }
    }

    .reactionable.active {
        display: block!important;
        animation: bounceDown 1.5s!important;
        opacity: 0;
    }

    @keyframes bounceDown {
        0% {
            transform: scale(2) translateY(-3px);
        }
        20% { 
            transform: scale(1.2) translateY(0);
        }
        50% { 
            opacity: 1;
            transform: scale(1) translateY(-3px); 
        }
        70% { 
            transform: scale(1) translateY(0); 
        }
        90% { 
            transform: scale(1) translateY(-3px); 
        }
        100% { 
            opacity: 0;
        }
    }
}
</style>