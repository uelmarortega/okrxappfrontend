<template>
  <div class="icon-svg">
    <slot></slot>
  </div>
</template>

<style lang="scss" scoped>
.icon-svg :deep() {

  //default
  path,
  circle {
    fill: #2f385b;
  }

  // Dark Mode
  .dark & path,
  .dark & circle {
    fill: #9ca3af; // Change to a lighter color for visibility in dark mode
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

  .white {

    path,
    circle {
      fill: #ffffff;
    }
  }

  .white .gray-dark {

    path,
    circle {
      fill: #0b153e;
    }
  }

  .warning {

    path,
    circle {
      fill: #ffa953;
    }
  }

  .success {

    path,
    circle {
      fill: #34d188;
    }
  }

  .primary {

    path,
    circle {
      fill: #1560f6;
    }
  }

  //special case
  .primary {

    #icon-reports,
    #icon-one_on_one {

      path,
      circle {
        stroke: #1560f6;
      }
    }
  }

  .white {

    #icon-reports,
    #icon-one_on_one {

      path,
      circle {
        stroke: #ffffff;
      }
    }
  }
}
</style>
