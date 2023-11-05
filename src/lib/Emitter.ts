export default class Emitter {
  eventMap: Map<string, { callback: Function; context?: any }[]>
  constructor() {
    this.eventMap = new Map()
  }

  on(event: string, callback: Function, context?: any) {
    if (!this.eventMap.has(event)) {
      this.eventMap.set(event, [])
    }
    this.eventMap.get(event)?.push({ callback, context })
  }

  removeListener(event: string, callback: Function) {
    const callbacks = this.eventMap.get(event)
    if (callbacks) {
      this.eventMap.set(
        event,
        callbacks.filter((cb: { callback: Function }) => cb.callback !== callback)
      )
    }
  }

  emit(event: string, ...args: any[]) {
    const callbacks = this.eventMap.get(event)
    if (callbacks) {
      callbacks.forEach((cb: { callback: Function; context?: any }) =>
        cb.callback.apply(cb.context, args)
      )
    }
  }
}
