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
    const is_waypoint = tooltip.dataPoints[0].datasetIndex == 0
    const is_lower_limit = tooltip.dataPoints[0].datasetIndex == 2
    const is_upper_limit = tooltip.dataPoints[0].datasetIndex == 3
    const data =
      chart.config.data.datasets[tooltip.dataPoints[0].datasetIndex].data[
        tooltip.dataPoints[0].dataIndex
      ]
    const okrx: Okrx = chart.config._config.data.datasets[0].okrx
    const operator = okrx.operator == '=' ? '' : okrx.operator
    const formatted_current_value = useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, useFloat().customParseFloat(data.y))
    const formatted_current_target = useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, useFloat().customParseFloat(data.target_value))
    const formatted_tolerance = useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, useFloat().customParseFloat(data.tolerance))
    const formatted_date = format(parseISO(data.x), 'dd MMMM yyyy')

    if (tooltip.dataPoints.length > 1) {
      innerHtml += `<div class="font-weight-bold">Goal Progress</div>
      <div>
      <span class="text-muted text-xs">Progress:</span> <span style="color:${
        data.color
      }!important">${formatted_current_value}</span>
      </div>
      <div>
      <span class="text-muted text-xs">Target:</span> <span>${
        operator + formatted_current_target
      }</span>
      </div>
      `
      if (data.exceed_upper_limit) {
        innerHtml += `<div>
        <span class="text-muted text-xs">Exceeded Upper Limit:</span> <span style="color:#08c067">${formatted_tolerance}</span></div>`
      } else {
        innerHtml += `${
          data.tolerance > 0
            ? `
            <div>
                <span class="text-muted text-xs">Tolerance:</span> <span style="color:${
                  data.color
                }!important">-${formatted_tolerance}%</span>
            </div>
            `
            : ''
        }
        <div>`
      }
      innerHtml += `${formatted_date}
      </div>`
    } else if (is_waypoint) {
      innerHtml += `<div class="font-weight-bold">${data.name || ''}</div>
      <div>
      <span class="text-muted text-xs">Target:</span> <span>${formatted_current_value}</span>
      </div>
      ${formatted_date}
      </div>`
    } else if (is_lower_limit || is_upper_limit) {
      innerHtml += `<div class="font-weight-bold">Lower and Upper Limits</div>
      <div>
      <span class="text-muted text-xs">Upper Limit:</span> <span>${useFloat().customParseFloat(
        okrx.upper_limit
      )}</span>
      <br/>
      <span class="text-muted text-xs">Lower Limit:</span> <span>${useFloat().customParseFloat(
        okrx.lower_limit
      )}</span>
      </div>
      ${formatted_date}
      </div>`
    } else {
      innerHtml += `<div class="font-weight-bold">Goal Progress</div>
      <div>
      <span class="text-muted text-xs">Progress:</span> <span style="color:${
        data.color
      }!important">${formatted_current_value}</span>
      </div>
      <div>
      <span class="text-muted text-xs">Target:</span> <span>${
        operator + formatted_current_target
      }</span>
      </div>`
      if (data.exceed_upper_limit) {
        innerHtml += `<div>
        <span class="text-muted text-xs">Exceeded Upper Limit:</span> <span style="color:${
          data.color
        }!important">${formatted_tolerance}%</span>
        </div>`
      } else {
        innerHtml += `${
          data.tolerance > 0
            ? `
            <div>
                <span class="text-muted text-xs">Tolerance:</span> <span style="color:${
                  data.color
                }!important">-${formatted_tolerance}%</span>
            </div>
            `
            : ''
        }
        <div>`
      }
      innerHtml += `${formatted_date}
      </div>`
    }

    tooltipEl.innerHTML = innerHtml

    const positionY = chart.canvas.offsetTop
    const positionX = chart.canvas.offsetLeft

    // Display, position, and set styles for font
    tooltipEl.style.opacity = '1'
    tooltipEl.style.left = positionX + tooltip.caretX + 'px'

    if (!is_waypoint) {
      tooltipEl.style.top = positionY + tooltip.caretY - 120 + 'px'
    } else {
      tooltipEl.style.top = positionY + tooltip.caretY - 80 + 'px'
    }

    tooltipEl.style.fontSize = tooltip.bodyFontSize + 'px'
  }

  return {
    externalTooltipHandler
  }
}
