import Janus from '../Janus'
import EventEmitter from 'eventemitter3'

export default class MainHandle extends EventEmitter {
  handle: any
  connected: boolean = false
  privateId!: string

  constructor(
    private janus: typeof Janus,
    private userId: number,
    private opaqueId: string,
    private roomId: string,
    private publishers?: number
  ) {
    super()
  }

  attach() {
    return new Promise((resolve: Function, reject: Function) => {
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
          console.log('ICE state changed to ' + state)

          switch (state) {
            case 'connected':
              this.connected = true
              break
            case 'disconnected':
            case 'failed':
              this.connected = false
              break
          }
        },
        webrtcState: (on: any) => {
          console.log('Janus says our WebRTC PeerConnection is ' + (on ? 'up' : 'down') + ' now')
        },
        onmessage: (msg: any, jsep: any) => {
          console.log(' ::: Got a message (publisher) :::')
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
        }
      })
    })
  }

  private joinRoom() {
    /**
     * Send Join Room Request
     */
    const message = {
      request: 'join',
      ptype: 'publisher',
      room: this.roomId,
      display: this.userId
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
      videocodec: 'vp8, vp9'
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
    for (var index in publishers) {
      const id = publishers[index]['id']
      const display = publishers[index]['display']
      const audio = publishers[index]['audio_codec']
      const video = publishers[index]['video_codec']

      this.emit('newRemoteFeed', id, display, audio, video)
    }
  }
}
