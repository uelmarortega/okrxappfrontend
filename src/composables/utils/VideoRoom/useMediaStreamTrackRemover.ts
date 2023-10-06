export default function useMediaStreamTrackRemover() {
  function removeTrack(media_stream: MediaStream, kind: 'audio' | 'video') {
    const tracks = media_stream.getTracks() || []
    const track = tracks.find((track) => track.kind === kind)
    if (track) {
      media_stream.removeTrack(track)
    }
  }

  return {
    removeTrack,
  }
}
