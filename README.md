# @whizurai/types

TypeScript type definitions for the Whizurai Platform APIs.

## Installation

```bash
npm install @whizurai/types
```

## Usage

```typescript
import { SocialScrapePlatform, SocialScrapeJobStatus } from '@whizurai/types';

const platform: SocialScrapePlatform = SocialScrapePlatform.TIKTOK;
```

## Outcome runs

Finding a published outcome: `ListOutcomesQuery` / `ListOutcomesResponse` (`GET /v1/outcomes`,
rows are `OutcomeSummary`), `GetOutcomeResponse` (`GET /v1/outcomes/{slug}` and
`/versions/{version}`: an `OutcomeDetail` with the `OutcomeInputs` a run takes and the results
it returns) and `ListOutcomeVersionsResponse` (`GET /v1/outcomes/{slug}/versions`).

Authoring an outcome: `CreateOutcomeDraftRequest` / `UpdateOutcomeDraftRequest` (an
`OutcomeComposition` of steps, fields and results; `expectedRevision` on a change), `OutcomeDraft`
(with its `revision`), `OutcomeDraftValidation` (`POST /v1/outcome-drafts/{id}/validate`) and
`PublishedOutcomeVersion` (`POST /v1/outcome-drafts/{id}/publish`).

What a finished run delivered: `OutcomeOutputContract` on `OutcomeRun.outputContract`
(`satisfied`, `partial` with `missing`, `unsatisfied` or `undeclared`).

A draft from a description: `GenerateOutcomeDraftRequest` / `GenerateOutcomeDraftResponse`
(`POST /v1/outcome-drafts/generate`, which starts an operation and returns its id) and
`OutcomeOperation` (`GET /v1/operations/{id}`; `result.draft` once it `succeeded`).

Running a published outcome by slug: `RunOutcomeRequest` / `RunOutcomeResponse`
(`POST /v1/outcomes/{slug}/runs`, 202 new or 200 idempotent replay), `QuoteOutcomeRequest` /
`QuoteOutcomeResponse` (`POST /v1/outcomes/{slug}/quote`: the `OutcomeRunQuote` a run with these
inputs would hold from the balance and whether it would start now; starts nothing), `OutcomeRun`
(`GET /v1/outcomes/runs/{id}`), `OutcomeRunAsset` (`GET /v1/outcomes/runs/{id}/assets`)
and `ListOutcomeRunsResponse` (`GET /v1/outcomes/{slug}/runs`), in `@whizurai/types/outcomes`
(also re-exported from the root). Poll until the status is in `TERMINAL_OUTCOME_RUN_STATUSES`
(`SUCCEEDED`, `FAILED`, `CANCELLED`). Errors are `OutcomeErrorResponse`. Platform doc:
`whizai-platform/docs/outcome-launch.md`.

Interactive item runs (an outcome that runs as independent item invocations, started with
`executionPolicy: 'review'` or `'automatic'`; `OutcomeRun.interactive` is true): read
`InteractiveWorkspace` (`GET /v1/outcomes/runs/{id}/workspace`), send one
`InteractiveCommandRequest` (`POST /v1/outcomes/runs/{id}/commands`; `InteractiveCommand` is the
`action` union, `InteractiveCommandResponse` carries the result and the refreshed workspace), inspect
one attempt with `InteractiveInvocationDetail` (`GET …/invocations/{invocationId}`) and read the trail
with `OutcomeRunEventsResponse` (`GET …/events`). Platform doc:
`whizai-platform/docs/interactive-outcome-runs.md`.

Revising a finished interactive run: `OutcomeRunRevisionResponse` (`POST /v1/outcomes/runs/{id}/revisions`)
is the linked revision run, which starts from what the finished run chose and starts no work.
`ReviseCommand` (`action: 'revise'`, a list of `RevisionEdit`) previews or applies several edits as one
step, and `RevisionPlan` is what it returns: what is made again, what is kept, and the estimate.
`OutcomeRun` carries `revisionOfRunId`, `revisions` and `revisable`. `InteractiveWorkspace.plan` and
`.assembly` are `null` for a definition that declares its items and returns named `results`
(`InteractiveResultView`). Platform doc: `whizai-platform/docs/outcome-run-revisions.md`.

