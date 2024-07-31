import Cookies from 'js-cookie'
import DefaultVirtualBackgrounds from '@/enum/modules/video_room/DefaultVirtualBackgrounds'
import Emitter from '@/lib/Emitter'

export default class MediaDeviceManager extends Emitter {
  devices: InputDeviceInfo[] = []
  camera: InputDeviceInfo | null = null
  microphone: InputDeviceInfo | null = null
  speaker: InputDeviceInfo | null = null
  isCameraEnabled: boolean = true
  isMicrophoneEnabled: boolean = true
  virtualBackground: DefaultVirtualBackgrounds = DefaultVirtualBackgrounds.systemBlur
  isVirtualBackgroundEnabled: boolean = true
  isReady: boolean = false

  constructor() {
    super()
  }

  async initialize() {
    this.listen()
    await this.enumerateDevices()
    this.camera = this.resolveDevice('videoinput', Cookies.get('camera'))
    this.microphone = this.resolveDevice('audioinput', Cookies.get('microphone'))
    this.speaker = this.resolveDevice('audiooutput', Cookies.get('speaker'))
    this.isCameraEnabled = Cookies.get('isCameraEnabled') == 'true'
    this.isMicrophoneEnabled = Cookies.get('isMicrophoneEnabled') == 'true'
    this.virtualBackground =
      (Cookies.get('virtualBackground') as DefaultVirtualBackgrounds) ||
      DefaultVirtualBackgrounds.systemBlur
    this.isVirtualBackgroundEnabled = Cookies.get('isVirtualBackgroundEnabled') == 'true'
    this.isReady = true
  }

  setCamera(camera: InputDeviceInfo) {
    this.camera = camera
    Cookies.set('camera', camera.deviceId)
    this.saveSelectedDevice('camera', camera)
    this.emit('cameraChanged', camera)
  }

  setMicrophone(microphone: InputDeviceInfo) {
    this.microphone = microphone
    Cookies.set('microphone', microphone.deviceId)
    this.saveSelectedDevice('microphone', microphone)
    this.emit('microphoneChanged', microphone)
  }

  setSpeaker(speaker: InputDeviceInfo) {
    this.speaker = speaker
    Cookies.set('speaker', speaker.deviceId)
    this.saveSelectedDevice('speaker', speaker)
    this.emit('speakerChanged', speaker)
  }

  setCameraEnabled(is_camera_enabled: boolean) {
    this.isCameraEnabled = is_camera_enabled
    Cookies.set('isCameraEnabled', is_camera_enabled.toString())
    this.emit('cameraEnabledChanged', is_camera_enabled)
  }

  setMicrophoneEnabled(is_microphone_enabled: boolean) {
    this.isMicrophoneEnabled = is_microphone_enabled
    Cookies.set('isMicrophoneEnabled', is_microphone_enabled.toString())
    this.emit('microphoneEnabledChanged', is_microphone_enabled)
  }

  setVirtualBackground(virtualBackground: DefaultVirtualBackgrounds) {
    this.virtualBackground = virtualBackground
    this.emit('virtualBackgroundChanged', virtualBackground)
    Cookies.set('virtualBackground', virtualBackground)
  }

  setEnableVirtualBackground(isVirtualBackgroundEnabled: boolean) {
    this.isVirtualBackgroundEnabled = isVirtualBackgroundEnabled
    Cookies.set('isVirtualBackgroundEnabled', isVirtualBackgroundEnabled.toString())
    this.emit('isVirtualBackgroundEnabledChanged', isVirtualBackgroundEnabled)
  }

  saveSelectedDevice(name: string, inputDevice: InputDeviceInfo) {
    const input = JSON.stringify(inputDevice)
    window.localStorage.setItem(name, input)

    console.log('input device', [{name: name, input: JSON.parse(input)}])
  }

  resolveDevice(kind: MediaDeviceKind, deviceId?: string | undefined) {
    const filtered_devices = this.devices.filter((device) => device.kind === kind)
    let device: InputDeviceInfo | null = null

    if (kind === 'videoinput') {
      const pastSelectedCamera = window.localStorage.getItem('camera')

      if (pastSelectedCamera) {
        device = JSON.parse(pastSelectedCamera)
      } else {
        device =
          filtered_devices.find(
            (device) => device.deviceId === this.camera?.deviceId || device.deviceId == deviceId
          ) || filtered_devices[0]
      }
    } else if (kind === 'audioinput') {
      const pastSelectedMicrophone = window.localStorage.getItem('microphone')

      if (pastSelectedMicrophone) {
        device = JSON.parse(pastSelectedMicrophone)
      } else {
        device =
          filtered_devices.find(
            (device) => device.deviceId === this.microphone?.deviceId || device.deviceId == deviceId
          ) || filtered_devices[0]
      }
    } else if (kind === 'audiooutput') {
      const pastSelectedSpeaker = window.localStorage.getItem('speaker')

      if (pastSelectedSpeaker) {
        device = JSON.parse(pastSelectedSpeaker)
      } else {
        device =
          filtered_devices.find(
            (device) => device.deviceId === this.speaker?.deviceId || device.deviceId == deviceId
          ) || filtered_devices[0]
      }
    }

    return device
  }

  /**
   * List all available devices
   */
  enumerateDevices(second_try: boolean = false) {
    return new Promise((resolve, reject) => {
      /**
       * On second try disable video parameter. The user may have denied access to the camera or the camera is not available.
       */
      navigator.mediaDevices
        .getUserMedia({ audio: true, video: !second_try })
        .then((stream) => {
          navigator.mediaDevices
            .enumerateDevices()
            .then((devices: any) => {
              this.devices = devices
              resolve(devices)
            })
            .finally(() => {
              // stop stream
              stream.getTracks().map((track) => {
                track.stop()
              })
            })
        })
        .catch((error: DOMException) => {
          if (second_try) {
            // throw error on second try
            reject(error)
          } else {
            resolve(this.enumerateDevices(true))
            return
          }

          // check Exception type
          switch (error.name) {
            case 'NotFoundError':
              if (second_try) {
                this.emit('deviceNotFound', error)
              }
              break
            case 'NotAllowedError':
              this.emit('permissionDenied', error)
              break
            default:
              console.error('UnknownError', error.name, second_try)
              this.emit('unknownError', error)
              break
          }
        })
    })
  }

  /**
   * Listen to device changes
   */
  listen() {
    try {
      navigator.mediaDevices.addEventListener('devicechange', () => {
        this.enumerateDevices().then(() => {
          if (this.camera?.label != this.resolveDevice('videoinput')?.label) {
            this.camera = this.resolveDevice('videoinput')
            this.emit('cameraChanged', this.camera)
          }

          if (this.microphone?.label != this.resolveDevice('audioinput')?.label) {
            this.microphone = this.resolveDevice('audioinput')
            this.emit('microphoneChanged', this.microphone)
          }

          if (this.speaker?.label != this.resolveDevice('audiooutput')?.label) {
            this.speaker = this.resolveDevice('audiooutput')
            this.emit('speakerChanged', this.speaker)
          }
        })
      })
    } catch (error) {
      console.log(error)
    }
  }
}
