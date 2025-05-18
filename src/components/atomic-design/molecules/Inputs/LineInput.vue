<template>
  <div class="line-text-input relative" :class="form.errors.has(field) ? 'is-invalid' : ''">
    <div class="placeholder text-muted dark:text-black-400" :class="minimizeLabel ? 'minimize-placeholder' : ''">
      {{ placeholder }}
    </div>
    <input
      class="out outline-none !ring-0 dark:text-white dark:!border-b-gray-600"
      v-model="form[field]"
      :name="field"
      :type="type"
      :class="inputClass"
    />

    <div v-if="form.errors.has(field)" class="text-xs text-danger">
      {{ form.errors.get(field) }}
    </div>
  </div>
</template>
<script>
export default {
  name: 'VInput',
  props: {
    form: {
      type: Object,
      required: true
    },
    field: {
      type: String,
      required: true
    },
    required: {
      type: Boolean,
      default: false
    },
    placeholder: {
      type: String,
      required: false
    },
    type: {
      type: String,
      default: 'text'
    },
    disabled: {
      type: Boolean,
      default: false
    },
    withAppend: {
      type: Boolean,
      default: false
    },
    min: {
      type: String
    },
    max: {
      type: String
    },
    inputGroup: {
      type: Boolean,
      default: false
    },
    size: {
      type: String,
      default: ''
    },
    dontShowErrorLabel: {
      type: Boolean,
      default: false
    },
    inputClass: {
      type: String,
      default: ''
    },
    inputGroupClass: {
      type: String,
      default: ''
    }
  },
  computed: {
    minimizeLabel() {
      if (this.form[this.field] != null && this.form[this.field].length != 0) {
        return true
      }
      return false
    }
  }
}
</script>
<style lang="scss" scoped>
.line-text-input {
  input {
    position: relative;
    border: none;
    outline: none;
    width: 100%;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 0;
    padding-top: 15px;
    padding-bottom: 2px;
    border-bottom: 1px solid #d1d3e2;
    background: transparent;
    
    &:focus {
      border-color: #4D11F6;
    }
  }

  &.is-invalid {
    input {
      border-color: #ff4e66;
    }
  }

  .placeholder {
    position: absolute;
    transition: 200ms ease all;
    top: 15px;

    &.minimize-placeholder {
      font-size: 5px;
      top: 0px;
      font-size: 10px;
    }
  }
}
</style>
