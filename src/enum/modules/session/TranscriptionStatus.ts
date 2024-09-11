enum TranscriptionStatus {
  Pending = 'pending',
  InProgress = 'in-progress',
  Compiling = 'compiling',
  Transcribing = 'transcribing',
  Completed = 'completed',
  FailedToCompile = 'failed-to-compile',
  FailedToTranscribe = 'failed-to-transcribe',
}

export default TranscriptionStatus
