<template>
  <div class="icon-svg">
      <slot></slot>
  </div>
</template>

<style lang="scss" scoped>
.icon-svg :deep() {
  path,
  circle {
    fill: white;
  }

  .muted {
    path,
    circle {
      fill: #b9bbbc;
    }
  }

  .dark {
    path,
    circle {
      fill: #1d1d1d;
    }
  }

  .gray-dark {
    path,
    circle {
      fill: var(--gray-900);
    }
  }

  .warning {
    path,
    circle {
      fill: var(--warning);
    }
  }

  .success {
    path,
    circle {
      fill: var(--success);
    }
  }

  .primary {
    path,
    circle {
      fill: #1560f6;
    }
  }
}
</style>
