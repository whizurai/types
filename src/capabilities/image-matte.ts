/**
 * Image Matte Capability Types
 *
 * Platform capability `image:matte@v1`: a hair-accurate cutout from an image and
 * a mask of its subject. The mask decides what the subject is; matting decides
 * only its edge and removes the old background's colour from it. Mirrors
 * `ImageMatteInput` / `ImageMatteResult` in the platform's `docs/api/openapi.yaml`
 * (`context/capabilities/image-matte.md`).
 *
 * @module @whizurai/types/capabilities/image-matte
 */

/** Input for `image:matte@v1`. Unknown fields are rejected. */
export interface ImageMatteInput {
  /** An http(s) URL. At most 4096 px per edge and 16 megapixels. */
  imageUrl: string;
  /**
   * An http(s) URL of the subject's mask: its alpha channel when it has one, else
   * its luminance. Any size, but the same frame as the image.
   */
  maskUrl: string;
}

/** Output of `image:matte@v1`: an 8-bit RGBA PNG at the image's size (upright). */
export interface ImageMatteResult {
  /** Storage URL; a bearer capability. Do not forward API credentials to it. */
  url: string;
  contentType: 'image/png';
  sizeBytes: number;
  /** Lowercase hex SHA-256 of the file. */
  sha256: string;
  width: number;
  height: number;
  /** Share of the given mask that stayed, 0-1. A low value means the matte disagreed with the mask. */
  maskKept: number;
  servedModel: string;
  /** SHA-256 of the model weights; `null` when the service did not report it. */
  modelRevision: string | null;
  runtime: string;
  wallMs: number;
}

/**
 * Codes after the `matte/` prefix in a failed run's `errorMessage`. The last three
 * are capacity or transient: retry with a NEW idempotency key.
 */
export type ImageMatteErrorCode =
  | 'invalid_option'
  | 'image_not_found'
  | 'image_invalid'
  | 'image_too_large'
  | 'mask_mismatch'
  | 'mask_empty'
  | 'model_unavailable'
  | 'engine_failed'
  | 'service_unreachable';
