<template>
    <b-dropdown ref="dropdown" variant="link" menu-class="border-0 shadow-sm py-0" toggle-class="btn p-0 text-decoration none px-1" no-caret dropright>
        <template v-slot:button-content>
            <div class="icon-color-palette rounded border" :style="{ background: task.color || 'white' }"></div>
        </template>
        <b-dropdown-form @submit.stop.prevent="() => {}" form-class="p-0 rounded" style="width: 200px">
            <div class="px-3 pt-3">
                <div>Colors</div>
                <div class="text-muted text-sm">RECENTLY USED</div>
            </div>

            <div class="px-2 mt-2">
                <button @click="selectColor(color)" v-for="color in recentlyUsedColors" :key="color" :style="{ background: color }" class="ml-2 mb-2 btn color-palette border p-0" :class="form.color == color ? 'border-primary' : ''"></button>
            </div>

            <div class="px-3">
                <div class="border-top mb-3 mt-2"></div>
                <ColorPicker :form="form" @submitNewColor="submitNewColor"/>
            </div>
        </b-dropdown-form>
    </b-dropdown>
</template>
<script>
// npm dependencies
import { mapGetters } from 'vuex';

// relative components
import ColorPicker from './components/ColorPicker'

export default {
    props: {
        task: {
            type: Object,
            required: true,
        }
    },
    components: {
        ColorPicker,
    },
    computed: {
        ...mapGetters({
            huddle: 'huddles/current_huddle'
        }),
    },
    data: () => ({
        form: new Form({
            color: null,
        }),
        recentlyUsedColors: [
            '#fff',
            '#FF7F00',
            '#FFFF00',
            '#00FF00',
            '#0000FF',
            '#4B0082',
            '#8B00FF',
        ]
    }),
    methods: {
        submitNewColor() {
            this.addToRecentlyUsedColors(this.form.color)
            this.submit()
        },
        selectColor(color) {
            this.form.color = color
            this.submit()
        },
        submit() {
            this.$store.dispatch('tasks/update', {
                task_id: this.task.task_id,
                form: this.form,
                immediate: true
            })
            this.$emit('close')
            this.$refs.dropdown.hide(true)
        },
        addToRecentlyUsedColors(color) {
            if (!this.recentlyUsedColors.includes(color)) {
                this.recentlyUsedColors.unshift(color)
            }

            this.recentlyUsedColors = this.recentlyUsedColors.slice(0, 12)

            window.localStorage.setItem(`recently_used_colors`, JSON.stringify(this.recentlyUsedColors), { expires: 365 })
        },
        getRecentlyUsedColors() {
            try {
                var data = JSON.parse(window.localStorage.getItem('recently_used_colors'))
                this.recentlyUsedColors = data || this.recentlyUsedColors
            } catch (e) {
                // 
            }
        },
    },
    mounted() {
        this.form.color = this.task.color || '#fff'
        this.getRecentlyUsedColors()
    }
}
</script>
<style lang="scss" scoped>
    .color-palette {
        width: 22px;
        height: 22px;
    }

    .icon-color-palette {
        width: 15px;
        height: 15px;
    }
</style>