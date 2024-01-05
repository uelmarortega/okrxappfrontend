<template>
    <div v-html="fullNamePreview" class="text-blue-600/100 font-bold text-lg my-5 text-center"></div>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue';
import { format, parseISO } from 'date-fns'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
//enum
import OkrxMeasurementType from '@/enum/modules/okrx/OkrxMeasurementType'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },

})

const currentFrequencyLabel = computed(() => {
    var frequency = ''
    switch(props.okrx.frequency) {
        case 'daily': 
            frequency = 'per day';
            break;
        case 'weekly':
            frequency = 'per week';
            break;
        case 'fortnightly':
            frequency =  'per fortnight';
            break;
        case 'monthly':
            frequency =  'per month';
            break;
        }
    return frequency
})

const fullNamePreview = computed(() => {
    var quantity =''
    switch(props.okrx.measurement_type){
        case OkrxMeasurementType.Percentage:
            quantity = new Intl.NumberFormat().format(props.okrx.target_value)+'%'
        break;
        case OkrxMeasurementType.Amount:
            quantity = '$'+new Intl.NumberFormat().format(props.okrx.target_value)
        break;
        default:
            quantity = new Intl.NumberFormat().format(props.okrx.target_value)
        break;
    }
    var measurement_type = ''
    switch(props.okrx.measurement_type) {
                case OkrxMeasurementType.Percentage:
                    measurement_type = '%'
                    break;
                case OkrxMeasurementType.Amount:
                    measurement_type = '$'
                    break;
    }

    var end_date = format(parseISO(props.okrx.end_date),  'MMMM d, yyyy')

    if(props.okrx.scoreboard_type == 'lag') {
        var formatted_starting_value = measurement_type+new Intl.NumberFormat().format(props.okrx.start_value)
        if(measurement_type == '%') {
            formatted_starting_value = new Intl.NumberFormat().format(props.okrx.start_value)+'%'
        }

        var formatted_target_value = measurement_type+new Intl.NumberFormat().format(props.okrx.target_value)
        if(measurement_type == '%') {
            formatted_target_value = new Intl.NumberFormat().format(props.okrx.target_value)+'%'
        }
        
        return `<span style="text-transform: capitalize">${props.okrx.action}</span> <span style="text-transform: capitalize">${props.okrx.measure}</span> from ${formatted_starting_value} to ${formatted_target_value} by ${end_date}.`
            } else if(props.okrx.scoreboard_type == 'lead'){
        return `<span style="text-transform: capitalize">${props.okrx.action}</span> ${quantity} <span style="text-transform: capitalize">${props.okrx.measure}</span>, using the ${props.okrx.quality}, ${currentFrequencyLabel.value}.`
    }
    return ''
})



</script>