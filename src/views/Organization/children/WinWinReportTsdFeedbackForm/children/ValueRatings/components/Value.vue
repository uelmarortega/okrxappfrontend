<template>
  <tr class="border-b hover:bg-gray-100" :class="validate && !selected ? 'has-error' : ''">
      <td v-tippy="{ content: coreValue.description }" class="border-r border-b text-base py-2 px-4" :id="'core-value-description-'+coreValue.core_value_id+'-'+user.user_id">
          {{ coreValue.title }}
      </td>
      <td v-for="option in options" :key="option.value" class="text-center border-r border-b text-base py-2 px-4">
          <div :id="'core-value-'+coreValue.core_value_id+'-'+option.value+'-'+user.user_id">
              <b-form-radio :name="'core-value-'+coreValue.core_value_id+'-'+'-'+user.user_id" :disabled="disabled" class="ml-2" v-model="selected" :value="option.value"></b-form-radio>
          </div>

          <b-tooltip :target="'core-value-'+coreValue.core_value_id+'-'+option.value+'-'+user.user_id" triggers="hover" noninteractive>
              {{ option.value }}
          </b-tooltip>
      </td>
  </tr>
</template>
<script>
export default {
  props: {
      coreValue: {
          type: Object,
          required: true
      },
      validate: {
          type: Boolean,
      },
      userResponses: {
          type: Array,
          required: true
      },
      disabled: {
          type: Boolean,
      },
      user: {
          type: Object,
          required: true
      },
  },
  computed: {
      options() {
          var options = []
          for(var i = 1; i <= 10; i++) {
              options.push({
                  text: i,
                  value: i
              })
          }

          return options
      },
      currentValue() {
          return this.userResponses.find(i => i.core_value_id == this.coreValue.core_value_id)
      },
  },
  data: () => ({
      selected: null
  }),
  methods: {
      getValue() {
          return {
              core_value_id: this.coreValue.core_value_id,
              value: this.selected,
          }
      },
  },
  mounted() {
      this.$emit('updated', this.getValue())
      this.selected = this.currentValue?.value
  },
  watch: {
      selected: {
          handler: function() {
              this.$emit('updated', this.getValue())
          }
      },
  },
}
</script>
<style lang="scss" scoped>
.has-error {
  background: #ff4e661c!important;
}
</style>