## Video route table

`GET /v1/model-router/video-routes` returns a `VideoRouteTable`
(`@whizurai/types/video-routes`, also re-exported from the root). It lists which video models
a requirements-routed shot can land on, per tier: `reach: 'automatic'` (the router may pick
it unnamed) or `'explicit'` (only when named). Apps that price video check their price list
against it. Platform doc: `whizai-platform/docs/api/video-routes.md`.

## Model catalogue

`GET /v1/model-router/catalog` (optional `?operation=image_generate|image_edit|text`) returns a
`ModelCatalog` (`@whizurai/types/model-catalog`, also re-exported from the root): per operation,
its `default` and every model a caller may pass as `model`, each with `lifecycle`, `reach`
(`automatic` may be the default, `explicit` runs only when named), `quality` and a dated
`price`. Retired models are absent. Platform doc: `whizai-platform/docs/model-catalog.md`.

## Provider catalogue

`GET /v1/model-router/provider-catalog` (optional `?useCase=`, `host=`, `status=`) returns a
`ProviderCatalog` (`@whizurai/types/provider-catalog`, also re-exported from the root): every
kie.ai and Wivy model WhizAI synced from the providers' own lists, with its `status`
(`candidate` runs only when named, `validated` may be routed to), `useCases`
(`talking-picture`, `image-to-video`, `text-to-video`, `text-to-image`, `image-edit`), and per
mode its input `fields` and published `prices`. Without `status`, only runnable models are listed.
Platform doc: `whizai-platform/docs/provider-catalog.md`.

## Text generation and image description (gateway)

Wire types for the api-gateway's synchronous `POST /v1/generate/text` and
`POST /v1/images/describe` live in `@whizurai/types/gateway-inference` (also
re-exported from the root). Unlike the model-router endpoints below, these go
through the gateway, which takes the app from the API key and applies its fleet
policy.

```typescript
import type { GenerateTextRequest, DescribeImageRequest, PriorityClass } from '@whizurai/types';
```

- `metadata` carries scheduling only (`priority`, `timeoutMs`, `idempotencyKey`,
  `executionPolicy`); identity fields are dropped by the gateway.
- `DescribeImageRequest` takes exactly one of `image` (base64) or `imageUrl`;
  `model` names an exact model, and omitted runs the platform's `vision` alias.
- Read the served model from the response (`model`), never from the request.

## Embeddings and rerank

Wire types for `POST /v1/embeddings` and `POST /v1/rerank` live in
`@whizurai/types/inference` (also re-exported from the root). Field names match
the wire (snake_case).

```typescript
import type { EmbeddingsResponse, RerankResponse } from '@whizurai/types';
import { RECOMMENDED_EMBEDDING_MODEL } from '@whizurai/types/inference';
```

- `EmbeddingsResponse.whizai` carries provenance: `provider`, `runtime`,
  `execution`, `worker`, `model`, `model_revision`, `dimensions`, `normalized`,
  `prompt_contract`, `embedding_space`, `attributable`. Every field is optional
  — older non-fleet models (e.g. `nomic-embed-text`) return no `embedding_space`.
- **Never compare vectors across `embedding_space` values.** Two vectors are
  comparable only when both carry an `embedding_space` and the strings are
  identical. A missing space is not a wildcard. The SDKs ship
  `assertSameEmbeddingSpace` / `assert_same_embedding_space` to enforce this.
- Limits: `EMBEDDINGS_MAX_INPUTS` (128), `RERANK_MAX_DOCUMENTS` (64).
- Retrieval queries must be sent with `input_type: "query"`; indexed passages
  use `"document"` (the default). Qwen3-Embedding applies its instruction only
  to queries.
