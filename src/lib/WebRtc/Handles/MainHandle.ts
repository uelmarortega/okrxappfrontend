import AudioStream from '@/lib/Media/AudioStream'
import Janus from '../Janus'
import Emitter from '@/lib/Emitter'
import SoundMeter from '@/lib/SoundMeter'
import type MediaDeviceManager from '@/lib/MediaDeviceManager'
import IceState from '@/enum/modules/video_room/IceState'
import useMediaStreamTrackRemover from '@/composables/utils/VideoRoom/useMediaStreamTrackRemover'

export default class MainHandle extends Emitter {
  handle: any
  state: IceState = IceState.Pending
  privateId!: string
  audioStream: AudioStream
  soundMeter: SoundMeter
  slowLink: Boolean = false
  slowLinkTimeout: any
  reconnectInterval: any

  constructor(
    private janus: typeof Janus,
    private userId: number,
    private opaqueId: string,
    private roomId: string,
    private mediaDeviceManager: MediaDeviceManager,
    private publishers?: number
  ) {
    super()
    this.audioStream = new AudioStream(this.mediaDeviceManager)
    this.soundMeter = new SoundMeter()
  }

  connect() {
    this.audioStream.on('stream', (stream: MediaStream) => {
      this.soundMeter.setStream(stream)
    })

    this.mediaDeviceManager.on(
      'microphoneEnabledChanged',
      this.handleMicrophoneEnabledChanged,
      this
    )

    return this.attach()
  }

  handleMicrophoneEnabledChanged(enabled: boolean) {
    if (this.handle) {
      // enable or disable the audio stream
      if (enabled) {
        this.handle.unmuteAudio()
      } else {
        this.handle.muteAudio()
      }

      this.handle.send({ message: { request: 'configure', audio: enabled } })
    }
  }

  attach() {
    return new Promise((resolve: Function) => {
      // @ts-ignore
      this.janus.attach({
        plugin: 'janus.plugin.videoroom',
        opaqueId: this.opaqueId,
        success: (handle: any) => {
          this.handle = handle
          this.joinRoom()
          resolve()
        },
        iceState: (state: any) => {
          this.state = state

          if (state === IceState.Failed || state === IceState.Disconnected) {
            // trigger republish
            this.reconnectInterval = setInterval(() => {
              if (this.state === IceState.Failed || this.state === IceState.Disconnected) {
                this.iceRestart()
              } else if (this.state === IceState.Connected) {
                clearInterval(this.reconnectInterval)
              }
            }, 5000)
          }
        },
        // webrtcState: (on: any) => {
        //   // console.log('Janus says our WebRTC PeerConnection is ' + (on ? 'up' : 'down') + ' now')
        // },
        onmessage: (msg: any, jsep: any) => {
          const event = msg['videoroom']

          if (event) {
            switch (event) {
              case 'joined':
                this.privateId = msg['private_id']

                //
                if (msg['publishers']) {
                  this.handlePublishers(msg['publishers'])
                }

                // this will serve as a trigger for us to publish the media stream
                this.publishAudio()
                this.emit('joinedRoom')
                break
              case 'destroyed':
                this.emit('destroyed')
                break
              case 'event':
                if (msg['publishers']) {
                  this.handlePublishers(msg['publishers'])
                } else if (msg['leaving']) {
                  const leaving = msg['leaving']
                  this.emit('leaving', leaving)
                } else if (msg['unpublished']) {
                  const unpublished = msg['unpublished']
                  this.emit('unpublished', unpublished)
                } else if (msg['error']) {
                  if (msg['error_code'] === 426) {
                    this.createRoom()
                  } else if (msg['error_code'] === 432) {
                    this.emit('roomFull')
                  }
                }
                break
            }
          }

          if (jsep) {
            this.handle.handleRemoteJsep({ jsep })
          }
        },
        // onlocalstream: (stream: MediaStream) => {
        //   // console.trace('onlocalstream', stream.getTracks())
        // },
        slowLink: (uplink: any, lost: any) => {
          if (lost > 5) {
            this.setSlowLink()
          }
        }
        // mediaState: (medium: any, on: any) => {
        //   // console.log('Janus ' + (on ? 'started' : 'stopped') + ' receiving our ' + medium)
        // }
      })
    })
  }

  private setSlowLink() {
    this.slowLink = true
    clearTimeout(this.slowLinkTimeout)
    this.slowLinkTimeout = setTimeout(() => {
      this.slowLink = false
    }, 5000)
  }

  private joinRoom() {
    /**
     * Send Join Room Request
     */
    const message = {
      request: 'join',
      ptype: 'publisher',
      room: this.roomId,
      display: this.userId + '-audio'
    }

    this.handle.send({ message })
  }

  private createRoom() {
    /**
     * Send Create Room Request
     */
    const message = {
      request: 'create',
      room: this.roomId,
      publishers: this.publishers || 200,
      bitrate: 2028000,
      videocodec: 'vp8,vp9'
    }

    this.handle.send({
      message,
      success: (data: any) => {
        if (data.videoroom === 'created') {
          this.joinRoom()
        } else if (data.error_code === 427) {
          this.joinRoom()
        }
      }
    })
  }

  private handlePublishers(publishers: Array<any>) {
    for (const index in publishers) {
      const id = publishers[index]['id']
      const display = publishers[index]['display']
      const audio = publishers[index]['audio_codec']
      const video = publishers[index]['video_codec']

      this.emit('newRemoteFeed', id, display, audio, video)
    }
  }

  iceRestart() {
    this.publishAudio(true)
  }

  private async publishAudio(refresh: boolean = false) {
    if (this.audioStream.merger == null) {
      await this.audioStream.initialize()
    }

    if (this.audioStream.merger.result) {
      useMediaStreamTrackRemover().removeTrack(this.audioStream.merger.result, 'video')
    }

    this.handle.createOffer({
      media: {
        audioRecv: false,
        videoRecv: false,
        audioSend: true,
        videoSend: false,
        dontAddTracks: refresh
      },
      iceRestart: refresh,
      stream: this.audioStream.merger.result,
      success: (jsep: any) => {
        const message = {
          request: 'configure',
          video: false,
          audio: this.mediaDeviceManager.isMicrophoneEnabled,
          audiocodec: 'opus',
          refresh
        }
        this.handle.send({
          message,
          jsep
          // error: (err: any) => {
          //   // console.log('error', err)
          // }
        })

        // enable or disable the audio stream
        if (!this.mediaDeviceManager.isMicrophoneEnabled) {
          this.audioStream.merger.result?.getAudioTracks().forEach((track) => track.enabled = false)
        }
      },
      error: (error: any) => {
        console.error('WebRTC error:', error)
        this.emit('error', error)
      }
    })
  }

  destroy() {
    // clear reconnect interval
    clearInterval(this.reconnectInterval)

    if (this.audioStream) {
      this.audioStream.destroy()
    }

    this.mediaDeviceManager.removeListener(
      'microphoneEnabledChanged',
      this.handleMicrophoneEnabledChanged
    )

    if (this.handle) {
      this.handle.detach()
      this.handle = null
    }

    this.soundMeter.destroy()
  }
}
