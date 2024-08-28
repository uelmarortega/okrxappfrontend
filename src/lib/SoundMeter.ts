export default class SoundMeter {
  volume = 0
  stream!: MediaStream
  mic!: MediaStreamAudioSourceNode
  isSpeaking = false
  speakingTimeout: any

  constructor() {
    //
  }

  /**
   * @param {MediaStream} stream
   */
  setStream(stream: MediaStream) {
    this.stream = stream
    this.initiateSoundMeter()
  }

  destroy() {
    this.destroySoundMeter()
  }

  async initiateSoundMeter() {
    // destroy previous sound meter if any
    this.destroySoundMeter()

    // Initialize AudioContext Object
    const context = new AudioContext()

    // Add an AudioWorkletProcessor from another script with addModule method
    await context.audioWorklet.addModule('/scripts/vumeter-processor.js')

    // Create a MediaStreamSource object
    // and send a MediaStream object
    this.mic = context.createMediaStreamSource(this.stream)

    // Create an AudioWorkletNode sending context
    // and name of processor registered in vumeter-processor.js
    const node = new AudioWorkletNode(context, 'vumeter')

    // Listen to any message from the AudioWorkletProcessor in its
    // process method.
    // Here is where you can know the volume level.
    node.port.onmessage = (event) => {
      let _volume = 0
      const _sensibility = 2 // Just to add any sensibility to our ecuation
      if (event.data.volume) _volume = event.data.volume
      // leds((_volume * 100) / _sensibility)
      // console.log(_volume)
      this.volume = _volume * _sensibility

      if (this.volume > 0.05) {
        clearTimeout(this.speakingTimeout)
        this.isSpeaking = true
        this.speakingTimeout = setTimeout(() => {
          this.isSpeaking = false
        }, 500)
      }
    }

    this.mic.connect(node).connect(context.destination)
  }

  destroySoundMeter() {
    this.volume = 0
    if (this.mic) {
      this.mic.disconnect()
    }
  }
}
