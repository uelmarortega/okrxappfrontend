import useSessionRecorder from '@/composables/pinia/Session/useSessionRecorder';
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus';
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType';
import type RemoteFeed from '@/lib/WebRtc/Handles/RemoteFeed';
import { sessionStore } from '@/stores/session/session';
import { videoRoomStore } from '@/stores/video_room/video_room';
import type { Session } from '@/types/Session/Session';
import IVSBroadcastClient, { 
  AmazonIVSBroadcastClient,
  BASIC_FULL_HD_LANDSCAPE,
} from 'amazon-ivs-web-broadcast';
import { watch } from 'vue';

export default function useIVSRecording() {
  let ivsClient: AmazonIVSBroadcastClient | null
  let screenStream: MediaStream | null

  async function startRecording(session: Session) {
    return new Promise((resolve, reject) => {
      useSessionRecorder().setRecordingStatus(SessionRecordingStatus.Pending)
      .then(async () => {
        session = await sessionStore().initializeVideoRecording(session.session_id) as Session

        ivsClient = IVSBroadcastClient.create({
          ingestEndpoint: session.recording_ingest_endpoint,
          streamConfig: BASIC_FULL_HD_LANDSCAPE
        })

        screenStream = await navigator.mediaDevices.getDisplayMedia({
          audio: true,
          selfBrowserSurface: "include",
          video: true
        } as any)

        detectWhenScreenStreamEnds()

        ivsClient.addVideoInputDevice(screenStream, 'screen-source', { index: 0 });
        mergeCurrentUserAudio()
        mergeExistingParticipantAudio()
        await ivsClient.startBroadcast(session.recording_stream_key)

        useSessionRecorder().setRecordingStatus(SessionRecordingStatus.Recording)

        resolve(ivsClient)
      })
      .catch(reject)
    })
  }

  function detectWhenScreenStreamEnds() {
    screenStream?.getVideoTracks()[0].addEventListener('ended', () => {
      stopRecording()
      screenStream = null
    })
  }

  function destroyScreenStream() {
    if (screenStream) {
      screenStream.getTracks().map((track) => {
        track.stop()
      })
      screenStream = null
    }
  }

  function stopRecording() {
    if (ivsClient) {
      ivsClient.stopBroadcast()
      ivsClient = null
      destroyScreenStream()
      
      return useSessionRecorder().setRecordingStatus(SessionRecordingStatus.Stopped)
    }
  }

  function listenToParticipantAudio() {
    videoRoomStore().webrtc?.on('audioAvailable', (remote_feed: RemoteFeed) => {
      if (remote_feed.type == RemoteFeedType.Audio && remote_feed.stream) {
        mergeParticipantAudio(remote_feed.stream, 'audio-participant-' + remote_feed.id)
      }
    })
  }

  function mergeExistingParticipantAudio() {
    videoRoomStore().webrtc?.remoteFeeds.map((remote_feed: RemoteFeed) => {
      if (remote_feed.type == RemoteFeedType.Audio && remote_feed.stream) {
        mergeParticipantAudio(remote_feed.stream, 'audio-participant-' + remote_feed.id)
      }
    })
  }

  function mergeParticipantAudio(stream: MediaStream, name: string) {
    // merge the stream with the existing stream
    if (ivsClient?.getAudioInputDevice(name)) {
      ivsClient.removeAudioInputDevice(name)
    }

    ivsClient?.addAudioInputDevice(stream, name)
  }

  function mergeCurrentUserAudio() {
    if (videoRoomStore().webrtc?.mainHandle?.audioStream?.merger?.result) {
      const _stream = videoRoomStore().webrtc?.mainHandle.audioStream?.merger?.result
      if (_stream) {
        mergeParticipantAudio(_stream, 'audio-participant-self')
      }
    }
  }

  watch(
    () => [videoRoomStore().webrtc?.mainHandle?.audioStream?.merger?.result],
    () => {
      mergeCurrentUserAudio()
    }
  )

  return {
    startRecording,
    stopRecording,
    listenToParticipantAudio
  }
}
