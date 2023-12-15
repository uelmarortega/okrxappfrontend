// composables
import type OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'
import { okrxStore } from '@/stores/okrx/okrx'
import { okrxDisplayStore } from '@/stores/okrx/okrx_display'
import type { Okrx } from '@/types/Okrx/Okrx'

export default function useOkrxDisplaySort() {
  function sort(data: Array<any>, okrx_displayable_id: number, okrx_displayable_type: string, type: OkrxDisplayType, owner_id?: number|null) {
    const sort_data = data.map((i, index: number) => {
      if (!i.okrx_display_id) {
        return getOkrxSortData(i, okrx_displayable_id, okrx_displayable_type, type, index + 1, owner_id)
      } else {
        return {
          okrx_display_id: i.okrx_display_id,
          order: index+1
        }
      }
    })

    return new Promise((resolve, reject) => {
      okrxDisplayStore().sort({
        sort_data,
      })
      .then(({ new_items }: any) => {
        okrxDisplayStore().merge(new_items)
        // remove temporary items
        sort_data.map(i => {
          if(i.create_new) {
            okrxDisplayStore().remove(i)
          }
        })

        resolve(new_items)
      })
      .catch(reject)
    })
  }

  function getOkrxSortData(okrx: Okrx, okrx_displayable_id: number, okrx_displayable_type: string, type: OkrxDisplayType, order: number, owner_id?: number|null) : any {
    const children = okrxStore().entries.filter((i) => i.parent_id == okrx.okrx_id).map((i, index: number) => getOkrxSortData(i, okrx_displayable_id, okrx_displayable_type, type, index + 1, owner_id))
    return {
      create_new: true,
      okrx_display_id: okrx.okrx_id + '-temporary',
      okrx_id: okrx.okrx_id,
      okrx_displayable_id,
      okrx_displayable_type,
      owner_id,
      type,
      children,
      is_children_visible: children.length > 0,
      order,
    }
  }

  return {
    sort,
    getOkrxSortData,
  }
}
