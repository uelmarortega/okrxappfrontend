<template>
    <div>
        <Lag :okrx="okrx" v-if="okrx.scoreboard_type === 'lag'" :current-value="currentValue"/>
        <Lead :okrx="okrx" v-if="okrx.scoreboard_type === 'lead'" :current-value="currentValue" />
    </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, computed} from 'vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx'

//related components
import Lag from './components/Lag.vue';
import Lead from './components/Lead.vue';
//enum
import OkrxMeasurementType from '@/enum/modules/okrx/OkrxMeasurementType'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },

})

const measurement = computed(() => {
    switch(props.okrx.measurement_type) {
        case OkrxMeasurementType.Percentage:
            return '%'
        case OkrxMeasurementType.Amount:
            return '$'
        default:
        return ''
        // add for each module
    }
})
const currentValue = computed(() => {
    if(measurement.value == '%') {
        return new Intl.NumberFormat().format(props.okrx.current_value)+'%'
    }
    return measurement.value+new Intl.NumberFormat().format(props.okrx.current_value)
})

</script>