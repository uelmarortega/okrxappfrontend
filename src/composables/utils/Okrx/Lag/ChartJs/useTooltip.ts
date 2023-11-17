import { parseISO, format } from 'date-fns'
import useFloat from '@/composables/utils/useFloat'
import useOkrxMeasurementType from '../../useOkrxMeasurementType'
import type { Okrx } from '@/types/Okrx/Okrx'

export default function useTooltip() {
  function externalTooltipHandler(context: any) {
    const tooltip = context.tooltip
    const chart = context.chart

    // Tooltip Element
    let tooltipEl = document.getElementById('chartjs-tooltip')

    if (!tooltipEl) {
      tooltipEl = document.createElement('div')
      tooltipEl.id = 'chartjs-tooltip'
      chart.canvas.parentNode.appendChild(tooltipEl)
      tooltipEl.classList.add('p-2')
    }

    // Hide if no tooltip
    if (tooltip.opacity === 0) {
      tooltipEl.style.opacity = '0'
      return
    }

    // Set caret Position
    tooltipEl.classList.remove(
      'above',
      'below',
      'no-transform',
      'center',
      'left',
      'right',
      'bottom'
    )
    if (tooltip.yAlign) {
      tooltipEl.classList.add(tooltip.yAlign)
    } else {
      tooltipEl.classList.add('no-transform')
    }
    if (tooltip.xAlign) {
      tooltipEl.classList.add(tooltip.xAlign)
    } else {
      tooltipEl.classList.add('no-transform')
    }

    let innerHtml = ''
    const is_waypoint = tooltip.dataPoints[0].datasetIndex == 1
    const is_stretch_target = tooltip.dataPoints[0].datasetIndex == 2
    const data =
      chart.config._config.data.datasets[tooltip.dataPoints[0].datasetIndex].data[
        tooltip.dataPoints[0].dataIndex
      ]
    const okrx: Okrx = chart.config._config.data.datasets[0].okrx
    const formatted_current_value = useOkrxMeasurementType().getValueWithMeasurementTypeStr(
      okrx.measurement_type,
      useFloat().customParseFloat(data.y)
    )
    const formatted_current_target = useOkrxMeasurementType().getValueWithMeasurementTypeStr(
      okrx.measurement_type,
      useFloat().customParseFloat(data.current_target)
    )
    const formatted_stretch_target = useOkrxMeasurementType().getValueWithMeasurementTypeStr(
      okrx.measurement_type,
      useFloat().customParseFloat(data.stretch_target)
    )
    const formatted_target_excess = useOkrxMeasurementType().getValueWithMeasurementTypeStr(
      okrx.measurement_type,
      useFloat().customParseFloat(data.y - data.current_target)
    )

    if (tooltip.dataPoints.length > 1) {
      innerHtml += `<div class="font-weight-bold">Goal Progress</div>
      <div>
      <span class="text-muted text-xs">Progress:</span> <span style="color:${data.color}!important">${formatted_current_value}</span>
      </div>
      <div>
      <span class="text-muted text-xs">Waypoint Target:</span> <span>${formatted_current_target}</span>
      </div>`
      if (okrx.enable_stretch_target) {
        innerHtml += `<div>
              <span class="text-muted text-xs">Stretch Target:</span> <span>${formatted_stretch_target}</span>
          </div>`

        if (data.y == data.stretch_target) {
          innerHtml += `<div>
                  <span class="text-muted text-xs">Meet Stretch Target:</span> <span>true</span>
              </div>`
        } else if (data.y > data.stretch_target) {
          innerHtml += `<div>
                  <span class="text-muted text-xs">Exceed Stretch Target By:</span> <span>${formatted_target_excess}</span>
              </div>`
        }
      }
      innerHtml += `${
        data.tolerance > 0
          ? `
      <div>
          <span class="text-muted text-xs">Tolerance:</span> <span style="color:${
            data.color
          }!important">-${Math.round(data.tolerance)}%</span>
      </div>
      `
          : ''
      }
      <div>
      ${format(parseISO(data.x), 'dd MMMM yyyy')}
      </div>`
    } else if (is_waypoint) {
      innerHtml += `<div class="font-weight-bold">${data.name}</div>
      <div>
      <span class="text-muted text-xs">Target:</span> <span>${formatted_current_value}</span>
      </div>
      ${format(parseISO(data.x), 'dd MMMM yyyy')}
      </div>`
    } else if (is_stretch_target) {
      innerHtml += `<div class="font-weight-bold">Stretch Target</div>
      <div>
      <span class="text-muted text-xs">Stretch Target:</span> <span>${formatted_current_value}</span>
      </div>
      ${format(parseISO(data.x), 'dd MMMM yyyy')}
      </div>`
    } else {
      innerHtml += `<div class="font-weight-bold">Goal Progress</div>
      <div>
      <span class="text-muted text-xs">Progress:</span> <span style="color:${data.color}!important">${formatted_current_value}</span>
      </div>
      <div>
      <span class="text-muted text-xs">Waypoint Target:</span> <span>${formatted_current_target}</span>
      </div>`
      if (okrx.enable_stretch_target) {
        innerHtml += `<div>
              <span class="text-muted text-xs">Stretch Target:</span> <span>${formatted_stretch_target}</span>
          </div>`

        if (data.y == data.stretch_target) {
          innerHtml += `<div>
                  <span class="text-muted text-xs">Meet Stretch Target:</span> <span>true</span>
              </div>`
        } else if (data.y > data.stretch_target) {
          innerHtml += `<div>
                  <span class="text-muted text-xs">Exceed Stretch Target By:</span> <span>${formatted_target_excess}</span>
              </div>`
        }
      }
      innerHtml += `${
        data.tolerance > 0
          ? `
      <div>
          <span class="text-muted text-xs">Tolerance:</span> <span style="color:${
            data.color
          }!important">-${Math.round(data.tolerance)}%</span>
      </div>
      `
          : ''
      }
      <div>
      ${format(parseISO(data.x), 'dd MMMM yyyy')}
      </div>`
    }

    tooltipEl.innerHTML = innerHtml

    const positionY = chart.canvas.offsetTop
    const positionX = chart.canvas.offsetLeft

    // Display, position, and set styles for font
    tooltipEl.style.opacity = '1'
    tooltipEl.style.left = positionX + tooltip.caretX + 'px'
    tooltipEl.style.top = positionY + tooltip.caretY + 'px'

    tooltipEl.style.fontSize = tooltip.bodyFontSize + 'px'
  }

  return {
    externalTooltipHandler
  }
}
