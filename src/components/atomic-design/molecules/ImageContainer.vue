<template>
    <div class="image-container" :style="`width: ${width}; height: ${computed_height}`">
        <transition :name="applyTransition ? 'fade' : ''">
            <!-- the actual image will be displayed on this DIV tag -->
            <div v-if="loaded" :style="`background-image: url('${loadedImgSrc}'); background-size: ${contain ? 'contain' : 'cover'}`" class="image-div"/>
        </transition>

        <!-- this is for the image placeholder and spinner -->
        <div class="image-placeholder">
            <!-- if there is no src or image load failed -->
            <Fa :icon="['fal', 'fa-image']" class="d-block" v-if="(src === null || error) && !placeholder"/>
            
            <div v-if="(src === null || error) && placeholder">
                {{placeholder}}
            </div>
        </div>

        <!-- this IMG tag is invisible it's purpose is for auto dimension only -->
        <img :src="src" style="" alt="">
    </div>
</template>
<script>
export default {
    name: 'ImageContainer',
    props: {
        src: {
            type: String,
            default: null
        },
        height: {
            type: String,
            default: 'initial'
        },
        width: {
            type: String,
            default: 'initial'
        },
        preLoadedHieght: {
            type: String,
            default: null
        },
        placeholder: {
            type: String
        },
        contain: {
            type: Boolean,
        }
    },
    computed: {
        computed_height() {
            if(this.src === null || this.error) {
                // if src is equal to null or failed to load image, priority height is preloadedHiehgt if any
                return this.preLoadedHieght || this.height
            } else {
                // if img is not loaded yet, use pre-loaded height
                return this.loaded ? this.height : this.preLoadedHieght
            }
        }
    },
    data: () => ({
        loaded: true,
        loadedImgSrc: null,
        applyTransition: false,
        error: false
    }),
    methods: {
        loadImage(src) {
            this.loadedImgSrc = null

            if(src) {
                this.loaded = false

                // observe time and put transition if it took more than 2 seconds
                var timestamp = getTimeStamp()

                    
                // load the image from src
                var tempImg = document.createElement('img')
                tempImg.src = src

                tempImg.onload = () => {

                    var timestamp2 = getTimeStamp()

                    // check if it took more that 2 seconds
                    if(timestamp2 - timestamp > 2000){
                        this.applyTransition = true
                    } else this.applyTransition = false

                    this.loadedImgSrc = this.src
                    this.loaded = true
                    this.error = false
                }
                
                tempImg.onerror = () => {
                    this.loaded = true
                    this.error = true
                }

            }
        }
    },
    mounted() {
        if(this.src) {
            this.loadImage(this.src)
        }
    },
    watch: {
        src() {
            this.loadImage(this.src)
        }
    }
}

function getTimeStamp() {
    var timestamp = new Date()
    return timestamp.getTime()
}
</script>
<style lang="scss" scoped>
.image-container {
    overflow: hidden;
    position: relative;
    .image-div{
        position: absolute;
        height: 100%;
        width: 100%;
        top: 0px;
        left: 0px;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        
    }
    img {
        width: 100%;
        visibility: hidden;
    }
    .image-placeholder{
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translateY(-50%) translateX(-50%);
        color: #838383;
    }
    .fade-enter-active, .fade-leave-active {
    transition: opacity .5s;
    }
    .fade-enter, .fade-leave-to /* .fade-leave-active below version 2.1.8 */ {
    opacity: 0;
    }
}
</style>