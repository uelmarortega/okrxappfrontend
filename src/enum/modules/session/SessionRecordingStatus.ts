enum SessionRecordingStatus {
  Pending = 'pending',
  Requesting = 'requesting',
  Recording = 'recording',
  Stopping = 'stopping',
  Paused = 'paused',
  Compiling = 'compiling',
  Completed = 'completed',
  FailedToCompile = 'failed-to-compile',
}

export default SessionRecordingStatus
