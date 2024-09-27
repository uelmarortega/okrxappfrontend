<template>
  <div class="gap-1 grid grid-cols-12">
    <div class="relative w-full col-span-8">
      <Radar :data="chartData" :options="chartOptions" />
    </div>
    <div class="w-full col-span-4">
      <div class="p-6  rounded-lg shadow-md">
        <p class="text-gray-700 mb-4">
          Based on your Key Focus Areas you should discuss
          <span class="ml-1">💬</span>
        </p>

        <div class="mb-6">
          <button class="text-primary bg-primary text-white py-2 px-4 rounded-full">
            Communication
          </button>
          <p class="text-gray-700 text-base italic mt-2">
            Focus on strategies to enhance long-term development.
          </p>
        </div>

        <div>
          <button class="text-primary bg-primary text-white py-2 px-4 rounded-full">
            Growth
          </button>
          <p class="text-gray-700 text-base italic mt-2">
            Streamline team communication for more effective collaboration.
          </p>
        </div>
      </div>
    </div>
  </div>

  <div class="text-medium mt-5 p-3">
    This radar chart highlights your key performance areas from your check in, showing where you're excelling and
    where there's room for improvement.
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, watch } from 'vue';
import { Radar } from 'vue-chartjs'

import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

const chartData = computed<any>(() => {
  var cData = {
    labels: [
      'Communication',
      'Growth',
      'Motivation',
      'Work'
    ],
    datasets: [
      {
        label: 'Current',
        backgroundColor: 'rgba(45,143,255,0.6)',  // #2d8fff with 20% opacity
        borderColor: '#2d8fff',                   // #2d8fff as the border
        pointBackgroundColor: '#2d8fff',          // Same color for point background
        pointBorderColor: '#fff',                 // White for point border
        pointHoverBackgroundColor: '#fff',        // White for hover background
        pointHoverBorderColor: '#2d8fff',         // Base color for hover border
        data: [100, 80, 60, 40]
      },
      {
        label: 'Last Meeting',
        backgroundColor: 'rgba(216,219,226,0.6)',  // #d8dbe2 with 20% opacity
        borderColor: '#d8dbe2',                    // #d8dbe2 as the border
        pointBackgroundColor: '#d8dbe2',           // Same color for point background
        pointBorderColor: '#fff',                  // White for point border
        pointHoverBackgroundColor: '#fff',         // White for hover background
        pointHoverBorderColor: '#d8dbe2',          // Base color for hover border
        data: [90, 70, 50, 20]
      }
    ]
  }

  return cData
})


const chartOptions = computed<any>(() => ({
  maintainAspectRatio: false,
  animation: true,
  responsive: true,
  chartArea: {
    backgroundColor: '#f3f7fa',
  },
  layout: {
    padding: {
      top: 0,
    },
  },
  plugins: {
    legend: {
      position: 'top',
      align: 'end',
      labels: {
        usePointStyle: true,
        color: '#666666',
        font: {
          size: 12,
        },
        padding: 20,
        boxWidth: 12,
      },
    },
    tooltip: {
      callbacks: {
        label: function (tooltipItem: any) {
          const dataIndex = tooltipItem.dataIndex;
          const value = tooltipItem.raw;
          const labels = ['Communication', 'Growth', 'Motivation', 'Work'];
          return ` ${labels[dataIndex]}: ${value}`;
        },
      },
    },
  },

  scales: {
    r: {
      ticks: {
        font: {
          size: 13, // Adjust font size for radar chart ticks
        },
      },
      pointLabels: {
        font: {
          size: 14,
          weight: 'semibold',
        },
        color: '#000',
      },
    },
  },

}));


</script>