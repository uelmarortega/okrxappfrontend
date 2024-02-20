// composables
import OkrxType from '@/enum/modules/okrx/OkrxType'
import Status from '@/enum/modules/okrx/Status'
import { okrxStore } from '@/stores/okrx/okrx'
``
export default function useOkrxSort() {
  function sort(data: Array<any>, okrxable_id: number, okrxable_type: string, parent_id?: number) {
    let has_new_item = false
    const sort_data = data.map((i, index: number) => {
      if (!i.okrx_id) {
        has_new_item = true
        return getOkrxSortData(i, okrxable_id, okrxable_type, index + 1, parent_id)
      } else {
        return {
          okrx_id: i.okrx_id,
          order: index+1
        }
      }
    })

    return new Promise((resolve, reject) => {
      if (!has_new_item) {
        resolve([])
      }

      okrxStore().sort({
        sort_data,
      })
      .then(({ new_items }: any) => {
        okrxStore().merge(new_items)
        // remove temporary items
        sort_data.map(i => {
          if(i.create_new) {
            okrxStore().remove(i)
          }
        })

        resolve(new_items)
      })
      .catch(reject)
    })
  }

  function getOkrxSortData(okrx: any, okrxable_id: number, okrxable_type: string, order: number, parent_id?: number) : any {
    // const children = okrxStore().entries.filter((i) => i.parent_id == okrx.okrx_id).map((i, index: number) => getOkrxSortData(i, okrxable_id, okrxable_type, index + 1))
    const okrx_id = new Date().getTime()+'-temporary'

    const data = {
      ...okrx,
      parent_id,
      create_new: true,
      okrx_id,
      okrxable_id,
      okrxable_type,
      order,
    }

    if (okrx.okrxable_type === 'ai-suggestion') {
      if (okrx.goal) {
        data.objective_statement = okrx.goal
        data.key_result_statement = okrx.outcome
        data.action = okrx.action
        data.measure = okrx.measure
        data.measurement_type = okrx.measurement_type
        data.start_value = parseInt(okrx.start_value)
        data.target_value = parseInt(okrx.target_value)
        data.type = OkrxType.Okr
        data.status = Status.Draft
      } else {
        data.xfactor_statement = `${okrx.verb} ${okrx.quantity} ${okrx.action}, ${okrx.quality}, ${okrx.consistency}`
        data.action = okrx.verb
        data.measure = okrx.action
        data.quality = okrx.quality
        data.target_value = parseInt(okrx.quantity)
        data.frequency = okrx.consistency
        data.type = OkrxType.Xfactor
        data.status = Status.Draft
      }
    }

    return data
  }

  return {
    sort,
    getOkrxSortData,
  }
}
