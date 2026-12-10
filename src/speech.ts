/**
 * Speech API: POST /v1/speech/references.
 *
 * A recording registered as an Artifact of the calling application, so
 * `speech:synthesize` can name it as `referenceAudioArtifactId` (the engines
 * that clone a voice). The synthesis shapes are in `./capabilities`.
 */
export interface SpeechReference {
  /** Send as `referenceAudioArtifactId`. */
  artifactId: string;
  /** sha256 of the recording's bytes. */
  sha256: string;
  durationMs: number;
  sampleRate: number;
  sizeBytes: number;
  /** False when this application had already registered these bytes. */
  created: boolean;
}

export interface SpeechReferenceResponse {
  reference: SpeechReference;
}

/** A reference is a PCM s16le mono WAV within these bounds. */
export const SPEECH_REFERENCE_MIN_MS = 1_000;
export const SPEECH_REFERENCE_MAX_MS = 60_000;
export const SPEECH_REFERENCE_MAX_BYTES = 16 * 1024 * 1024;
export const SPEECH_REFERENCE_NAME_MAX = 200;
