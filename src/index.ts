/**
 * @whizurai/types
 *
 * TypeScript type definitions for Whizurai Platform APIs
 */

export * from './social-ingest';
export * from './trends';
export * from './run-presentation';

// Direct inference (POST /v1/embeddings, POST /v1/rerank, POST /v1/audio/transcriptions)
export * from './inference';

// Gateway inference (POST /v1/generate/text, POST /v1/images/describe)
export * from './gateway-inference';

// Video route table (GET /v1/model-router/video-routes)
export * from './video-routes';

// Model catalogue (GET /v1/model-router/catalog)
export * from './model-catalog';

// Provider catalogue (GET /v1/model-router/provider-catalog)
export * from './provider-catalog';

// Outcome runs (POST /v1/outcomes/{slug}/runs, GET /v1/outcomes/runs/{id}[/assets|/workspace|/events|/invocations/{invocationId}], POST /v1/outcomes/runs/{id}/commands, GET /v1/outcomes/{slug}/runs)
export * from './outcomes';

// Files (POST /v1/files, GET /v1/files/{id}[/download])
export * from './files';

// Speech references (POST /v1/speech/references)
export * from './speech';

// Automations (/v1/automations)
export * from './automations';

// Capability types
export * as Capabilities from './capabilities';
export * from './capabilities/contextual-rerank';

// Canonical capability/workflow run listing (GET /v1/workflow-runs)
export * from './runs';

// Live run events (GET /v1/capabilities/capability-runs/{runId}/events)
export * from './run-events';
