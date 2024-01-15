import { Extension } from '@tiptap/core'
import { Decoration, DecorationSet } from "prosemirror-view"
import { Plugin, PluginKey } from 'prosemirror-state'

const EVENT_HANDLER_KEY = "eventHandler";

export function fileId() {
  const timestamp = new Date()
  return timestamp.getTime()
}

export function addEventHandler(view: any, id: number, data: Record<string, any> = {}) {
  const transaction = view.state.tr;
  if (!view.state.tr.selection.empty) {
    transaction.deleteSelection();
  }
  transaction.setMeta(EVENT_HANDLER_KEY, { id, add: { pos: transaction.selection.from }, data });
  view.dispatch(transaction);
}

export function removeEventHandler(view: any, id: number, data: Record<string, any> = {}) {
  view.dispatch(view.state.tr
    .replaceWith(null)
    .setMeta(EVENT_HANDLER_KEY, { remove: { id }, data }));
}

export default Extension.create({
  name: 'CustomKeyDownHandler',

  addProseMirrorPlugins() {
    return [new Plugin({
      key: new PluginKey(EVENT_HANDLER_KEY),
      state: {
        init() { return DecorationSet.empty },
        apply(tr, set) {
          set = set.map(tr.mapping, tr.doc)
          const action = tr.getMeta(EVENT_HANDLER_KEY)
          const element = document.getElementById('uploading');
          if (action && action.add) {
            const widget = document.createElement("placeholder")
            const deco = Decoration.widget(action.add.pos, widget, { id: action.add.id })
            set = set.add(tr.doc, [deco])
            element?.classList.toggle('hidden');
          } else if (action && action.remove) {
            set = set.remove(set.find(1, 1, spec => spec.id == action.remove.id))
            element?.classList.toggle('hidden');
          }
          return set
        }
      },
      props: {
        handleKeyDown: (view, event) => {
          if (event.key === 'Enter' && !event.shiftKey) {
            return true
          }
        },
        decorations(state) { return this.getState(state) }
        // … and many, many more.
        // Here is the full list: https://prosemirror.net/docs/ref/#view.EditorProps
      }
    })
    ]
  }
})
