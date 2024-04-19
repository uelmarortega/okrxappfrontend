import { Plugin } from 'prosemirror-state'
import { Decoration, DecorationSet } from 'prosemirror-view'

export default () => {
  return new Plugin({
    state: {
      init() {
        return DecorationSet.empty
      },
      apply(tr, set) {
        // Adjust decoration positions to changes made by the transaction
        set = set.map(tr.mapping, tr.doc)
        // See if the transaction adds or removes any placeholders
        // @ts-ignore
        const action = tr.getMeta(this)
        if (action && action.add) {
          const widget = document.createElement('placeholder')
          widget.style.backgroundImage = `url(${action.add.src})`;
          widget.style.display = 'block';
          widget.style.width = action.add.width + 'px';
          widget.style.height = action.add.height + 'px';
          widget.style.maxWidth = '100%'
          widget.style.opacity = '0.5'
          widget.innerHTML = ' '
          const deco = Decoration.widget(action.add.pos, widget, { id: action.add.id, pos: action.add.pos })
          console.log(action.add.pos, deco)
          set = set.add(tr.doc, [deco])
          console.log(set)
        } else if (action && action.remove) {
          // @ts-ignore
          set = set.remove(set.find(null, null, (spec) => spec.id == action.remove.id))
        }
        return set
      }
    },
    props: {
      decorations(state) {
        return this.getState(state)
      }
    }
  })
}