- `usage` and `whizai.worker` may be `null`; `whizai.attributable` is present on
  both embeddings and rerank provenance.

## Audio transcription

Wire types for `POST /v1/audio/transcriptions` (model-router) are in the same
module: `AudioTranscriptionRequest` (exactly one of `file`, `file_url`,
`artifact_id`), `AudioTranscriptionResponse` (`text`, `language`, `duration`,
`segments`, `provider`, `model`, `request_id`), `AudioTranscriptionPending`
(the `202 { jobId, state }` answer when `metadata.idempotencyKey` is set),
`TranscriptionSegment` and `TranscriptionResponseFormat`. There is no `whizai`
block: attribution is `provider` and `model`.

## Audio events

`AudioEventsRequest`, `AudioEventsResponse` and `AudioEvent` are the shapes of
`POST /v1/audio/events` (model-router): when the audience laughed in one recording, in seconds.

## Speech synthesis

`@whizurai/types/capabilities` exports the `speech:synthesize@v4` shapes
(`SPEECH_SYNTHESIZE`, `SpeechSynthesizeInput`, `SpeechSynthesizeResult`,
`SpeechEngine`). Engines: `kokoro` (preset `voice`, `speed`), `chatterbox`
(optional `referenceAudioArtifactId`, `exaggeration`, `cfgWeight`),
`qwen3-tts` (`referenceAudioArtifactId` **and** `referenceText` required; no
other engine option), `qwen3-tts-design` (`voiceDescription` required: a
voice made from words, no recording; the result's `servedVoice` is
`designed`) and `chatterbox-vc` (speech to speech:
`performanceAudioArtifactId` **and** `referenceAudioArtifactId` required; the
recorded performance is re-spoken in the reference's voice, `text` is the
words of the performance, and the result carries the `perth` watermark). The
platform refuses an option the engine does not take (`invalid_option`). The
result reports `referenceAudioSha256` / `referenceTextSha256` for the
reference the worker actually used (`null` when none; the audio hash is never
`null` for `qwen3-tts` or `chatterbox-vc`).

The root module exports the shapes of `POST /v1/speech/references`, which
registers a recording as an Artifact to send as `referenceAudioArtifactId`:
`SpeechReference`, `SpeechReferenceResponse` and the bounds a recording must
meet (`SPEECH_REFERENCE_MIN_MS`, `SPEECH_REFERENCE_MAX_MS`,
`SPEECH_REFERENCE_MAX_BYTES`, `SPEECH_REFERENCE_NAME_MAX`).

## Image generation

`@whizurai/types/capabilities` exports the `image:generate@v4` input
(`IMAGE_GENERATE`, `ImageGenerateInput`, `ImageGenerateReference`). v4 adds an
optional reference image: one of `referenceImageUrl`, `referenceImageArtifactId`
or `referenceImageBase64` + `referenceImageContentType`, with `referenceStrength`
(0.05-0.95). It is honoured only where the app's images run on the local fleet,
where the render starts from it (img2img); anywhere else it is refused, never
ignored. The image artifact's `metadata.reference` reports what the render
started from (`{ sha256, strength }`, or `null`).

## Documentation

See [Whizurai Documentation](https://github.com/whizurai/docs) for full API reference.

## License

MIT


### Private processing storage

Applications enabled for private processing can verify storage before sending inputs or spending processing credits. `GET /v1/files/privacy` requires the application's API key and read permission; it returns `storage.access = private-signed-v1`, `ready = true`, and `grantSeconds`. Unavailable or unconfigured storage fails with 409/503. Uploads opt in with `storageAccess: private`; capability runs use `runFlags.storageAccess: private`, and synchronous image requests use `metadata.storageAccess: private`. Private URLs are bounded grants: keep identifiers and fetch through authenticated file access rather than publishing grants. Other runs retain their existing storage policy.
