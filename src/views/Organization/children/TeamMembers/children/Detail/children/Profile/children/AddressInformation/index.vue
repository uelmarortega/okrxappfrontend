<template>
    <div class="mt-8">
        <div class="mb-4 pb-4 border-b-[1px] text-sm">
            <label class="text-gray-800" style="font-size: 15px">
                Present Address
            </label>
            <div class="w-full flex mb-3 mt-2">
                <UnitBldgStreetVillageBrgy />    
                <MunicipalityCity />
            </div>
            <div class="w-full flex mb-3">
                <ProvinceState />
                <Region/>
            </div>
            <div class="w-full flex mb-3">
                <Country/>
                <Postal/>
            </div>
            <Checkbox>
                Also use as my permanent address
            </Checkbox>
        </div>
        <div class="mb-4 pb-4 border-b-[1px] text-sm">
            <label class="text-gray-800" style="font-size: 15px">
                Present Address
            </label>
            <div class="w-full flex mb-3 mt-2">
                <UnitBldgStreetVillageBrgy />    
                <MunicipalityCity />
            </div>
            <div class="w-full flex mb-3">
                <ProvinceState />
                <Region/>
            </div>
            <div class="w-full flex mb-3">
                <Country/>
                <Postal/>
            </div>
        </div>


    </div>  
</template>
<script setup lnag="ts">

//related components
import UnitBldgStreetVillageBrgy from './children/UnitBldgStreetVillageBrgy.vue';
import ProvinceState from './children/ProvinceState.vue';
import MunicipalityCity from './children/MunicipalityCity.vue';
import Region from './children/Region.vue';
import Country from './children/Country.vue'
import Postal from './children/Postal.vue'

//common components
import Checkbox from '@/components/atomic-design/atoms/Checkbox.vue';

</script>